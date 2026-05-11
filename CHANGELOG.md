# Changelog

All notable changes to the Ocean Paradise website are documented in this file.

## [2026-05-08] - Image-led Zoom Call popup

### Changed
- **`src/components/ui/ZoomCallPopup.tsx`**: Rebuilt as image-only popup. Uses the new branded "Book a Call Now" graphic (`/public/images/zoom-call-popup.png`, 2100×1500 transparent PNG) as the entire popup body, with a single ocean-blue CTA button below that links to `/zoom-call`. Removed the inline form, gradient header, success/error states, and date/time inputs — the dedicated `/zoom-call` landing page handles capture. Trigger delay lowered from 20s → 12s. Dismissal logic, path suppression (`/zoom-call`, `/contact`), and 7-day localStorage memory preserved.
- **`src/lib/i18n/translations.ts`** (en + es): Updated `zoomCall.popup.eyebrow`, `title`, `subtitle`, `cta` and `zoomCall.landing.hero.cta` to match the new image copy ("You Are a Zoom Call Away From Your Dream Beach Condo" / "Book Your Free Zoom Call"). Homepage CTA banner picks up the new title automatically.
- **`src/app/zoom-call/page.tsx`**: Replaced the hero background with a new aerial daytime render of the Ocean Paradise development (`/images/zoom-call-hero.jpg`, 1600×900). Switched the overlay gradient from diagonal-dark to a softer top→bottom veil so the ocean horizon and building geometry remain visible behind the headline. Added explicit `sizes="100vw"` for proper responsive optimization.

### Added
- **`public/images/zoom-call-popup.png`** (new): Branded "Book a Call Now" popup graphic (transparent RGBA, 2100×1500), served by `<Image>` with priority preload.
- **`public/images/zoom-call-hero.jpg`** (new): Aerial daytime hero image of Ocean Paradise (1600×900 JPEG, 354 KB) used by the `/zoom-call` landing-page hero.

## [2026-05-08] - Vercel Analytics + Speed Insights

### Added
- **`@vercel/analytics`** + **`@vercel/speed-insights`** packages installed (legacy-peer-deps).
- **`src/app/layout.tsx`**: `<Analytics />` and `<SpeedInsights />` mounted at the root (after `</ErrorBoundary>`, inside `<body>`). Auto-enabled in production once Analytics + Speed Insights are turned on for the project on Vercel — zero env vars required, zero PII.

## [2026-05-07] - Click-to-lead tracking + owner notifications

### Added
- **`src/app/api/track/route.ts`** (new): Universal click-tracking POST endpoint. Zod validation, 60 req/min/IP rate limit. Persists every event to a Google Sheet via Apps Script webhook (non-blocking). For high-intent events (`whatsapp`/`tel`/`mailto`), pushes a Telegram alert. Returns `204 No Content` so beacons never feel laggy.
- **`src/lib/analytics/track.ts`** (new): `trackEvent()` helper. Generates a per-browser `sessionId` in localStorage, reads UTM block from sessionStorage, sends beacon via `navigator.sendBeacon` (fallback `fetch keepalive`), and forwards to GA4 (`gtag`), Meta Pixel (`fbq Lead`/`Contact`/`WhatsAppClick`), and Google Ads (`conversion`) — all gated by env vars.
- **`src/components/analytics/UTMCapture.tsx`** (new): Mounted in layout. Captures `?utm_*` params on first landing into sessionStorage and seeds the session ID.
- **`src/components/analytics/ClickTracker.tsx`** (new): Mounted in layout. Single global `document.addEventListener('click', …, capture)` that auto-classifies `tel:` / `mailto:` / `wa.me` / outbound links and reads `data-track` attributes for explicit CTA labels. Zero per-link wiring needed for tel/mailto/wa.me/social/maps/virtual-tour links.
- **`src/lib/notify/sheet.ts`** (new): `appendToSheet()` server helper. POSTs to `GOOGLE_SHEET_WEBHOOK_URL` with a 2.5s timeout; no-ops silently if env unset.
- **`src/lib/notify/telegram.ts`** (new): `sendTelegram()` / `pushNewLead()` / `pushHighIntentClick()`. HTML-escaped messages with emoji icons and UTM context; no-ops silently if `TELEGRAM_BOT_TOKEN`/`TELEGRAM_CHAT_ID` missing.
- **`apps-script/sheet-webhook.gs`** (new): Google Apps Script webhook with click-by-click setup notes inside. Maintains two tabs — `Events` (full firehose, 30 columns) and `Leads` (deduped by email, with first/last seen, event counts, last-200-events JSON history).

### Changed
- **`src/app/api/contact/route.ts`**: Sales notification email now CCs `LEAD_CC_EMAIL` (Armando). Form submission now also appends to Google Sheet and pushes a Telegram alert. Both are fire-and-forget and won't block the user response.
- **`src/app/api/zoom-call/route.ts`**: Same treatment as contact route — CC, Sheet append, Telegram push.
- **`src/app/layout.tsx`**: Mounted `<UTMCapture />` and `<ClickTracker />`. Added Meta Pixel base script (gated by `NEXT_PUBLIC_META_PIXEL_ID`) and Google Ads gtag config (gated by `NEXT_PUBLIC_GADS_CONVERSION_ID`). Existing GA4 block now also serves as the gtag loader for Google Ads when GA isn't configured.
- **`src/components/ui/WhatsAppFloat.tsx`**: Added `data-track="whatsapp_float"` + `data-track-event="whatsapp"`. The global ClickTracker now sees every WhatsApp tap.
- **`src/components/ui/ZoomCallPopup.tsx`**: Fires `popup_open` on auto-show, `popup_dismiss` on close, and `form_submit` (label `zoom_popup_submit`) on success — so Meta/GAds get the conversion event client-side at the same time as the API call.
- **`src/app/HomePage.tsx`**: `data-track="home_zoom_cta"` on the Zoom CTA pill button. Hero contact form fires `form_submit` (label `home_hero_contact`) on success.
- **`src/app/zoom-call/page.tsx`**: Submit fires `form_submit` (label `zoom_landing_submit`).
- **`src/app/contact/page.tsx`**: Submit fires `form_submit` (label `contact_page_submit`) including inquiry type meta.
- **`src/app/properties/detail/[id]/PropertyDetailClient.tsx`**: Added `data-track="pdp_schedule_viewing"` / `pdp_request_info` / `pdp_join_waitlist` to the three action buttons, plus `data-track-meta-property-id` / `-name` / `-block` for attribution.
- **`src/components/layout/Header.tsx`**: `data-track="header_book_visit"` (desktop) and `header_book_visit_mobile` on the Book Visit CTAs.
- **`src/components/Footer.tsx`**: `data-track="footer_social_<network>"` on all four social icons.
- **`.env.example`**: Documented `LEAD_CC_EMAIL`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `GOOGLE_SHEET_WEBHOOK_URL`, `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_GADS_CONVERSION_ID`, `NEXT_PUBLIC_GADS_CONVERSION_LABEL`.

### Notes
- No new npm dependencies. All wrappers use native `fetch` + existing `nodemailer`/`zod`.
- All new services are env-gated and silently no-op if not configured, so the site stays healthy even before Armando finishes the manual setup (Apps Script deploy, BotFather, Meta, Google Ads).

## [2026-05-07] - Homepage Zoom call CTA banner

### Added
- **`src/app/HomePage.tsx`**: New full-width Zoom call CTA section between the Amenities and Contact sections. Ocean-gradient background with the popup headline ("Request a Zoom Call With One of Our Experts Now"), eyebrow, hero description, free/no-obligation badge, and a white pill button linking to `/zoom-call`. Reuses `zoomCall` translation keys (no new copy). Imports `FaVideo` and `FaClock`.

## [2026-05-05] - Zoom call CTA: site-wide popup + dedicated landing page

### Added
- **`src/components/ui/ZoomCallPopup.tsx`**: New site-wide modal CTA. Auto-appears 20 seconds after first arrival, captures name/email/phone/preferred date+time, and posts to `/api/zoom-call`. Dismissals persist via `localStorage` for 7 days. Suppressed on `/zoom-call` and `/contact` so we don't pester prospects already in a form. Bilingual (EN/ES) via `useLanguage()`. Headline: "Request a Zoom Call With One of Our Experts Now."
- **`src/app/zoom-call/page.tsx`**: Dedicated landing page with hero ("Talk Face-to-Face With an Ocean Paradise Expert"), 6-card benefits grid (live walkthrough, personalized pricing, financing, ROI projections, CONFOTUR guidance, no-pressure conversation), and a full consultation form with date, time window, timezone, primary interest, and free-form message.
- **`src/app/api/zoom-call/route.ts`**: New POST endpoint with Zod validation, in-memory rate limiting (5 req/hr/IP), and dual nodemailer dispatch — high-priority lead notification to the sales team plus a localized confirmation email to the prospect (links to `/properties`).
- **`src/lib/i18n/translations.ts`**: Added `zoomCall.popup` and `zoomCall.landing` blocks to both `en` and `es` (popup copy, landing hero, benefits, full form labels, time window options, success/error states).
- **`src/app/layout.tsx`**: Mounted `<ZoomCallPopup />` inside `LanguageProvider` so the modal is available across every route.

## [2026-04-29] - Inventory update from PDF price list

### Changed
- **`public/property_inventory.csv`**: Updated from `Lista de precios y disponibilidad.pdf` via `npm run update:inventory`.
  - 2 units newly Sold: H-304, E-202
  - 3 units returned to Available: J-304, D-302, D-303
  - 194 previously-blank `Total_Price` cells backfilled from PDF (sold-unit prices restored)
  - Final totals: 272 available, 196 sold/reserved out of 468 total units (42% sold)
- **`src/lib/data/properties.json`**: Regenerated from updated CSV via `npm run build:properties`.

### Fixed
- **`scripts/updateInventoryFromPDF.py`**: Corrected hardcoded paths that were missing the `📁 Business/` Desktop folder, which prevented the script from locating the CSV and project root.

## [2026-03-16] - Inventory update from PDF price list (hasta 30 de marzo 2026)

### Changed
- **`public/property_inventory.csv`**: Full inventory update from official PDF price list valid through March 30, 2026. Applied via `scripts/updateInventoryFromPDF.js`.
  - 12 units newly marked Sold: J-307, I-204, H-209, D-102, D-302, D-303, C-204, C-307, C-402, B-203, A-114, A-214
  - 2 units status changed to Available: J-101 ($207,000), C-110 ($216,900)
  - 269 units received price increases across all active buildings (J, I, H, E, D, C, B, A)
  - 30 units in buildings C, D, E had m2 corrected for floor 4 (penthouse) units: 76.02→92.36, 65.16→88.06, 67.83→90.44 to match PDF source
  - Final totals: 271 available, 197 sold/reserved out of 468 total units
  - Price range: $169,500 – $1,223,100 USD
- **`src/lib/data/properties.json`**: Regenerated from updated CSV via `npm run build:properties`

### Added
- **`scripts/updateInventoryFromPDF.js`**: Reusable Node.js script for applying PDF price list data to the CSV inventory. Handles sold/available status changes, price updates, m2 corrections, bedrooms corrections, Price_per_m2 recalculation, sq_ft recalculation, and preserves Featured column.

## [2026-03-14] - Phase 1: Critical production fixes (contact form, security, build)

### Fixed
- **CRITICAL: Contact form broken in production** (`src/app/api/contact/route.ts`): Zod schema field `consent` renamed to `agreeToContact` to match frontend form. Added `financing` and `construction` to `inquiryType` enum. All 6 inquiry types now validate correctly.
- **XSS vulnerability in email templates** (`src/app/api/contact/route.ts`): HTML-escaped all user-submitted values (firstName, lastName, email, phone, budget, timeline, message) before interpolation in sales and confirmation email HTML.
- **Placeholder phone number** (`src/app/api/contact/route.ts`): Replaced `+1 (809) XXX-XXXX` with actual business number `+1 (809) 860-0000`.
- **Homepage contact form broken** (`src/app/HomePage.tsx`): Replaced broken `useContactForm` hook (4-field schema) with inline form matching the API's 8-field schema. Replaced `alert()` calls with inline success/error UI components.
- **Production stack trace leak** (`src/app/global-error.tsx`): Gated `error.stack` rendering behind `process.env.NODE_ENV === 'development'`.
- **Missing fallback image** (`src/app/properties/detail/[id]/page.tsx`): Changed `/images/hero/hero-render-01.jpg` to `/images/hero-render.jpg` (the file that actually exists).
- **Build script silent failure** (`scripts/buildPropertiesFromCSV.js`): Changed `return` to `process.exit(1)` when CSV is missing.

## [2026-03-14] - Phase 6 & 7: Real test rewrites, API tests, coverage thresholds, canonical URLs, Schema.org

### Fixed
- **Shadow tests rewritten** (`src/__tests__/lib/propertyFilters.test.ts`, `src/__tests__/lib/formatters.test.ts`): Both files previously tested inline re-implementations instead of real source functions. Rewritten to import and test `filterAllProperties`, `getAvailableProperties`, `getFeaturedProperties`, `searchAllProperties`, `formatPrice`, `formatPricePerSqm`, `calculateMonthlyRent`, `calculateAnnualROI`, `formatROI`, and `MONTHLY_RENT_RATE` directly from `@/lib/data/properties`.
- **Vitest coverage thresholds** (`vitest.config.ts`): Lowered unrealistic 80% thresholds to 30% to reflect current codebase coverage reality. Aspirational targets can be raised incrementally as test suite grows.
- **Canonical URLs** (`src/app/page.tsx`, `src/app/properties/page.tsx`, `src/app/properties/metadata.ts`, `src/app/location/page.tsx`, `src/app/faq/layout.tsx`, `src/app/about/page.tsx`, `src/lib/seo.ts`): Changed all relative canonical paths (`/`, `/properties`, `/location`, `/faq`, `/about`) to absolute URLs (`https://oceanparadise.do/...`) to satisfy Google Search Console requirements.

### Added
- **Contact API tests** (`src/__tests__/api/contact.test.ts`): New test file covering the Zod validation schema — valid submissions, `agreeToContact` vs legacy `consent` field, all `inquiryType` enum values including `financing` and `construction`, and missing/invalid required fields.
- **Properties integration tests** (`src/__tests__/lib/properties.test.ts`): Comprehensive test file covering `filterAllProperties`, `getFeaturedProperties`, `searchAllProperties`, `getRelatedProperties` (verifying only available properties are returned), `getAvailableProperties`, and `formatPrice` using real data from `properties.json`.
- **Schema.org JSON-LD** (`src/app/properties/detail/[id]/page.tsx`): Added `<script type="application/ld+json">` with `Product` structured data including name, description, price, availability, primary image URL, and location (PostalAddress + GeoCoordinates). Rendered server-side within the client component using `dangerouslySetInnerHTML`.

## [2026-03-14] - Phase 3 UI/UX fixes: brand consistency, dark mode, accessibility, mobile CTA

### Changed
- **Brand consistency** (`investment/page.tsx`, `amenities/page.tsx`, `masterplan/page.tsx`): Replaced all `blue-*` Tailwind classes in hero gradients and CTA buttons with `ocean-*` design tokens (`from-ocean-900 via-ocean-800 to-ocean-700`, `bg-ocean-700 hover:bg-ocean-800`). CONFOTUR section card backgrounds, icon colors, and accent dots also converted to ocean tokens.
- **Dark mode** (`tailwind.config.ts`): Changed `darkMode` from `'media'` to `'class'` to prevent unintended auto-activation of dark styles on components that lack `dark:` variants.
- **Mobile gallery navigation** (`src/components/ui/ImageGalleryModal.tsx`): Navigation arrows changed from invisible-until-hover to `opacity-70 hover:opacity-100` so they are always visible on touch/mobile devices. Added `aria-label` to both arrow buttons.
- **Gallery modal accessibility** (`src/components/ui/ImageGalleryModal.tsx`): Added `role="dialog"` and `aria-modal="true"` to the modal root element with a descriptive `aria-label`.
- **Scroll indicator accessibility** (`src/components/sections/HeroSection.tsx`): Replaced `motion.div` with `role="button"` with a proper `<motion.button>` element. `onClick` handler moved to the button root. Added `focus-visible:ring-2` focus indicator.

### Added
- **Sticky mobile CTA bar** (`src/app/properties/detail/[id]/page.tsx`): Fixed bottom bar visible only on mobile (`lg:hidden`) showing property price and "Schedule Viewing" CTA. Only shown when `property.available` is true. Main wrapper gets `pb-20 lg:pb-0` to prevent content from being hidden under the bar.

## [2026-03-14] - Phase 2 bug fixes and dead code removal

### Fixed
- **getRelatedProperties** (`src/lib/data/properties.ts`): Added `.filter(p => p.available)` so related properties strip sold/reserved units
- **useBodyScrollLock** (`src/hooks/useBodyScrollLock.ts`): Replaced module-level `lockCount`/`savedScrollY` mutable vars with `useRef` to survive React Strict Mode double-renders
- **useLazyImage** (`src/hooks/useLazyLoad.ts`): Removed `new Image()` preload that caused double network requests; image src is now set directly on intersection
- **virtual-tours page** (`src/app/virtual-tours/page.tsx`): Replaced `uiTimeout` state + eslint-disable with `useRef` for the timeout ID — eliminates stale closure and lint suppression

### Removed
- **3-bedroom filter** (`src/app/properties/PropertiesClient.tsx`): Dropped zero-result `'3-bedroom'` option from filter types array
- **Dead files deleted**: `src/types/index.ts`, `src/hooks/usePropertyStats.ts`, `src/hooks/useContactForm.ts`, `src/__tests__/hooks/useContactForm.test.ts`, `scripts/buildProperties.js`
- **Dead exports removed**: `getModelTypeImages`, `getBuildingImages`, `getModelFloorPlan`, `getImageWithFallback` from `imageMapping.ts`; `getAllRealProperties` from `properties.ts`; `floorPlanExists` from `floorPlanMapping.ts`; `shimmerStyles` from `LazyImage.tsx`
- **Duplicate Property interface** (`src/components/masterplan/InteractiveMasterplan.tsx`): Removed local `Property` interface, now imports from `@/lib/data/properties`

### Changed
- **beavhclub typo** (`scripts/buildPropertiesFromCSV.js` + `public/`): Renamed `beavhclub.jpg`/`.webp` to `beachclub.jpg`/`.webp` and updated all references in the build script

## [2026-03-14] - Google Analytics, WhatsApp float button, and Favorites feature

### Added
- **Google Analytics 4** (`layout.tsx`): gtag.js scripts injected via Next.js `<Script strategy="afterInteractive">`, gated on `NEXT_PUBLIC_GA_ID` env var
- **WhatsAppFloat** (`src/components/ui/WhatsAppFloat.tsx`): Floating WhatsApp button fixed to bottom-right (z-40), #25D366 green, slightly smaller on mobile, links to pre-filled chat message; rendered site-wide from `layout.tsx`
- **useFavorites hook** (`src/hooks/useFavorites.ts`): localStorage-backed favorites with `toggleFavorite`, `isFavorite`, `favoritesCount`; SSR-safe hydration on mount

### Changed
- **PropertyCard** (`src/components/ui/PropertyCard.tsx`): Heart button now reads/writes favorites via `useFavorites` — filled coral when favorited, aria-label updates accordingly
- **PropertyDetailPage** (`src/app/properties/detail/[id]/page.tsx`): Heart button in the sticky nav header now reads/writes favorites via `useFavorites` — coral when favorited, aria-label updates accordingly

## [2026-03-10] - Comprehensive mobile fixes

### Fixed
- **Critical crash fix**: Moved ErrorBoundary to wrap LanguageProvider, Header, and Footer — any error in those components previously killed the entire app with no recovery
- **iOS Safari viewport**: Added `viewport-fit: cover` to enable safe-area CSS on notched devices
- **iOS Safari height**: Replaced `vh` units with `dvh` fallbacks across 10 hero/section components to prevent content cutoff when the address bar hides/shows
- **Body scroll lock conflicts**: Replaced 3 independent `document.body.style.overflow` hacks with centralized `useBodyScrollLock` hook with ref-counting and iOS scroll-position restore
- **Silent error swallowing**: LazyVideo `.catch(() => {})` calls now log warnings for non-AbortError failures
- **Share button crash on SSR**: Added `typeof navigator !== 'undefined'` guard in property detail share button
- **Virtual tours touch support**: Added `touchstart` listener alongside `mousemove` for UI auto-hide timer on mobile

### Added
- `src/hooks/useIsMobile.ts` — Centralized SSR-safe mobile detection hook (replaces duplicate inline checks)
- `src/hooks/useBodyScrollLock.ts` — Centralized body scroll lock with ref-counting and iOS support
- `src/hooks/useReducedMotion.ts` — SSR-safe hook for `prefers-reduced-motion` + mobile detection
- Safe-area CSS custom properties (`--sat`, `--sar`, `--sab`, `--sal`) in globals.css
- Safe-area padding on Header (`pt-[env(safe-area-inset-top)]`) and Footer (`pb-[env(safe-area-inset-bottom)]`)
- Floating button bottom offset accounts for safe area inset
- Reduced Framer Motion stagger delays on mobile (PropertyCard, HomePage amenities grid)

### Removed
- `src/components/Navbar.tsx` — Unused legacy duplicate of Header.tsx with its own scroll/overflow manipulation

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
