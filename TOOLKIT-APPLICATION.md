# EDUVISTA V3 — Toolkit application

This file records how the user's saved toolkit references inform the redesign. These are design and engineering reference projects, not claims that third-party packages have been installed or executed.

## Product and experience principles

- **Hallmark Design** — maintain a recognisable visual identity across the site instead of page-by-page styling.
- **Impeccable UI** — use restrained visual effects, intentional spacing, legible typography, consistent controls and accessible focus states.
- **UI/UX Pro Max** — keep navigation predictable, reduce choice overload, clarify the next learning action and make mobile layouts intentional.
- **Last These Days** — use trend awareness selectively; avoid adding fashionable effects that do not improve learning.
- **Humanizer** — write direct, natural, student-friendly English. Avoid generic marketing language and filler copy.
- **Diagram Design** — explain learning paths and technical concepts with simple diagrams when a diagram genuinely helps.
- **Ponytail Coding** — keep implementation readable, reusable and maintainable; avoid brittle page-specific patches.
- **REA (Agents)** — reserve agent architecture for a clearly scoped assistant feature; do not add an AI widget merely for decoration.
- **Onyx (AI Chat)** — inform the future optional learning-assistant experience, with clear limits and age-appropriate explanations.
- **Scrapeling** — use only for permitted research/collection workflows; it is not needed to style the static learning site.

## V3 implementation choices

- Brand direction: premium, calm educational product.
- Palette: Midnight Blue #111827, surface #1E293B (dark-mode family), Electric Blue #4F6EF7, Mint #22C7A9, soft neutral light mode #F6F8FC.
- One shared navigation pattern and footer across the site.
- Learning and Practice grouped into compact dropdowns to prevent a crowded navbar.
- Dedicated Coding Lab and Typing Practice routes.
- Separate light and dark theme tokens, persisted locally.
- Home page copy explains the product's purpose and the next steps in plain English.
- Existing account, progress, course, lesson and practice functionality is preserved where possible.

## Not represented as complete

The AI learning assistant, role-based instructor/admin tools, certificates, advanced analytics, assignment review and server-side coding execution are separate future product features. They must not be presented as live until implemented and tested.