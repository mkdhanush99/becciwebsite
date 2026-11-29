# 01 — Capability audit

Recorded 29 Nov 2026. Only tools that were actually called are marked "Used".

| Capability | Status | How it was used |
|---|---|---|
| **Figma MCP** (official) | Connected, used | Account: one team plan (student tier, Full seat). Created file *BECCI Digital Passport — P0 Product Design (Client Review)*. Built pages, variables, text styles, components and screens with `use_figma`; validated with screenshots. Skills read: `figma-use`, `figma-generate-design`, `figma-generate-library`. |
| Existing BECCI Figma design files | **Not found / not supplied** | The Figma MCP cannot list a team's files and no BECCI Figma URL was supplied. The approved brand was therefore taken from this repository (`DESIGN.md`, `global.css`, `public/brand/*.svg`). **Action for BECCI:** share the approved brand Figma file link if one exists, so tokens can be reconciled against it. |
| Figma fonts | Checked | **New Black** (the font named in `DESIGN.md` v2) is **not installed** in the Figma workspace. **Onest** (the font the live website now uses in `global.css`) is available and is used for UI. **Source Serif 4** is used for editorial and Passport display type (proposal, needs approval). Noto Sans Telugu is available for the Telugu-ready check. |
| **Mobbin MCP** | Connected, used | `search_screens` and `search_flows` (web): privacy/visibility settings, multi-step business onboarding, admin member tables, enquiry inboxes, public profile sharing. Findings in doc 06. No screens were copied. |
| **UXPeak MCP** | Connected, used | `get_design_guidance` for conditional multi-step registration; `get_module` *Multi-Step Forms That Flow* read in full. |
| GitHub MCP | Available | Not needed at this stage (no PR requested). |
| Claude Docs connector | Available | Not used; the documents live in the repo so they version with the design. |
| Artifact publishing | Available | Not used at this stage. |
| Browser (Playwright/Chromium) | Pre-installed | Not needed; Figma screenshots were used for visual checks. |
| Image generation | Figma `generate_image` available | **Not used.** No AI-generated people or corporate imagery; photo slots are labelled placeholders (brief: avoid generic AI visuals, use art-directed photography). |
| Icons | Lucide (already a website dependency, `lucide-react`) | Icon SVG paths drawn as editable vectors in Figma, 1.5px stroke, 20/24px grid. |
| Skills installed in session | Available | `frontend-design`, `ui-ux-pro-max`, `emil-kowalski-skills` (motion, apple-design, mobile-native), `dataviz`, `artifact-design`. Applied as guidance only; no code written. |
| Hostinger MCP | **Failed to connect** (proxy refused) | Not needed; no deployment at this stage. |
| Atlassian, Notion, Slack, HubSpot, Intercom, Guru | **Failed to connect** (proxy refused) | Not needed. |
| Impeccable, Taste, Lemo, Opuscar | Not present in this session | Not used. (`DESIGN.md` records that some were used on the website in an earlier session.) |

## Repository inspection

- Repo: `becciwebsite`, Astro 5 + React 19 + Tailwind 4 static site, plus one PHP endpoint (`server/becci-ai/chat.php`). Branch for this work: `claude/wizardly-cori-75j7j3`.
- The website explicitly excludes member portal, OTP, KYC, directory, admin backend (`BECCI-BRIEF.md` §1). The Passport is therefore a new product, not an extension of the site's code.
- **Isolation chosen:** a top-level `digital-passport/` folder for design-stage documents only. No file under `src/`, `public/`, `server/`, `scripts/`, `tests/` or any config was touched. The Astro build ignores this folder.
- **Recommended for build stage (needs approval):** a separate repository or a separate deployable app (e.g. `passport.becci.in`), with the website's "Member Login" and "Join" buttons linking to it. See doc 08.
