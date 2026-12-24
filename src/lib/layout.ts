export interface LayoutPreset {
  id: string;
  label: string;
  group: 'Flex' | 'Grid' | 'Structure';
  description: string;
  style: Record<string, string>;
  mobile?: Record<string, string>;
}

export const LAYOUT_PRESETS: LayoutPreset[] = [
  {
    id: 'stack',
    label: 'Vertical stack',
    group: 'Flex',
    description: 'Children stacked with even spacing',
    style: { display: 'flex', 'flex-direction': 'column', gap: '16px', 'align-items': 'stretch' },
  },
  {
    id: 'row',
    label: 'Horizontal row',
    group: 'Flex',
    description: 'Children in one line, centered vertically',
    style: { display: 'flex', 'flex-direction': 'row', gap: '16px', 'align-items': 'center' },
  },
  {
    id: 'row-wrap',
    label: 'Wrapping row',
    group: 'Flex',
    description: 'Flex row that wraps on smaller widths',
    style: { display: 'flex', 'flex-direction': 'row', 'flex-wrap': 'wrap', gap: '16px', 'align-items': 'center' },
  },
  {
    id: 'center',
    label: 'Center both axes',
    group: 'Flex',
    description: 'Centered content with flexbox',
    style: {
      display: 'flex', 'flex-direction': 'column', 'justify-content': 'center',
      'align-items': 'center', 'text-align': 'center', gap: '12px',
    },
  },
  {
    id: 'space-between',
    label: 'Space between',
    group: 'Flex',
    description: 'Push first and last child to opposite ends',
    style: { display: 'flex', 'flex-direction': 'row', 'justify-content': 'space-between', 'align-items': 'center', gap: '16px' },
  },
  {
    id: 'grid-2',
    label: '2-column grid',
    group: 'Grid',
    description: 'Even two-column layout',
    style: { display: 'grid', 'grid-template-columns': 'repeat(2, minmax(0, 1fr))', gap: '20px' },
    mobile: { 'grid-template-columns': '1fr' },
  },
  {
    id: 'grid-3',
    label: '3-column grid',
    group: 'Grid',
    description: 'Even three-column layout',
    style: { display: 'grid', 'grid-template-columns': 'repeat(3, minmax(0, 1fr))', gap: '20px' },
    mobile: { 'grid-template-columns': '1fr', 'responsive.tablet': 'repeat(2, minmax(0, 1fr))' },
  },
  {
    id: 'grid-4',
    label: '4-column grid',
    group: 'Grid',
    description: 'Four-column card or product grid',
    style: { display: 'grid', 'grid-template-columns': 'repeat(4, minmax(0, 1fr))', gap: '18px' },
    mobile: { 'grid-template-columns': '1fr', 'responsive.tablet': 'repeat(2, minmax(0, 1fr))' },
  },
  {
    id: 'auto-grid',
    label: 'Auto-fit grid',
    group: 'Grid',
    description: 'Responsive columns that fit available width',
    style: { display: 'grid', 'grid-template-columns': 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' },
  },
  {
    id: 'sidebar',
    label: 'Sidebar split',
    group: 'Grid',
    description: 'Narrow sidebar plus flexible main column',
    style: { display: 'grid', 'grid-template-columns': '260px minmax(0, 1fr)', gap: '24px' },
    mobile: { 'grid-template-columns': '1fr' },
  },
  {
    id: 'contain',
    label: 'Centered container',
    group: 'Structure',
    description: 'Constrain width and center on the page',
    style: { width: '100%', 'max-width': '1180px', 'margin-left': 'auto', 'margin-right': 'auto' },
    mobile: { 'max-width': '100%', padding: '0 16px' },
  },
  {
    id: 'card-surface',
    label: 'Card surface',
    group: 'Structure',
    description: 'Soft surface, border and radius',
    style: {
      'background-color': '#141420', border: '1px solid #2a2a3f', 'border-radius': '16px',
      padding: '24px', 'box-shadow': '0 12px 32px rgba(0, 0, 0, 0.22)',
    },
    mobile: { padding: '16px', 'border-radius': '12px' },
  },
];

export const SPACING_SCALE = [0, 4, 8, 12, 16, 24, 32, 48, 64, 96];

export const FLEX_ALIGN = [
  { value: 'stretch', label: 'Stretch' },
  { value: 'flex-start', label: 'Start' },
  { value: 'center', label: 'Center' },
  { value: 'flex-end', label: 'End' },
  { value: 'baseline', label: 'Baseline' },
];

export const FLEX_JUSTIFY = [
  { value: 'flex-start', label: 'Start' },
  { value: 'center', label: 'Center' },
  { value: 'flex-end', label: 'End' },
  { value: 'space-between', label: 'Between' },
  { value: 'space-around', label: 'Around' },
  { value: 'space-evenly', label: 'Evenly' },
];

export const FLEX_DIRECTIONS = [
  { value: 'row', label: 'Row →' },
  { value: 'column', label: 'Column ↓' },
  { value: 'row-reverse', label: 'Row ←' },
  { value: 'column-reverse', label: 'Column ↑' },
];

export const POSITIONS = [
  { value: '', label: 'Auto' },
  { value: 'static', label: 'Static' },
  { value: 'relative', label: 'Relative' },
  { value: 'absolute', label: 'Absolute' },
  { value: 'sticky', label: 'Sticky' },
  { value: 'fixed', label: 'Fixed' },
];

export const OVERFLOWS = [
  { value: '', label: 'Visible' },
  { value: 'hidden', label: 'Hidden' },
  { value: 'scroll', label: 'Scroll' },
  { value: 'auto', label: 'Auto' },
];
