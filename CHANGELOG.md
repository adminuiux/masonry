# Changelog

All notable changes to the `@adminuiux/masonry` plugin will be documented in this file.

## [1.0.3] - 2026-12-20

### Added / Updated

- Responsive Breakpoints upadted as per bootstrap v6.

## [1.0.2] - 2026-12-10

### Added / Updated

- Verify Exports
- Verify Defaults & Static Properties
- All exports are correctly defined.

## [1.0.1] - 2026-11-19

### Added / Updated

- Exported `initGallery` helper for auto-discovering standalone gallery and lightbox grids (`[data-gallery-target]`, `[data-lightbox-target]`).
- Added `data-loop` support (default `false`, set `true` to enable cyclical carousel navigation).
- Lightbox integration with Bootstrap 6 tab switching reflow (`shown.bs.tab`) and dynamic DOM updates.
- Updated AdminUIUX design system token integration and enhanced tooltip styling.
- Added comprehensive unit test assertions for `AdminUIUXMasonry`, `initMasonry`, and `initGallery` exports.

## [1.0.0] - 2026-10-28

### Added

- Pure zero-dependency responsive masonry layout engine.
- Shortest-column bin-packing layout algorithm with nested parent container awareness.
- Multi-column spanning support (`data-span="2"`).
- Dynamic aspect-ratio height auto-alignment (`data-aspect-ratio="16/9"`).
- Interactive fullscreen photo slider lightbox with animated `.backdrop`.
- Detection and binding of on-page `#adminuiuxLightboxModal` for full frontend HTML/CSS customization.
- Touch-swipe gesture detection for mobile devices (`touchstart`, `touchmove`, `touchend`).
- Keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`).
- Zoom in/out, photo download, and fullscreen theater modes.
- `data-thumb-preview` support (default `true`, hide when `false`).
- Aliases for column configuration: `data-columns`, `data-column`, `data-cols`, and `data-col`.
- JSON responsive breakpoint map via `data-responsive='{"768": 2, "1024": 3}'`.
- Dynamic programmatic methods: `setColumns(cols)`, `addItem(cardEl)`, `refresh()`, `layout()`, `destroy()`, `closeLightbox()`.
- Automatic layout recalculation on Bootstrap 6 tab switch (`shown.bs.tab`).
- UMD, ESM, and browser bundle distributions.
