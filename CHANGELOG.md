# Changelog

## 1.3.0

### Added
- **Design-system prompting in generation**: Colours, type scale, spacing rhythm, section variety, responsive overrides
- **3-attempt edit repair loop**: Improved repair reliability with up to 3 repair attempts
- **Design improvement suggestions**: Deterministic design review (navbar/footer coverage, paths, SEO, animations, responsive overrides, media optimization)
- **Ambiguity clarification**: `isAmbiguousInstruction()` + `clarificationQuestion()` for short ambiguous requests
- **Suggestions/clarification surfaced** in AI Studio + editor assistant (never auto-applied)
- **Clarification renders as question (kind `text`), not error**

### Improved
- **AI Studio + editor assistant UI**: Suggestions and clarification questions now surfaced in both interfaces
- **Accessibility utilities**: Deterministic checker (contrast, missing-alt, heading-hierarchy, form-label, interactive-name, reduced-motion)
- **Sitemap/robots.txt generation**: Automated generation for exported websites
- **archived flag** in Project settings (backward-compatible default: `false`)

### Fixed
- TypeScript compilation clean
- Production build successful
- All 58 core test checks passing
- All 11 AI e2e checks passing

### Fixed
- TypeScript compilation errors from new files resolved
- Build stabilization from previous error states

## 1.2.1
- Initial release baseline

---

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

*Website builder and AI features for creating, editing, and exporting websites without code.*

---
*Version 1.3.0 — Building What's Next*