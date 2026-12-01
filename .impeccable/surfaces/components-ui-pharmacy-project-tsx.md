---
version: 1
slug: "components-ui-pharmacy-project-tsx"
primary_target: "components/ui/pharmacy-project.tsx"
related_targets: ["app/page.tsx","app/work-showcase.css"]
---

# Work section

Mode: Experience. Extend the existing midnight navy and lavender portfolio for hiring teams first, instructors second.

Approved comp: output/design/work-section-concept-v1.png. User approved this exact sample and explicitly requires cashier username and password to remain visible. No changes to the hero, intro, about, footer or contact behavior.

## Direction contract

THESIS: Show Pharxmaco as one large software walkthrough, replacing the dense project map. Illustrative HTML interfaces are clearly labeled sample data.

OWN-WORLD: Inherit the existing #0b1120 navy, #bec8ff lavender, Manrope headings, DM Sans body and Georgia italic accent. Keep the surrounding navigation and starfield.

STORY: Understand the ongoing team project and Sean's contribution, review POS, inventory and transaction history, then open the live system or download the brief. The cashier login is always expanded beside those actions: cashier / cashier123.

FIRST VIEWPORT: Large Selected work heading, three chapter controls, a compact left project summary and a dominant right browser-style interface. Preserve approximately the comp's 30/70 column balance. Add the requested credentials below the live link even though the comp omits them.

FORM: User-pinned cinematic walkthrough. POS → inventory → transaction history is one scroll sequence; the preview and project summary remain sticky on tall desktop screens. Smaller and reduced-motion viewports use direct chapter selection, with all previews stacked on phones. Seed: user-pinned existing sample; no direction roll needed.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Realized behavior

- Desktop pinning requires at least 1101px width, 850px height, and enough viewport height for the complete stage plus 136px. Reduced motion disables pinning. Pausing disables animation while retaining the scroll track and stage layout.
- The desktop previews occupy one grid cell. Inactive chapters use `visibility: hidden`, reserving the tallest chapter's height; the scroll cue also keeps its space to avoid changing pin eligibility between chapters.
- The summary/preview grid uses `.75fr / 2fr`; the project title scales to `clamp(42px, 4.7vw, 72px)`. Summary description, contribution, and desktop actions use 16px text. Technology appears before the expanded cashier details.
- Desktop preview inner layouts have a 550px minimum height. Inventory rows use compact vertical padding and inline metadata; phone metadata returns to separate lines. The scroll cue names the next chapter and marks the end on the last chapter.
- The header stays visible while Work has `aria-current="location"` in the main navigation. The existing header behavior outside that state is retained.
- At 1000px and below, all three chapters stack and the controls scroll directly to their sections. At 600px and below, the project summary becomes one column and the illustrative app sidebar is hidden.
- Previews are non-interactive HTML illustrations with visible sample-data captions and an accessible image description. The live-system and document links remain separate actions. Cashier credentials remain openly visible and selectable: `cashier` / `cashier123`.
- `DESIGN.md` and `.impeccable/design.json` document the incumbent system and this extension. Their existence does not record a formal finish-gate approval.
