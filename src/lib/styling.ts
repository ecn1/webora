import type { Asset } from '../types';
import type { PickedAsset } from './bridge';

export interface FontOption {
  label: string;
  value: string;
  category: 'Sans' | 'Serif' | 'Mono' | 'Display' | 'Custom';
}

/** Self-contained system and bundled font stacks — no remote font requests. */
export const FONT_STACKS: FontOption[] = [
  { label: 'Inter', value: "'Inter', 'Segoe UI', system-ui, sans-serif", category: 'Sans' },
  { label: 'Space Grotesk', value: "'Space Grotesk', 'Inter', sans-serif", category: 'Display' },
  { label: 'System Sans', value: "system-ui, -apple-system, 'Segoe UI', sans-serif", category: 'Sans' },
  { label: 'Humanist Sans', value: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif", category: 'Sans' },
  { label: 'Editorial Serif', value: "Georgia, 'Iowan Old Style', 'Times New Roman', serif", category: 'Serif' },
  { label: 'Classic Serif', value: "'Times New Roman', Times, serif", category: 'Serif' },
  { label: 'Monospace', value: "'SFMono-Regular', Consolas, 'Liberation Mono', monospace", category: 'Mono' },
  { label: 'Geometric Sans', value: "'Avenir Next', 'Century Gothic', 'Trebuchet MS', sans-serif", category: 'Sans' },
  { label: 'Slab Serif', value: "Rockwell, 'Courier New', Georgia, serif", category: 'Serif' },
];

export const FONT_WEIGHT_OPTIONS = [
  { value: '300', label: '300 · Light' },
  { value: '400', label: '400 · Regular' },
  { value: '500', label: '500 · Medium' },
  { value: '600', label: '600 · Semibold' },
  { value: '700', label: '700 · Bold' },
  { value: '800', label: '800 · Extra bold' },
  { value: '900', label: '900 · Black' },
];

export const TEXT_DECORATIONS = [
  { value: '', label: 'None' },
  { value: 'underline', label: 'Underline' },
  { value: 'overline', label: 'Overline' },
  { value: 'line-through', label: 'Strikethrough' },
];

export const TEXT_TRANSFORMS = [
  { value: '', label: 'None' },
  { value: 'uppercase', label: 'UPPERCASE' },
  { value: 'lowercase', label: 'lowercase' },
  { value: 'capitalize', label: 'Capitalize' },
];

export const BORDER_STYLES = [
  { value: '', label: 'None' },
  { value: 'solid', label: 'Solid' },
  { value: 'dashed', label: 'Dashed' },
  { value: 'dotted', label: 'Dotted' },
  { value: 'double', label: 'Double' },
];

export const BACKGROUND_REPEATS = [
  { value: 'no-repeat', label: 'No repeat' },
  { value: 'repeat', label: 'Repeat' },
  { value: 'repeat-x', label: 'Repeat X' },
  { value: 'repeat-y', label: 'Repeat Y' },
];

export const BACKGROUND_SIZES = [
  { value: 'cover', label: 'Cover' },
  { value: 'contain', label: 'Contain' },
  { value: 'auto', label: 'Auto' },
];

export interface GradientStop {
  color: string;
  position: number;
}

export interface GradientSpec {
  kind: 'linear' | 'radial';
  angle: number;
  stops: GradientStop[];
}

export const GRADIENT_PRESETS: Array<{ label: string; css: string }> = [
  { label: 'Violet dusk', css: 'linear-gradient(135deg, #7c5cff 0%, #4b2ec9 100%)' },
  { label: 'Sunset', css: 'linear-gradient(135deg, #ff7a59 0%, #e83e8c 100%)' },
  { label: 'Ocean', css: 'linear-gradient(135deg, #22d3ee 0%, #2563eb 100%)' },
  { label: 'Aurora', css: 'linear-gradient(135deg, #34d399 0%, #0ea5e9 100%)' },
  { label: 'Ember', css: 'linear-gradient(135deg, #f59e0b 0%, #dc2626 100%)' },
  { label: 'Midnight', css: 'linear-gradient(135deg, #1e1b4b 0%, #09090b 100%)' },
  { label: 'Pearl', css: 'linear-gradient(135deg, #f8fafc 0%, #cbd5e1 100%)' },
  { label: 'Radial glow', css: 'radial-gradient(circle at 50% 30%, #7c5cff 0%, #120d26 70%)' },
];

export const SHADOW_PRESETS: Array<{ label: string; css: string }> = [
  { label: 'None', css: 'none' },
  { label: 'Soft', css: '0 8px 24px rgba(0, 0, 0, 0.22)' },
  { label: 'Elevated', css: '0 20px 50px rgba(0, 0, 0, 0.35)' },
  { label: 'Glow', css: '0 0 32px rgba(124, 92, 255, 0.35)' },
  { label: 'Inset', css: 'inset 0 1px 0 rgba(255, 255, 255, 0.12)' },
];

export const COLOR_PALETTES: Array<{ name: string; colors: string[] }> = [
  { name: 'Webora Violet', colors: ['#0a0a12', '#171724', '#7c5cff', '#9b82ff', '#e8e8f2', '#8f8fa8'] },
  { name: 'Warm Editorial', colors: ['#faf7f2', '#1c1917', '#c2410c', '#ea580c', '#44403c', '#a8a29e'] },
  { name: 'Oceanic', colors: ['#07131f', '#0f2438', '#0ea5e9', '#38bdf8', '#e0f2fe', '#7dd3fc'] },
  { name: 'Forest', colors: ['#0b1712', '#14271e', '#10b981', '#34d399', '#ecfdf5', '#6ee7b7'] },
  { name: 'Rose Noir', colors: ['#160c14', '#2a1524', '#f43f5e', '#fb7185', '#fff1f2', '#fda4af'] },
  { name: 'Monochrome', colors: ['#09090b', '#18181b', '#fafafa', '#a1a1aa', '#52525b', '#27272a'] },
];

export function isFontAsset(asset: PickedAsset | Asset): boolean {
  return (
    /font|woff|ttf|otf/i.test(asset.type) ||
    /\.(woff2?|ttf|otf)$/i.test(asset.name) ||
    /^data:font\//i.test(asset.dataUrl)
  );
}

export function isImageAsset(asset: PickedAsset | Asset): boolean {
  return /^image\//i.test(asset.type) || /^data:image\//i.test(asset.dataUrl);
}

export function isVideoAsset(asset: PickedAsset | Asset): boolean {
  return /^video\//i.test(asset.type) || /^data:video\//i.test(asset.dataUrl);
}

const ALLOWED_EXTENSIONS = new Set([
  'png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'mp4', 'webm', 'woff', 'woff2', 'ttf', 'otf',
]);
const MAX_BYTES: Record<string, number> = {
  image: 15 * 1024 * 1024,
  svg: 2 * 1024 * 1024,
  video: 30 * 1024 * 1024,
  font: 8 * 1024 * 1024,
};

/** Validates a picked file before it can enter the project library. */
export function validatePickedAsset(picked: PickedAsset): string | null {
  const ext = picked.name.split('.').pop()?.toLowerCase() ?? '';
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return `Unsupported file type “${ext || 'unknown'}”. Use PNG, JPG, GIF, WebP, SVG, MP4, WebM or a font file.`;
  }
  if (!/^data:[a-z0-9.+-]+\/[a-z0-9.+-]+;base64,/i.test(picked.dataUrl)) {
    return `“${picked.name}” is not a valid embedded asset.`;
  }
  const size = Math.max(0, Number(picked.size) || 0);
  let limit = MAX_BYTES.image;
  if (isVideoAsset(picked)) limit = MAX_BYTES.video;
  else if (isFontAsset(picked)) limit = MAX_BYTES.font;
  else if (ext === 'svg') limit = MAX_BYTES.svg;
  if (size > limit) {
    return `“${picked.name}” exceeds the ${Math.round(limit / (1024 * 1024))} MB limit for this file type.`;
  }
  return null;
}

/** Quotes a font family name for CSS, stripping characters that could break a declaration. */
export function fontFamilyForAsset(asset: Pick<Asset, 'name'>): string {
  const base = asset.name.replace(/\.[a-z0-9]+$/i, '').replace(/[^a-zA-Z0-9 _-]/g, '').trim() || 'CustomFont';
  return `'${base}', sans-serif`;
}

export function customFontName(asset: Asset): string {
  return asset.name.replace(/\.[a-z0-9]+$/i, '').replace(/[^a-zA-Z0-9 _-]/g, '').trim() || 'CustomFont';
}

function fontFormat(asset: Asset): string {
  const ext = asset.name.split('.').pop()?.toLowerCase();
  if (ext === 'woff2') return 'woff2';
  if (ext === 'woff') return 'woff';
  if (ext === 'otf') return 'opentype';
  return 'truetype';
}

/** Emits @font-face rules for every font asset in a project (self-contained data URLs). */
export function customFontFaceCss(assets: Asset[]): string {
  return assets
    .filter((asset) => isFontAsset(asset))
    .map((asset) => {
      const name = customFontName(asset);
      return `@font-face {\n  font-family: '${name}';\n  src: url('${asset.dataUrl}') format('${fontFormat(asset)}');\n  font-display: swap;\n}`;
    })
    .join('\n');
}

export function buildGradientCss(spec: GradientSpec): string {
  const stops = spec.stops.length >= 2
    ? spec.stops
    : [
        { color: '#7c5cff', position: 0 },
        { color: '#4b2ec9', position: 100 },
      ];
  const stopList = stops
    .map((s) => `${s.color || '#7c5cff'} ${Math.max(0, Math.min(100, Math.round(s.position)))}%`)
    .join(', ');
  if (spec.kind === 'radial') return `radial-gradient(circle at 50% 30%, ${stopList})`;
  return `linear-gradient(${Math.round(spec.angle)}deg, ${stopList})`;
}

/** Best-effort parse of an existing linear/radial gradient into editable stops. */
export function parseGradientCss(value: string): GradientSpec | null {
  const match = /^\s*(linear|radial)-gradient\((.*)\)\s*$/i.exec(value);
  if (!match) return null;
  const kind = match[1].toLowerCase() === 'radial' ? 'radial' : 'linear';
  let inner = match[2].trim();
  let angle = 135;
  const angleMatch = /^(-?\d+(?:\.\d+)?)deg\s*,/i.exec(inner);
  if (angleMatch) {
    angle = Number(angleMatch[1]);
    inner = inner.slice(angleMatch[0].length).trim();
  }
  const tokenPattern = /(#[0-9a-f]{3,8}|rgba?\([^)]+\)|hsla?\([^)]+\)|[a-z]+)(?:\s+(\d+(?:\.\d+)?)%)?/gi;
  const stops: GradientStop[] = [];
  let token: RegExpExecArray | null;
  while ((token = tokenPattern.exec(inner))) {
    const color = token[1];
    if (/^(circle|ellipse|at|closest|farthest|from|to|left|right|top|bottom|center)$/i.test(color)) continue;
    const position = token[2] !== undefined ? Number(token[2]) : stops.length === 0 ? 0 : 100;
    stops.push({ color, position });
  }
  if (stops.length < 2) return null;
  if (stops.length === 2 && stops[0].position === stops[1].position) {
    stops[0].position = 0;
    stops[1].position = 100;
  }
  return { kind, angle, stops };
}

export function isGradientValue(value: string): boolean {
  return /(linear|radial|conic)-gradient\(/i.test(value);
}

/** CSS property groups used for per-section and per-property resets. */
export const STYLE_GROUPS: Record<string, string[]> = {
  typography: [
    'font-family', 'font-size', 'font-weight', 'font-style', 'line-height', 'letter-spacing',
    'word-spacing', 'text-align', 'text-decoration', 'text-transform', 'text-shadow', 'color',
  ],
  background: [
    'background', 'background-color', 'background-image', 'background-size', 'background-position',
    'background-repeat', 'background-attachment', 'background-clip',
  ],
  border: [
    'border', 'border-width', 'border-style', 'border-color',
    'border-top', 'border-right', 'border-bottom', 'border-left',
    'border-radius', 'border-top-left-radius', 'border-top-right-radius',
    'border-bottom-left-radius', 'border-bottom-right-radius',
  ],
  shadow: ['box-shadow', 'text-shadow', 'filter', 'backdrop-filter'],
  spacing: [
    'padding', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
    'margin', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left',
  ],
  size: ['width', 'height', 'min-width', 'max-width', 'min-height', 'max-height', 'box-sizing'],
  position: ['position', 'top', 'right', 'bottom', 'left', 'z-index', 'float', 'overflow', 'overflow-x', 'overflow-y'],
  flex: [
    'display', 'flex-direction', 'flex-wrap', 'flex-grow', 'flex-shrink', 'flex-basis',
    'align-items', 'align-content', 'align-self', 'justify-content', 'gap', 'row-gap', 'column-gap',
  ],
  grid: [
    'display', 'grid-template-columns', 'grid-template-rows', 'grid-auto-flow',
    'grid-column', 'grid-row', 'align-items', 'justify-items', 'justify-content', 'gap', 'row-gap', 'column-gap',
  ],
  animation: ['animation', 'animation-duration', 'animation-delay', 'animation-name', 'transition', 'transform', 'rotate', 'opacity'],
};

export function groupStyleProperties(style: Record<string, string>, group: keyof typeof STYLE_GROUPS): string[] {
  return STYLE_GROUPS[group].filter((key) => style[key] !== undefined && style[key] !== '');
}
