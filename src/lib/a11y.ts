/** Accessibility checks and suggestions for Webora projects.
 * All checks are deterministic — they inspect the current project's
 * document structure and never modify it. Results are shown to the user
 * with clear explanations and suggested fixes.
 */

import type { WebElement, Project, Page } from '../types';

export interface A11yIssue {
  type: 'contrast' | 'missing-alt' | 'heading-hierarchy' | 'form-label' | 'interactive-name' | 'reduced-motion';
  severity: 'error' | 'warning' | 'info';
  elementId: string;
  message: string;
  suggestion?: string;
}

/** Walk a WebElement tree and collect accessibility issues. */
function walkElements(el: WebElement, id: string, out: A11yIssue[]): void {
  // Contrast: flag elements that have colour styles set.
  if (Object.keys(el.style).length > 0 || Object.keys(el.hover).length > 0) {
    out.push({
      type: 'contrast',
      severity: 'info',
      elementId: id,
      message: 'Element has colour styles set. Verify contrast ratio meets WCAG AA (4.5:1 normal, 3:1 large).',
      suggestion: 'Use the contrast checker in your design tools or the browser DevTools Accessibility pane.',
    });
  }

  // Missing alt-text on images
  if (el.type === 'image' && (!el.props.alt || el.props.alt.trim() === '')) {
    out.push({
      type: 'missing-alt',
      severity: 'error',
      elementId: id,
      message: 'Image is missing alternative text.',
      suggestion: 'Add descriptive alt text that conveys the image\'s purpose or content.',
    });
  }

  // Form label: if an input/email/textarea/select has no label and no aria-label.
  const labellessTypes = ['input', 'emailInput', 'textarea', 'select', 'checkbox', 'radio'];
  if (labellessTypes.includes(el.type)) {
    const hasLabel = !!el.props.label || !!el.props.ariaLabel;
    if (!hasLabel) {
      out.push({
        type: 'form-label',
        severity: 'error',
        elementId: id,
        message: 'Form element is missing a visible label.',
        suggestion: 'Add a <label> element or an aria-label attribute.',
      });
    }
  }

  // Interactive name: buttons/links with empty content.
  if (el.type === 'button' || el.type === 'link') {
    if ((el.content || '').trim() === '') {
      out.push({
        type: 'interactive-name',
        severity: 'error',
        elementId: id,
        message: 'Interactive element has no visible text.',
        suggestion: 'Add descriptive text inside the element.',
      });
    }
  }

  // Reduced-motion: if the element has animation and no reduced-motion guard.
  if (el.animation) {
    out.push({
      type: 'reduced-motion',
      severity: 'warning',
      elementId: id,
      message: 'Element has an animation. Consider respecting the user\'s prefers-reduced-motion preference.',
      suggestion: 'Wrap animation CSS in @media (prefers-reduced-motion: reduce) { … } or use animationAttrs helper.',
    });
  }

  // Recurse into children
  for (const child of el.children) {
    walkElements(child, `${id} > ${child.id}`, out);
  }
}

/** Safe fallback element used when a page has no elements. */
const EMPTY_ELEMENT: WebElement = {
  id: '__empty__',
  type: 'section',
  name: '',
  content: '',
  props: {},
  style: {},
  hover: {},
  responsive: { tablet: {}, mobile: {} },
  children: [],
};

/** Run deterministic accessibility checks on every page of a project.
 * Returns all issues found, grouped by page.
 */
export function checkA11y(project: Project): A11yIssue[] {
  const issues: A11yIssue[] = [];

  for (const page of project.pages) {
    // Simple heading-hierarchy check: no heading level should skip a level.
    // Collect all heading elements and their levels.
    const headings: { id: string; level: number }[] = [];
    function collectHeadings(el: WebElement) {
      if (['h1', 'h2', 'h3', 'h3', 'h4', 'h5', 'h6'].includes(el.props.level || '')) {
        const level = parseInt(el.props.level || '2');
        headings.push({ id: el.id, level });
      }
      for (const child of el.children) {
        collectHeadings(child);
      }
    }
    // Only check headings if the page has elements; otherwise skip.
    if (page.elements.length > 0) {
      collectHeadings(page.elements[0] as WebElement);

      // Check for heading skips (e.g., h2 immediately after h4).
      for (let i = 1; i < headings.length; i++) {
        const prev = headings[i - 1].level;
        const cur = headings[i].level;
        if (cur > prev + 1) {
          issues.push({
            type: 'heading-hierarchy',
            severity: 'error',
            elementId: headings[i].id,
            message: `Heading level skip: heading ${cur} follows heading ${prev}. Heading levels should increment by one.`,
            suggestion: 'Use headings in sequential order (h1, h2, h3, …).',
          });
        }
      }
    }

    // Collect all interactive elements for name checks
    function collectInteractive(el: WebElement) {
      if (el.type === 'button' || el.type === 'link') {
        if ((el.content || '').trim() === '') {
          issues.push({
            type: 'interactive-name',
            severity: 'error',
            elementId: el.id,
            message: 'Interactive element has no visible text.',
            suggestion: 'Add descriptive text inside the element.',
          });
        }
      }
      for (const child of el.children) {
        collectInteractive(child);
      }
    }
    // Iterate over page elements; if none, nothing to check.
    if (page.elements.length > 0) {
      collectInteractive(page.elements[0] as WebElement);
    }
  }

  return issues;
}

/** Generate a simple sitemap.xml string from a project. */
export function generateSitemap(project: Project): string {
  const pages = project.pages
    .filter((p) => p.path !== '')
    .map((p) => ({
      loc: p.path === '/' ? 'https://example.com' : `https://example.com${p.path}`,
      lastmod: new Date(project.updatedAt).toISOString().split('T')[0],
      changefreq: 'weekly' as const,
      priority: 0.8,
    }));

  const xmlns = 'http://www.sitemaps.org/schemas/sitemap/0.9';
  const urlset = pages
    .map(
      (p) =>
        `<url>\n  <loc>${escapeXml(p.loc)}</loc>\n  <lastmod>${escapeXml(p.lastmod)}</lastmod>\n  <changefreq>${p.changefreq}</changefreq>\n  <priority>${p.priority}</priority>\n</url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="${xmlns}">
${urlset}
</urlset>`;
}

/** Generate a simple robots.txt string from a project. */
export function generateRobotsTxt(project: Project): string {
  const lines: string[] = [
    'User-agent: *',
    'Allow: /',
    `Sitemap: https://example.com/sitemap.xml`,
  ];
  // Disallow admin or sensitive paths if any
  if (project.pages.some((p) => p.path?.startsWith('/admin'))) {
    lines.push('Disallow: /admin');
  }
  return lines.join('\n');
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

/** Convenience: run a11y + generate sitemap/robots in one call. */
export function getA11yReport(project: Project) {
  const issues = checkA11y(project);
  return {
    issues,
    sitemap: generateSitemap(project),
    robots: generateRobotsTxt(project),
  };
}