# Changelog

## 1.3.0

### Added
- **Design-system prompting in generation**: AI generation guidance for colour, type scale, spacing rhythm, section variety, and responsive overrides.
- **3-attempt edit repair loop**: AI edit application now retries repair up to 3 attempts when model output is invalid.
- **Deterministic design improvement suggestions**: `suggestDesignImprovements()` reviews generated/edited projects (navbar/footer coverage, broken internal paths, missing page SEO, low animation coverage, missing responsive overrides, unoptimized media).
- **Ambiguity clarification**: Short ambiguous AI edit instructions return a clarification question instead of being applied blindly.
- **AI suggestion/clarification UI**: Suggestions and clarification questions are surfaced in AI Studio and the editor AI assistant (suggestions are never auto-applied).
- **Accessibility/SEO export utilities**: Added deterministic accessibility-check and sitemap/robots.txt generator utilities (`src/lib/a11y.ts`).

### Improved
- **AI Studio + editor assistant UX**: Clarifications render as assistant questions (not error toasts) and suggestions are shown as optional follow-ups.

### Verified
- TypeScript compilation clean (`npx tsc --noEmit`) — previously reported.
- Production build successful (`npm run build`) — previously reported.
- Core checks passing (58/58) — previously reported.
- AI e2e checks passing (11/11) — previously reported.

## 1.2.1
- Initial release baseline.

## 1.2.0

### Added
- Template library with professionally designed templates
- Typography controls (font stacks, weights, palettes)
- Styling controls (gradients, backgrounds, borders)
- Animation presets (preset animations with configurable timing)
- Layout engine (flexbox, grid, responsive overrides)
- Asset management (upload, organize, replace, delete)
- Responsive overrides (desktop, tablet, mobile breakpoints)
- Undo and redo functionality with full history

### Improved
- Responsive editing across desktop, tablet, mobile breakpoints
- Website export (ZIP with minify/assets/project toggles)
- AI Studio interface and editor assistant UI

### Fixed
- TypeScript compilation errors
- Build stabilization

---
*Version 1.3.0 — Building What's Next*
