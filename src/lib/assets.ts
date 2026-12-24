import type { Project, WebElement } from '../types';

const DATA_URL_KEYS = new Set(['src', 'image', 'poster', 'favicon']);

function walk(elements: WebElement[], fn: (el: WebElement) => void) {
  for (const el of elements) {
    fn(el);
    if (el.children.length) walk(el.children, fn);
  }
}

/** Counts how many places in a project currently reference an asset's data URL. */
export function countAssetReferences(project: Project, dataUrl: string): number {
  if (!dataUrl) return 0;
  let count = 0;
  for (const page of project.pages) {
    walk(page.elements, (el) => {
      for (const [key, value] of Object.entries(el.props)) {
        if (value === dataUrl || (DATA_URL_KEYS.has(key) && value.includes(dataUrl))) count++;
      }
      for (const bucket of [el.style, el.hover, el.responsive.tablet, el.responsive.mobile]) {
        for (const value of Object.values(bucket)) {
          if (value.includes(dataUrl)) count++;
        }
      }
    });
    if (page.custom?.html?.includes(dataUrl)) count++;
    if (page.custom?.css?.includes(dataUrl)) count++;
  }
  if (project.custom.html?.includes(dataUrl)) count++;
  if (project.custom.css?.includes(dataUrl)) count++;
  if (project.settings.favicon === dataUrl) count++;
  return count;
}

/** Rewrites every reference from an old data URL to a new one so replacements never break. */
export function rewriteAssetReference(project: Project, oldUrl: string, newUrl: string): number {
  if (!oldUrl || oldUrl === newUrl) return 0;
  let count = 0;
  const replace = (value: string): string => {
    if (!value.includes(oldUrl)) return value;
    count++;
    return value.split(oldUrl).join(newUrl);
  };
  const replaceRecord = (record: Record<string, string>) => {
    for (const [key, value] of Object.entries(record)) {
      record[key] = replace(value);
    }
  };
  for (const page of project.pages) {
    walk(page.elements, (el) => {
      replaceRecord(el.props);
      replaceRecord(el.style);
      replaceRecord(el.hover);
      replaceRecord(el.responsive.tablet);
      replaceRecord(el.responsive.mobile);
    });
    if (page.custom) {
      if (page.custom.html) page.custom.html = replace(page.custom.html);
      if (page.custom.css) page.custom.css = replace(page.custom.css);
      if (page.custom.js) page.custom.js = replace(page.custom.js);
    }
  }
  if (project.custom) {
    if (project.custom.html) project.custom.html = replace(project.custom.html);
    if (project.custom.css) project.custom.css = replace(project.custom.css);
    if (project.custom.js) project.custom.js = replace(project.custom.js);
  }
  if (project.settings.favicon) project.settings.favicon = replace(project.settings.favicon);
  return count;
}

/** Removes references to a deleted asset so no broken data URLs remain in the document. */
export function clearAssetReferences(project: Project, dataUrl: string): number {
  if (!dataUrl) return 0;
  let count = 0;
  for (const page of project.pages) {
    walk(page.elements, (el) => {
      for (const key of ['src', 'image', 'poster']) {
        if (el.props[key]?.includes(dataUrl)) {
          delete el.props[key];
          count++;
        }
      }
      for (const bucket of [el.style, el.hover, el.responsive.tablet, el.responsive.mobile]) {
        for (const [key, value] of Object.entries(bucket)) {
          if (value.includes(dataUrl)) {
            delete bucket[key];
            count++;
          }
        }
      }
    });
    if (page.custom?.html?.includes(dataUrl)) {
      page.custom.html = page.custom.html.replace(new RegExp(escapeRegExp(dataUrl), 'g'), '');
      count++;
    }
    if (page.custom?.css?.includes(dataUrl)) {
      page.custom.css = page.custom.css.replace(new RegExp(escapeRegExp(dataUrl), 'g'), '');
      count++;
    }
  }
  if (project.custom?.html?.includes(dataUrl)) {
    project.custom.html = project.custom.html.replace(new RegExp(escapeRegExp(dataUrl), 'g'), '');
    count++;
  }
  if (project.custom?.css?.includes(dataUrl)) {
    project.custom.css = project.custom.css.replace(new RegExp(escapeRegExp(dataUrl), 'g'), '');
    count++;
  }
  if (project.settings.favicon === dataUrl) {
    delete project.settings.favicon;
    count++;
  }
  return count;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
