# Design QA

## Evidence

- Source visual truth: `/Users/lukasblaha/Documents/New project/audit-rb-taxi/02-mobile-home.png`
- Implementation screenshot: `/Users/lukasblaha/Documents/New project/audit-rb-taxi/04-repo-fixed-mobile-cookie.png`
- Mobile menu screenshot: `/Users/lukasblaha/Documents/New project/audit-rb-taxi/05-repo-fixed-mobile-menu.png`
- Desktop implementation: `/Users/lukasblaha/Documents/New project/audit-rb-taxi/06-repo-fixed-desktop.png`
- Combined comparison: `/Users/lukasblaha/Documents/New project/audit-rb-taxi/07-compare-repo-mobile.png`
- Viewports: 390 × 844 mobile; 1440 × 1000 desktop
- State: first visit with cookie consent visible; mobile navigation open; desktop first visit

## Full-view comparison evidence

The combined mobile comparison uses the same viewport and production content on both sides. The patched repository preserves the original brand, imagery, colors, type hierarchy, copy, controls, radii, and general composition. Intentional changes condense the two hero CTAs into one row, move the vehicle and arrival card above the fold, reduce the cookie panel, and suppress the persistent CTA while consent is visible.

Focused crops were not needed because the native-size composite keeps all changed typography, controls, imagery, and spacing legible.

## Required fidelity surfaces

- Fonts and typography: unchanged production font stack and hierarchy; both mobile CTA labels remain on one line at 390 px.
- Spacing and layout rhythm: mobile hero ends at 637 px and consent height is 150 px; no horizontal overflow. Desktop hero remains 680 px tall.
- Colors and visual tokens: original navy, gold, surface, border, shadow, and semantic green tokens remain unchanged. Small hero copy receives a higher-contrast compatible tint.
- Image quality and assets: original repository logo and vehicle assets are used without replacement or recompression.
- Copy and content: production Czech navigation, hero, CTA, arrival, and consent copy is unchanged.

## Interaction checks

- Consent visible: persistent mobile CTA is hidden.
- Consent dismissed: persistent CTA returns.
- Menu open: consent and persistent CTA are hidden; menu has a 743 px internal scroll area.
- Menu button synchronizes its Czech accessible label and `aria-expanded` value.
- Escape closes the menu and restores focus to its button.
- Console errors and warnings: none.

## Findings

- No actionable P0, P1, or P2 findings remain.
- P3: the fixed consent panel still covers part of the first benefits card. This is expected for the consent surface and is materially smaller than the original overlap.

## Comparison history

### Iteration 1

- P1: the original 191 px consent panel and 70 px persistent CTA were stacked. Fixed by hiding the CTA during consent and reducing consent to 150 px.
- P1: consent and persistent CTA obscured the open menu. Fixed by suppressing both and adding viewport-constrained menu scrolling.
- P2: vehicle and arrival reassurance were mostly below the fold. Fixed by reducing mobile hero spacing and placing CTAs in one row.

### Iteration 2

- P2: the real repository icons caused “Objednat online” to wrap at 390 px. Fixed with equal columns, tighter gaps, and single-line mobile CTA typography.
- Post-fix evidence: `04-repo-fixed-mobile-cookie.png` and `07-compare-repo-mobile.png`.

## Implementation checklist

- Run `node --check assets/js/main.js`.
- Test consent, persistent CTA, menu, Escape, and desktop rendering.
- Review the diff before publishing.

final result: passed
