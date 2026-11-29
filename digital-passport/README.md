# BECCI Digital Passport — design-stage workspace

**Status:** Design round 2 complete — 70/70 P0 screens on desktop and mobile, 30 connected prototype flows (16 desktop, 14 mobile). Awaiting client approval. No backend, no frontend build and no deployment have started.

This folder holds the Digital Passport product documents only. It is separate from the approved public website: nothing here is imported by `src/`, `public/`, `server/` or the Astro build, and no website file was changed.

## Figma

BECCI Digital Passport — P0 Product Design (Client Review)
https://www.figma.com/design/y1VDrC77dlWtHoWtphn4qO

## Documents

| # | Document | Purpose |
|---|---|---|
| 01 | [Capability audit](docs/01-capability-audit.md) | Which tools, integrations and sources were actually used |
| 02 | [Requirements traceability matrix](docs/02-traceability-matrix.md) | Every PRD requirement mapped to screens, release, acceptance check and source |
| 03 | [Screen inventory](docs/03-screen-inventory.md) | Every P0 screen (PRD IDs A1–U6, plus additions), states and breakpoints |
| 04 | [User journeys and information architecture](docs/04-journeys-and-ia.md) | Registration, member, business, Passport, enquiry and admin journeys; sitemap; navigation |
| 05 | [Design system](docs/05-design-system.md) | Tokens, type, components, privacy and badge language, accessibility rules |
| 06 | [UX research findings](docs/06-research.md) | Mobbin and UXPeak patterns: what to adapt, what not to copy |
| 07 | [Conflicts and open client decisions](docs/07-open-decisions.md) | Contradictions between sources, proposed resolutions, questions for BECCI |
| 08 | [Technical architecture proposal](docs/08-architecture-proposal.md) | Discovery only. Not approved, not implemented |
| 09 | [Client review package](docs/09-client-review-package.md) | What BECCI is asked to approve, and the sign-off record |
| 10 | [Critical audit](docs/10-audit.md) | Round 1 audit, blockers and fixes |
| 11 | [Decision register](docs/11-decision-register.md) | Source-of-truth conflicts with status (Confirmed / Proposed / Awaiting BECCI) |
| 12 | [QA report](docs/12-qa-report.md) | Automated checks, persona critique, privacy, accessibility, responsive, prototype |
| 13 | [Coverage matrix](docs/13-coverage-matrix.md) | Every P0 screen ID → Figma frame → journey |

## Source order (from the master brief)

1. Original PRD v1.0 (28 Nov 2026), the functional source of truth.
2. Client four-page Passport reference image (subject reference only, not a design reference).
3. Client registration workflow reference image (subject reference only).
4. Existing approved BECCI brand (this repository: `DESIGN.md`, `src/styles/global.css`, `public/brand/`).
5. Figma workspace. 6. Mobbin. 7. Skills and MCP integrations.

## Gate

Backend and frontend implementation starts only after BECCI gives written approval of the Figma prototype and the P0 scope (see doc 09).
