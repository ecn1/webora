import type { AnimationPreset, ElementType, Project, WebElement } from '../types';
import { normalizeAnimation } from './animation';
import { createElement, createPage, createProject } from './docEngine';

export type Style = Record<string, string>;

export function el(
  type: ElementType,
  content = '',
  style: Style = {},
  props: Record<string, string> = {},
  children: WebElement[] = []
): WebElement {
  const e = createElement(type);
  e.content = content;
  e.style = { ...e.style, ...style };
  e.props = { ...e.props, ...props };
  if (children.length) e.children = children;
  return e;
}

export function mobile(e: WebElement, style: Style): WebElement {
  e.responsive.mobile = { ...e.responsive.mobile, ...style };
  e.responsive.tablet = { ...e.responsive.tablet, ...style };
  return e;
}

/** Adds a professional entrance animation to a template element. */
export function animate(
  e: WebElement,
  preset: AnimationPreset,
  opts: { trigger?: 'load' | 'scroll' | 'hover'; duration?: number; delay?: number; distance?: number } = {}
): WebElement {
  e.animation = {
    preset,
    trigger: opts.trigger ?? 'scroll',
    duration: opts.duration ?? 620,
    delay: opts.delay ?? 0,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    iteration: 'once',
    direction: 'normal',
    distance: opts.distance ?? 24,
  };
  return e;
}

/** Writes responsive overrides into the matching breakpoint buckets. */
export function responsive(e: WebElement, tablet: Style, mobileStyle: Style = tablet): WebElement {
  e.responsive.tablet = { ...e.responsive.tablet, ...tablet };
  e.responsive.mobile = { ...e.responsive.mobile, ...tablet, ...mobileStyle };
  return e;
}

export interface Palette {
  bg: string;
  surface: string;
  border: string;
  text: string;
  muted: string;
  accent: string;
  accentText: string;
  heroBg: string;
}

export function navbar(p: Palette, brand: string, links: string[], cta: string): WebElement {
  const linkEls = links.map((l) =>
    el('link', l, { color: p.muted, 'text-decoration': 'none', 'font-size': '14px', 'font-weight': '500' }, { href: '#' })
  );
  const nav = el(
    'navbar',
    '',
    { background: p.bg, 'border-bottom': `1px solid ${p.border}`, padding: '18px 40px' },
    {},
    [
      el('text', brand, { 'font-size': '20px', 'font-weight': '800', color: p.text, 'letter-spacing': '-0.02em' }),
      el('flex', '', { display: 'flex', gap: '28px', 'align-items': 'center', 'justify-content': 'center' }, {}, linkEls),
      el('button', cta, { background: p.accent, color: p.accentText, padding: '10px 18px', 'border-radius': '10px', 'font-size': '14px' }, { href: '#' }),
    ]
  );
  return responsive(nav, { padding: '16px 22px', gap: '12px', 'flex-wrap': 'wrap' }, { padding: '14px 16px', 'font-size': '13px' });
}

export function footer(p: Palette, brand: string, tagline: string): WebElement {
  const node = el(
    'footer',
    '',
    { padding: '56px 40px', 'border-top': `1px solid ${p.border}`, background: p.bg, 'text-align': 'center' },
    {},
    [
      el('text', brand, { 'display': 'block', 'font-size': '18px', 'font-weight': '800', color: p.text, 'margin-bottom': '8px' }),
      el('paragraph', tagline, { color: p.muted, 'font-size': '14px', margin: '0 0 8px' }),
      el('paragraph', '© 2026 ' + brand + '. All rights reserved.', { color: p.muted, 'font-size': '12px', margin: '0' }),
    ]
  );
  return responsive(node, { padding: '40px 20px' });
}

export function heroCentered(p: Palette, kicker: string, title: string, sub: string, primary: string, secondary?: string): WebElement {
  const buttons = [el('button', primary, { background: p.accent, color: p.accentText, padding: '14px 26px' }, { href: '#' })];
  if (secondary) {
    buttons.push(
      el('button', secondary, { background: 'transparent', color: p.text, border: `1px solid ${p.border}`, padding: '14px 26px' }, { href: '#' })
    );
  }
  const section = el(
    'section',
    '',
    { padding: '110px 32px 90px', background: p.heroBg, 'text-align': 'center', position: 'relative' },
    {},
    [
      el('container', '', { 'max-width': '880px', margin: '0 auto' }, {}, [
        animate(
          el('text', kicker, {
            display: 'inline-block',
            color: p.accent,
            'font-size': '12px',
            'font-weight': '700',
            'letter-spacing': '0.14em',
            'text-transform': 'uppercase',
            border: `1px solid ${p.accent}33`,
            background: `${p.accent}14`,
            padding: '6px 14px',
            'border-radius': '999px',
            'margin-bottom': '24px',
          }),
          'fade-down',
          { trigger: 'load', delay: 60 }
        ),
        animate(
          mobile(
            el('heading', title, { 'font-size': '68px', 'line-height': '1.02', color: p.text, margin: '0 0 22px', 'letter-spacing': '-0.03em' }, { level: 'h1' }),
            { 'font-size': '38px' }
          ),
          'fade-up',
          { trigger: 'load', delay: 140 }
        ),
        animate(
          el('paragraph', sub, { 'font-size': '18px', color: p.muted, 'line-height': '1.7', 'max-width': '620px', margin: '0 auto 32px' }),
          'fade-up',
          { trigger: 'load', delay: 220 }
        ),
        animate(
          el('flex', '', { display: 'flex', gap: '12px', 'justify-content': 'center', 'flex-wrap': 'wrap' }, {}, buttons),
          'fade',
          { trigger: 'load', delay: 300 }
        ),
      ]),
    ]
  );
  return responsive(section, { padding: '76px 22px 64px' }, { padding: '56px 16px 48px' });
}

export function featureGrid(p: Palette, title: string, sub: string, items: Array<{ icon: string; title: string; desc: string }>): WebElement {
  const grid = el(
    'grid',
    '',
    { display: 'grid', 'grid-template-columns': 'repeat(3, minmax(0, 1fr))', gap: '20px' },
    {},
    items.map((it) =>
      animate(
        el('card', '', { background: p.bg, border: `1px solid ${p.border}`, 'border-radius': '18px', padding: '28px' }, {}, [
          el('icon', '', { color: p.accent, 'font-size': '26px', 'margin-bottom': '18px', display: 'inline-flex' }, { glyph: it.icon }),
          el('heading', it.title, { 'font-size': '19px', color: p.text, margin: '0 0 8px' }, { level: 'h3' }),
          el('paragraph', it.desc, { color: p.muted, 'font-size': '14px', 'line-height': '1.7', margin: '0' }),
        ]),
        'fade-up',
        { trigger: 'scroll' }
      )
    )
  );
  responsive(grid, { 'grid-template-columns': 'repeat(2, minmax(0, 1fr))' }, { 'grid-template-columns': '1fr' });
  const section = el('section', '', { padding: '88px 32px', background: p.surface === p.bg ? '#0c0c15' : p.surface }, {}, [
    el('container', '', { 'max-width': '1120px', margin: '0 auto' }, {}, [
      animate(el('heading', title, { 'font-size': '38px', color: p.text, margin: '0 0 12px', 'text-align': 'center' }, { level: 'h2' }), 'fade-up', { trigger: 'scroll' }),
      el('paragraph', sub, { color: p.muted, 'text-align': 'center', 'max-width': '560px', margin: '0 auto 48px' }),
      grid,
    ]),
  ]);
  return responsive(section, { padding: '64px 22px' }, { padding: '48px 16px' });
}

export function ctaBand(p: Palette, title: string, sub: string, button: string): WebElement {
  const node = el(
    'section',
    '',
    {
      padding: '80px 32px',
      background: `linear-gradient(120deg, ${p.accent}22, transparent 60%)`,
      'border-top': `1px solid ${p.border}`,
      'border-bottom': `1px solid ${p.border}`,
      'text-align': 'center',
    },
    {},
    [
      el('container', '', { 'max-width': '720px', margin: '0 auto' }, {}, [
        animate(el('heading', title, { 'font-size': '36px', color: p.text, margin: '0 0 12px' }, { level: 'h2' }), 'fade-up', { trigger: 'scroll' }),
        el('paragraph', sub, { color: p.muted, 'margin': '0 0 26px' }),
        el('button', button, { background: p.accent, color: p.accentText, padding: '14px 28px' }, { href: '#' }),
      ]),
    ]
  );
  return responsive(node, { padding: '56px 22px' }, { padding: '44px 16px' });
}

export function baseProject(name: string, _category?: string): Project {
  const project = createProject(name);
  project.settings.seoDescription = `${name} — built with Webora.`;
  return project;
}

export function withPages(project: Project, homeElements: WebElement[], title: string, extra?: Array<{ name: string; path: string; title: string; elements: WebElement[] }>): Project {
  project.pages[0].elements = homeElements;
  project.pages[0].title = title;
  if (extra) {
    for (const item of extra) {
      const page = createPage(item.name, item.path);
      page.title = item.title;
      page.elements = item.elements;
      project.pages.push(page);
    }
  }
  return project;
}
