# Changelog

All notable changes to the Ocean Paradise website are documented in this file.

## [2026-03-01] - Fix broken amenity images and enrich carousels

### Fixed
- Pool: Fixed 2 broken images (`.png` → `.jpg` extension mismatch)
- Sports: Fixed 2 broken images (`.png` → `.jpg` extension mismatch)

### Added
- Pool: Added 3 new images (pool lounge, pool complex aerial, pool panorama) — now 5 total
- Sports: Added 2 new images (playground, outdoor tennis) — now 4 total
- Reception: Added 4 new images (lobby lounge, lobby view, building exterior, grand entrance) — now 5 total
- Restaurant: Added 2 new images (corner view, front view) — now 5 total
- Kids: Added 1 new image (activity area) — now 2 total
- Bilingual translation keys (EN/ES) for all new amenity images

## [2026-03-01] - Design system retouch for property pages

### Changed
- PropertyCard: Upgraded to luxury design tokens (glass morphism badges, mocha accents, FaHeart icon, cinematic aspect ratio, refined shadows)
- PropertiesClient: Applied design-system gradient to hero, glass stat cards, luxury filter panel, warm-gray palette for text/borders, refined pagination
- Property detail page: Premium nav header with backdrop blur, midnight gallery overlays, silver-50 stat grid, mocha feature dots, luxury sidebar cards with explicit CTA buttons (removed btn-primary/btn-secondary hacks), warm-gray contact cards
- ImageGalleryModal: Immersive midnight backdrop, serif title, taller image container, softened nav arrows, rounded-xl thumbnails with active shadow

## [2026-02-22] - Changelog initialization

### Added
- Created CHANGELOG.md to track all site changes going forward
- Updated CLAUDE.md with improved documentation: path alias, env vars table, API route docs, virtual-tours route, inventory update workflow, and changelog instructions
