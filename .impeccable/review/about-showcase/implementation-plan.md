# About implementation plan

Approved reference: .impeccable/mocks/about-journey.png (1536x1024). User selected the first image, the horizontal timeline, on 2026-10-27. Use the existing Manrope/DM Sans/Georgia faces despite the CLI catalog-only rank suggesting unrelated faces; the established typography is user-pinned. No new raster ships.

Current formal phase: plates, no raster assets owed. Five-item plan-review session 7e2482ed2d3eed7527d24fa8d1cecabf69a7cf8d0670cf18dc3f13d2322f03d3, revision ed6f661d114f1f79883f66a664eea7315e8f8bd28441778a0b4e5be81ca18f51, at http://127.0.0.1:59455/. Approval is pending; do not fabricate a receipt. Prior Work state is retained under .impeccable/archive/work-2026-10-26/build.

Implementation after real plan approval:
- New components/ui/about-section.tsx, imported in app/page.tsx instead of the old About markup. Keep id=about and the wrap/section-space convention. Import new app/about-editorial.css through app/layout.tsx, after existing CSS.
- Retain all existing information from app/lib/portfolio-profile.ts. Intro and project-summary copy follow the selected image. Keep detailed contribution and debugging/teamwork prose below the toolkit so the opening stays compact.
- Opening: uppercase About me label (explicitly retained by the selected comp), large two-line Hi, I’m Sean. / lavender italic Web developer. Use existing data-scroll-reveal, data-reveal-stagger, data-reveal-detail=lines hooks and reveal-line-inner spans. No extra render loop.
- Education: four-column semantic education facts along one thin horizontal line. Degree and school occupy the wide first column; academic period 2023–Present, Year 4 of 4, and BSIS 4-1 follow. No invented milestones or graduation claims. A single finite line-draw animation runs when data-revealed=true. Default content remains visible; paused/reduced motion shows the completed static line.
- Biography: two readable introductory paragraphs at left, résumé download and availability at right. Resume uses existing href and DOCX format. Preserve existing detailed responsibilities and original working-style paragraph in a quiet lower notes region.
- Toolkit: keep all seven existing flat SVG logos and accessible labels. Three aligned desktop groups (Backend, Database, Frontend), wrapping into rows at tablet/mobile. No fake buttons or unnecessary tab stops; decorative icon hover only, all names always visible.
- Faint flat orbital linework may echo the selected comp, with existing global starfield retained. It must not become a raster substitute, huge new scene or global background change.
- Scope: preserve hero, intro, Work including cashier credentials, navigation, footer/contact and document bytes.

Verification: production build, full existing test suite once, TypeScript and targeted lint; rendered information and download remain present. Browser check 1536x1024, 1440 desktop, 768 tablet, 390 and 320 mobile plus user-width viewport. Check no overflow, readable degree/school and all seven tools, pause/reduced-motion fallback, finite heading/line reveal, download request, keyboard navigation. Capture/validate the actual About section before handing to the prescribed fresh finish reviewer. Follow real disposition, then prescribed documenter updates/evidence checks. Do not claim the old Work formal gate passed.
