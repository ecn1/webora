import type { AnimationPreset, AnimationSpec, AnimationTrigger, WebElement } from '../types';

export interface AnimationPresetMeta {
  id: AnimationPreset;
  label: string;
  group: 'Entrance' | 'Emphasis' | 'Exit' | 'None';
}

export const ANIMATION_PRESETS: AnimationPresetMeta[] = [
  { id: 'none', label: 'None', group: 'None' },
  { id: 'fade', label: 'Fade', group: 'Entrance' },
  { id: 'fade-up', label: 'Fade up', group: 'Entrance' },
  { id: 'fade-down', label: 'Fade down', group: 'Entrance' },
  { id: 'fade-left', label: 'Fade left', group: 'Entrance' },
  { id: 'fade-right', label: 'Fade right', group: 'Entrance' },
  { id: 'slide-up', label: 'Slide up', group: 'Entrance' },
  { id: 'slide-down', label: 'Slide down', group: 'Entrance' },
  { id: 'slide-left', label: 'Slide left', group: 'Entrance' },
  { id: 'slide-right', label: 'Slide right', group: 'Entrance' },
  { id: 'scale-in', label: 'Scale in', group: 'Entrance' },
  { id: 'zoom', label: 'Zoom out', group: 'Entrance' },
  { id: 'flip-in', label: 'Flip in', group: 'Entrance' },
  { id: 'rotate-in', label: 'Rotate in', group: 'Entrance' },
  { id: 'blur-in', label: 'Blur in', group: 'Entrance' },
  { id: 'pulse', label: 'Pulse', group: 'Emphasis' },
  { id: 'float', label: 'Float', group: 'Emphasis' },
  { id: 'bounce', label: 'Bounce', group: 'Emphasis' },
  { id: 'shake', label: 'Shake', group: 'Emphasis' },
];

export const ANIMATION_EASINGS = [
  { value: 'ease', label: 'Ease' },
  { value: 'ease-out', label: 'Ease out' },
  { value: 'ease-in', label: 'Ease in' },
  { value: 'ease-in-out', label: 'Ease in-out' },
  { value: 'linear', label: 'Linear' },
  { value: 'cubic-bezier(0.22, 1, 0.36, 1)', label: 'Smooth out' },
  { value: 'cubic-bezier(0.34, 1.56, 0.64, 1)', label: 'Spring' },
];

export const ANIMATION_TRIGGERS: Array<{ value: AnimationTrigger; label: string }> = [
  { value: 'load', label: 'On load / entrance' },
  { value: 'scroll', label: 'On scroll into view' },
  { value: 'hover', label: 'On hover' },
  { value: 'none', label: 'Disabled' },
];

const PRESET_IDS = new Set<string>(ANIMATION_PRESETS.map((p) => p.id));
const TRIGGER_IDS = new Set<string>(ANIMATION_TRIGGERS.map((t) => t.value));

export const DEFAULT_ANIMATION: AnimationSpec = {
  preset: 'none',
  trigger: 'load',
  duration: 600,
  delay: 0,
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  iteration: 'once',
  direction: 'normal',
  distance: 28,
};

function clamp(value: unknown, fallback: number, min: number, max: number): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, Math.round(num)));
}

/** Coerces stored/imported animation settings into a safe, complete spec. */
export function normalizeAnimation(raw: unknown): AnimationSpec | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const a = raw as Partial<AnimationSpec>;
  const preset = PRESET_IDS.has(String(a.preset)) ? (a.preset as AnimationPreset) : 'none';
  if (preset === 'none') return undefined;
  const trigger = TRIGGER_IDS.has(String(a.trigger)) ? (a.trigger as AnimationTrigger) : 'load';
  return {
    preset,
    trigger: trigger === 'none' ? 'load' : trigger,
    duration: clamp(a.duration, DEFAULT_ANIMATION.duration, 100, 5000),
    delay: clamp(a.delay, 0, 0, 5000),
    easing:
      typeof a.easing === 'string' && /^[a-z-]+(\([0-9.,\s-]+\))?$/i.test(a.easing.trim())
        ? a.easing.trim()
        : DEFAULT_ANIMATION.easing,
    iteration: a.iteration === 'infinite' ? 'infinite' : 'once',
    direction:
      a.direction === 'reverse' || a.direction === 'alternate' ? a.direction : 'normal',
    distance: clamp(a.distance, DEFAULT_ANIMATION.distance, 0, 200),
  };
}

const D = 'var(--w-anim-distance, 28px)';

/** Shared keyframe bodies. Distance is configurable per element through a CSS custom property. */
const KEYFRAMES: Partial<Record<AnimationPreset, string>> = {
  fade: `from { opacity: 0; } to { opacity: 1; }`,
  'fade-up': `from { opacity: 0; transform: translateY(${D}); } to { opacity: 1; transform: translateY(0); }`,
  'fade-down': `from { opacity: 0; transform: translateY(calc(-1 * ${D})); } to { opacity: 1; transform: translateY(0); }`,
  'fade-left': `from { opacity: 0; transform: translateX(${D}); } to { opacity: 1; transform: translateX(0); }`,
  'fade-right': `from { opacity: 0; transform: translateX(calc(-1 * ${D})); } to { opacity: 1; transform: translateX(0); }`,
  'slide-up': `from { transform: translateY(${D}); } to { transform: translateY(0); }`,
  'slide-down': `from { transform: translateY(calc(-1 * ${D})); } to { transform: translateY(0); }`,
  'slide-left': `from { transform: translateX(${D}); } to { transform: translateX(0); }`,
  'slide-right': `from { transform: translateX(calc(-1 * ${D})); } to { transform: translateX(0); }`,
  'scale-in': `from { opacity: 0; transform: scale(0.88); } to { opacity: 1; transform: scale(1); }`,
  zoom: `from { opacity: 0; transform: scale(1.16); } to { opacity: 1; transform: scale(1); }`,
  'flip-in': `from { opacity: 0; transform: perspective(700px) rotateX(-55deg); } to { opacity: 1; transform: perspective(700px) rotateX(0deg); }`,
  'rotate-in': `from { opacity: 0; transform: rotate(-8deg) scale(0.94); } to { opacity: 1; transform: rotate(0deg) scale(1); }`,
  'blur-in': `from { opacity: 0; filter: blur(10px); } to { opacity: 1; filter: blur(0); }`,
  pulse: `0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); }`,
  float: `0%, 100% { transform: translateY(0); } 50% { transform: translateY(calc(-1 * ${D} / 2)); }`,
  bounce: `0%, 100% { transform: translateY(0); } 30% { transform: translateY(calc(-1 * ${D})); } 55% { transform: translateY(0); } 75% { transform: translateY(calc(-0.35 * ${D})); }`,
  shake: `0%, 100% { transform: translateX(0); } 20%, 60% { transform: translateX(-8px); } 40%, 80% { transform: translateX(8px); }`,
};

export function animationName(preset: AnimationPreset): string {
  return `w-anim-${preset}`;
}

/** Emits the keyframes actually used by a page or project, once per preset. */
export function animationKeyframesCss(presets: Iterable<AnimationPreset>): string {
  const unique = Array.from(new Set(presets)).filter((p) => !!KEYFRAMES[p]);
  return unique.map((preset) => `@keyframes ${animationName(preset)} {\n  ${KEYFRAMES[preset]}\n}`).join('\n');
}

function animationDeclaration(anim: AnimationSpec): string {
  const count = anim.iteration === 'infinite' ? 'infinite' : '1';
  const filled = anim.trigger === 'scroll' ? 'both' : 'both';
  return `--w-anim-distance: ${anim.distance}px; animation: ${animationName(anim.preset)} ${anim.duration}ms ${anim.easing} ${anim.delay}ms ${count} ${anim.direction} ${filled};`;
}

export interface ElementAnimationCss {
  base: string;
  hover: string;
  scroll: string;
  /** Keyframes needed by this element. */
  preset?: AnimationPreset;
}

export function animationCssForElement(el: WebElement, cls: string): ElementAnimationCss {
  const anim = normalizeAnimation(el.animation);
  const empty: ElementAnimationCss = { base: '', hover: '', scroll: '' };
  if (!anim) return empty;
  const decl = animationDeclaration(anim);
  if (anim.trigger === 'hover') {
    return { ...empty, hover: `.${cls}:hover {\n  ${decl}\n}`, preset: anim.preset };
  }
  if (anim.trigger === 'scroll') {
    return {
      base: `.w-js .${cls}[data-w-animate="scroll"]:not(.w-animate-in) {\n  opacity: 0;\n}`,
      hover: '',
      scroll: `.${cls}.w-animate-in {\n  ${decl}\n}\n@media (prefers-reduced-motion: reduce) {\n  .w-js .${cls}[data-w-animate="scroll"]:not(.w-animate-in) {\n    opacity: 1;\n  }\n}`,
      preset: anim.preset,
    };
  }
  return { ...empty, base: `.${cls} {\n  ${decl}\n}`, preset: anim.preset };
}

export function animationAttrs(el: WebElement): Record<string, string> {
  const anim = normalizeAnimation(el.animation);
  if (!anim) return {};
  const out: Record<string, string> = {};
  if (anim.trigger === 'scroll') out['data-w-animate'] = 'scroll';
  return out;
}

/** Recursively gathers every used animation preset from a page or project. */
export function collectAnimationPresets(elements: WebElement[]): AnimationPreset[] {
  const out: AnimationPreset[] = [];
  const walk = (list: WebElement[]) => {
    for (const el of list) {
      const anim = normalizeAnimation(el.animation);
      if (anim) out.push(anim.preset);
      if (el.children.length) walk(el.children);
    }
  };
  walk(elements);
  return out;
}

/** Runtime that reveals scroll-triggered elements in both preview and exported sites. */
export function generateAnimationObserverJs(): string {
  return `(function () {
  var root = document.documentElement;
  root.classList.add('w-js');
  var nodes = document.querySelectorAll('[data-w-animate="scroll"]');
  if (!nodes.length) return;
  if (!('IntersectionObserver' in window)) {
    for (var i = 0; i < nodes.length; i++) nodes[i].classList.add('w-animate-in');
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        entries[i].target.classList.add('w-animate-in');
        observer.unobserve(entries[i].target);
      }
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  for (var j = 0; j < nodes.length; j++) observer.observe(nodes[j]);
})();`;
}
