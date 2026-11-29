# 12 — Final QA report (round 2)

29 Nov 2026. **Internal QA only. This is not client approval.**

## 1. Completed

- **Screens:** 70 of 70 P0 screen IDs designed (doc 13). That is 93 screen frames, plus 4 A4 PDF pages and 11 responsive variants.
- **Design system:** 74 → 76 variables, 18 text styles, 2 effect styles, 30 component sets/components and 57 icons.
- **Prototype:** 74 frames, 164 click and timed links, 30 back actions, 16 named flows.
- **Boards:**
  - 00 Overview
  - 01 Research & audit
  - 02 Journeys
  - 03 IA
  - 14 Responsive
  - 15 States
  - 16 Client review

## 2. Automated checks (Plugin API sweep of pages 05–13)

| Check | Result |
|---|---|
| Fonts in use | Onest (Regular, Medium, SemiBold) and Source Serif 4 (SemiBold, Italic) only |
| Text clipped beyond frame edge | 9 found → fixed in the source frames (G3, M1, U4 table) |
| Unreplaced placeholder text | None. The 5 hits were legitimate column headings |
| Sensitive terms on public frames (S2, S3, S5, PDF) | None, apart from "never / hidden / private" explanations |
| Prototype targets | 164 / 164 resolved, 0 missing |
| Contrast | 2 failures found and fixed at token level (tertiary text, input border). See doc 05 |

## 3. Persona walkthroughs (independent second critique)

| Persona | Path | Finding | Severity | Status |
|---|---|---|---|---|
| First-time registrant | A1 → A4 | Clear separation of registered / member / verified. Parent-name policy still provisional. | Decision | Q4 |
| Student | B1 → C1–C3 → S2 student | Passport omits empty sections correctly. Aspirations are private by default and only "Open to" (networking) is shown. | OK | — |
| Homemaker | D1 → D3 | Conditional reveal keeps D1 short. D2 exists only on mobile. | Minor | Desktop D2 follows the C1/D1 template |
| Professional / Artisan | E1 → E3 | Artisan wording variant shown. "Other" variant described but not drawn. | Minor | Uses the E1 template with general fields |
| Business owner | G0 → H2 → S2 | Self-declared labels are consistent. Turnover is not collected. | OK | Q7 |
| Returning member | A0 → T1 | The resume card brings the member back to the unfinished role step. | OK | — |
| Visitor | QR → S2 | Phone and email never shown. Enquiry is the only contact route. Restricted states exist. | OK | — |
| Enquirer | Q1 → sent | Rate-limit and offline states exist. The confirmation lists what happens next without promising a reply. | OK | — |
| Administrator | U0 → U3 → U6 | Masked fields and reveal-with-reason are in place. **The "Community" reveal should be limited to Super admin only, with a reason** (recorded in the U7 matrix as "Reveal sensitive field"). | Major | Proposed in U7; confirm with Q15 |
| Administrator | Enquiry oversight | The nav item exists but has no dedicated screen. Oversight is metadata-only within U3 and the U7 matrix. | Minor | Design in the next round if BECCI wants it in P0 |

## 4. Privacy validation (non-negotiables)

| Rule | Evidence |
|---|---|
| Registration ≠ membership ≠ verification | A1, A4, T1 hero, S2 cover ("Registered with BECCI"), PDF p1 status, R0 |
| OTP ≠ identity | A3 copy, R0 note |
| No Aadhaar | None anywhere. U3 note says it is not collected |
| Never on Passport (DOB, age, parent, residential address, community, PAN, TAN) | P1 locked rows, P2 locked explanation, S3 "still private", PDF p3 contact note |
| Identifiers self-declared vs verified | G5, S2, PDF p2, M1 |
| QR without personal data | S5 copy, QR component description |
| Allow-list projection | Doc 08 §Privacy projection; S1 "hidden automatically" rows |
| PDF snapshot cannot be recalled | S1, S4, S6, P1, P3, PDF p3 footer |
| Empty sections omitted | S2 student note, S1 |
| Membership vs verification not conflated | T1 hero shows three separate fields |
| No invented financial data | Turnover not collected. Admin KPIs show "—" rather than fake numbers |
| Moderation ≠ endorsement | S2 footer, U5 header, U3 note |

## 5. Responsive review

The rules are defined on page 14 and drawn at 360, 430, 768, 1024 and 1920 for the Passport, plus registration (768/360), dashboard (768) and admin (1024).

**Not drawn:** mobile frames for some desktop-first screens (P1, P2, S0, S1, S6, T2, G2, G5, H1, H2, J1, L1, O1–O2, B2, A2-R) and desktop frames for some mobile-first screens. Their behaviour follows the page 14 rules (tables become cards, drawers become full-screen tasks, dialogs become sheets). This is the main remaining production-design task before handover.

## 6. Accessibility review

| Area | Status |
|---|---|
| Contrast | AA after fixes |
| Focus ring | Variant on buttons and inputs |
| Keyboard | Spec written for the visibility menu, dialogs (focus trap, Esc) and reorder (Move up/down menu) |
| Touch targets | 44px or more |
| Labels | Persistent, with required/optional text |
| Errors | Summary + inline message, never colour alone |
| Status | Dot + text |
| Reduced motion | Respected |

**Not yet done:** a screen-reader pass on the coded build, and a text-scaling test at 200% (rule written; verify in build).

## 7. Prototype test results

- All 164 reactions resolve (programmatic check).
- Each flow starts at its named frame and reaches its end screen without a dead end. Back arrows and "Back" buttons use the Back action.
- Simulated actions (send enquiry, send reply, publish master data, PDF generation) are labelled in the screen copy as simulated or sample.
- **Not done:** clicking through in Figma's Present mode. That needs the Figma desktop or web app; please run it once while reviewing.

## 8. Known limitations and open issues

1. Saved Mobbin CRED collection not accessible from this connection. The CRED iOS catalogue was used instead (Q22).
2. Prototype frames on page 15 are copies. Edits made to source screens after cloning (G3 link wrap, U4 column widths) are not reflected in the copies. Re-clone before the client presentation if those screens change again.
3. The QR is an illustrative pattern, not a scannable code.
4. Telugu layout sample not drawn (Q12).
5. Completion weights (T2) are a proposal.
6. Logo use depends on Q21.
7. Gold and fonts depend on Q2 and Q3.

## 9. Sign-off requirements

1. BECCI reviews the prototype flows 1–16.
2. BECCI answers Q1–Q22. Any changes are applied and re-presented.
3. Written approval names the Figma version.
4. The version is frozen.
5. Only then do implementation tickets, API/database contracts and the build start.
