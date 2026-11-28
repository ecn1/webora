export interface FreeformBox {
  /** Border-box offset from the containing block's padding edge. */
  left: number;
  top: number;
  width: number;
  height: number;
  marginLeft: number;
  marginTop: number;
  /** Computed margin shorthand, used to restore the element when unpinning. */
  margin: string;
  parentWidth: number;
  parentHeight: number;
  scale: number;
}

function angleFromRotate(raw: string): number {
  const value = raw.trim().toLowerCase();
  const number = parseFloat(value);
  if (!Number.isFinite(number)) return 0;
  if (value.endsWith('turn')) return number * 360;
  if (value.endsWith('rad')) return (number * 180) / Math.PI;
  if (value.endsWith('grad')) return number * 0.9;
  return number;
}

/** Reads a rotation from either the standalone `rotate` property or a simple transform. */
export function readRotation(style: Record<string, string>): number {
  if (style.rotate) return angleFromRotate(style.rotate);
  const transform = style.transform || '';
  const match = transform.match(/rotate(?:3d)?\(\s*(-?[\d.]+)(deg|rad|turn|grad)\s*\)/i);
  if (match) return angleFromRotate(`${match[1]}${match[2]}`);
  return 0;
}

/**
 * Measures a rendered canvas element in page-local pixels. The editor canvas is
 * scaled with CSS zoom, so screen rects are converted back through the site's
 * own rendered/layout width ratio.
 */
export function readFreeformBox(id: string): FreeformBox | null {
  if (typeof document === 'undefined') return null;
  const node = document.querySelector<HTMLElement>(`[data-el-id="${CSS.escape(id)}"]`);
  if (!node) return null;
  const site = node.closest<HTMLElement>('.webora-site');
  const siteRect = site?.getBoundingClientRect();
  const scale =
    site && site.offsetWidth > 0 && siteRect && siteRect.width > 0 ? siteRect.width / site.offsetWidth : 1;
  const parent = (node.offsetParent as HTMLElement | null) ?? site;
  if (!parent) return null;
  const parentRect = parent.getBoundingClientRect();
  const nodeRect = node.getBoundingClientRect();
  const computed = getComputedStyle(node);
  const marginLeft = parseFloat(computed.marginLeft) || 0;
  const marginTop = parseFloat(computed.marginTop) || 0;
  const borderLeft = parent.clientLeft || 0;
  const borderTop = parent.clientTop || 0;

  return {
    left: (nodeRect.left - parentRect.left) / scale - borderLeft,
    top: (nodeRect.top - parentRect.top) / scale - borderTop,
    width: nodeRect.width / scale,
    height: nodeRect.height / scale,
    marginLeft,
    marginTop,
    margin: `${computed.marginTop} ${computed.marginRight} ${computed.marginBottom} ${computed.marginLeft}`,
    parentWidth: (parentRect.width - borderLeft * 2 * scale) / scale,
    parentHeight: (parentRect.height - borderTop * 2 * scale) / scale,
    scale,
  };
}

export function formatPx(value: number): string {
  return `${Math.round(value)}px`;
}
