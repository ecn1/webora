import { readFileSync, writeFileSync } from 'node:fs';

let src = readFileSync('src/types.ts', 'utf8');
const anchor = 'export type View =';
// Insert new interfaces before the View type export
const newTypes = `
export interface LibraryComponent {
  id: string;
  name: string;
  description: string;
  category: string;
  createdAt: number;
  updatedAt: number;
}

/** Component instance stored on a page element. */
export interface ComponentInstance {
  sourceId: string;        // id of the LibraryComponent
  overrides: Record<string, string>; // per-instance property overrides (e.g., text content, colors)
}

/** Version snapshot of a project. */
export interface ProjectVersion {
  id: string;
  name: string;
  description?: string;
  createdAt: number;
  projectSnapshot: any;  // Project; assets stored by id reference only
}

/** SEO fields per page and project-wide defaults. */
export interface SeoFields {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  canonical?: string;
}

/** Accessibility issue detection result. */
export interface A11yIssue {
  type: 'contrast' | 'missing-alt' | 'heading-hierarchy' | 'form-label' | 'interactive-name' | 'reduced-motion';
  severity: 'error' | 'warning' | 'info';
  elementId: string;
  message: string;
  suggestion?: string;
}

/** Export file structure. */
export interface ExportFile {
  path: string;
  content: string | Uint8Array;
  mimeType?: string;
}

export interface ExportOptions {
  includeAssets: boolean;
  minify: boolean;
  includeProject: boolean;
  generateSitemap: boolean;
  generateRobots: boolean;
}
`;

if (src.indexOf(anchor) === -1) {
  console.error('Anchor not found');
  process.exit(1);
}
if (src.indexOf(anchor, anchor.length) !== -1) {
  console.error('Anchor not unique');
  process.exit(1);
}
src = src.slice(0, src.indexOf(anchor)) + newTypes + '\n' + src.slice(src.indexOf(anchor));
writeFileSync('src/types.ts', src);
console.log('done');
