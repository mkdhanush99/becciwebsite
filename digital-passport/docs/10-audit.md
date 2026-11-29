# 10 — Critical audit of the existing work (round 1 → round 2)

Audited 29 Nov 2026. Here is what was inspected and how:

| Source | Method |
|---|---|
| PRD v1.0 (18 pages) | Read in full, pages 1–18 |
| Client workflow image and four-page Passport image | Inspected directly |
| WIP review PDF (63 pages) | Rendered to a contact sheet; claims checked against Figma |
| Figma file | Read via the Plugin API. Every page, top-level frame, variable collection, style and prototype reaction was counted. |
| Repository | `digital-passport/` and the website brand files (`DESIGN.md`, `global.css`, `public/brand`). The website itself was not modified. |
| Mobbin | `list_collections` and `get_collection_contents`; saved CRED items are not accessible (see doc 06). CRED iOS catalogue searched. |

## 1. Inventory reconciliation

**Correction:** doc 03 said "74 P0 screens". The actual ID count in doc 03 is **70**:

| Group | IDs |
|---|---|
| A | 8 |
| B | 2 |
| C–F | 11 |
| G | 7 |
| H | 4 |
| I | 1 |
| J | 1 |
| K | 2 |
| L | 2 |
| M | 1 |
| N | 1 |
| O | 4 |
| P | 3 |
| Q | 3 |
| R0 | 1 |
| S | 7 |
| T | 4 |
| U | 8 |

| | Count |
|---|---|
| Screen IDs designed in round 1 | **40 / 70** (57%) |
| Frames in Figma | 47 (36 desktop + mobile pairs across 5 pages) |
| Missing IDs | A5 · D2 · H3 · L2 · P1–P3 · Q1–Q3 · R0 · S0–S6 · T1–T4 · U0–U7 (**30**) |
| Prototype connections | **0**. No frame had a reaction. The WIP review was a gallery, not a prototype. |
| Empty Figma pages | 00, 01, 02, 03, 10, 11, 12, 13, 14, 15, 16 |
| Design system | Variables: 30 primitive, 31 semantic, 13 spacing/radius. 18 text styles, 2 effect styles, 57 icons, 16 components and sets. |

The WIP PDF accurately said what was not built. It overstated nothing, except the screen total, corrected above.

## 2. Critical blockers (round 1)

| # | Issue | Fix in round 2 |
|---|---|---|
| B1 | The core product (Passport S0–S6) did not exist | Design the full S group, with Student/Professional and Business variants |
| B2 | Privacy (P) and enquiries (Q) did not exist; the four visibility modes were shown only as a pill | Build P1–P3 with all four modes, the open menu and a preview, plus Q1–Q3 |
| B3 | No dashboard (T) or admin (U) | Build T1–T4 and U0–U7 |
| B4 | No prototype | Wire the 16 journeys |
| B5 | Missing system parts: dialog, sheet, table, empty state, skeleton, toast, tabs, statement band, Passport components | Add them to page 04 |

## 3. Major UX issues

| # | Screen | Issue | Fix |
|---|---|---|---|
| U1 | A2 mobile, step 3 | The community results list runs under the sticky button. This breaks the rule that sticky footers never cover content. | Use a full-screen searchable picker on mobile; the button sits below the list |
| U2 | G1–M1 mobile | No bottom tab bar or app context, so mobile navigation was inconsistent with the desktop sidebar | Mobile app screens get the tab bar; editors open as full-screen tasks with Back and Save |
| U3 | B1 | No way to remove a role or switch the primary role, and no dialog explaining that data is kept | Add a role-removal dialog: "kept aside, ask before delete" |
| U4 | Onboarding | No route back to an unfinished draft | Add a "Resume where you left off" card on T1 |
| U5 | H1 | The "Out of stock" pill used the **Error** tone, mixing availability with an error state | Use the Neutral tone; red is reserved for errors |
| U6 | J1 | The validation example contradicted the row shown (Saturday times) | Make the copy match the row |
| U7 | All | No loading, skeleton, server-error or empty states outside OTP and upload | State board on page 15, plus in-context examples (T1 empty, Q2 empty, U2 loading) |
| U8 | Business owner role | B1 → G1 hand-off not shown; the multi-role order was only explained | Prototype route B1 → G1, plus D2 and the role-order rail |
| U9 | Visibility control | Only the closed pill existed; nothing showed what each mode means at the moment of choice | Add the open-menu component (mode + one-line explanation + "Never shown" lock) |

## 4. Visual audit

| Keep | Refine | Rebuild |
|---|---|---|
| Light editorial task screens, Onest/Source Serif pairing, field component, header rail, catalogue table, business home checklist, G5 registrations table | Gold overline on every task screen (moves gold out of the restrained signature role → switched to sapphire text; gold kept for Passport/PDF only, pending Q2) · crude mobile status-bar glyphs · sidebar gap under switcher · A4 success lacked an identity moment | A2 mobile community picker (U1) |

- **Contrast:** every text token was checked in doc 05, and all pass AA. Gold is never used as text.
- **Density:** desktop forms sit in one white card per step. That's acceptable. Admin needs a denser 40px row variant.
- **Icon use:** consistent at 1.75 stroke. The only decorative icons are role-card glyphs, which work as recognition aids.

## 5. Brand audit

- The logo comes from logo kit R2 (`public/brand/becci-logo.svg`) and is unaltered; the facing Cs are as supplied. **Conflict:** website `DESIGN.md` v3 says "logo, emblem and mascot are excluded until BECCI supplies final artwork", while v2 says the official kit is installed. Recorded as Q21.
- No infinity emblem asset exists in the repo: `InfinityMark.astro` renders nothing in v3. None was invented.
- Fonts and gold remain proposals (Q2, Q3).

## 6. Requirements in the docs but not in Figma (round 1)

PROF-02.3 role-change dialog · REG-02.4 recovery (A5) · CAT-01.2 service form (H3) · MEDIA-01 album detail (L2) · every PRIV, ENQ, PASS, DASH and ADMIN requirement.

## 7. Screens without a PRD trace

"Business home checklist" is kept and traced to BUS-01.1 (modular, independently saveable sections). No other screen lacks a trace.

## 8. Round 2 plan (executed)

1. Add the missing system components.
2. Fix U1–U9 and the visual refinements.
3. Build the 30 missing IDs (S group first).
4. Responsive board (360–1920).
5. State board.
6. Wire the 16 journeys.
7. Overview, research, journey, IA and client-review boards.
8. Independent QA (doc 12) and traceability update.
