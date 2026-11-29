# 08 — Technical architecture proposal (discovery only)

**Not approved. Not implemented.** This document supports estimation. Build starts only after BECCI signs off the design and scope.

## Findings from the repository

- The public website is a static Astro 5 + React 19 + Tailwind 4 site, plus one PHP endpoint (BECCI AI). It has no database, no authentication and no server runtime suitable for the Passport.
- **Recommendation:** a separate application and repository (or a separate deployable folder outside the website build), served at `passport.becci.in` (Q13). The website only links to it from "Join" and "Member Login".

## Shape: modular monolith

A modular monolith fits the MVP: one deployable unit, a clear internal module structure, one database, and the option to split modules out later. Microservices would add operational cost the MVP doesn't need.

| Layer | Proposal | Why |
|---|---|---|
| Frontend | React + TypeScript with SSR (e.g. Next.js), installable PWA | The public Passport needs server rendering for shared links and no-JS clients. The team already uses React. |
| API | TypeScript on Node (NestJS or Fastify with module boundaries), REST, `/api/v1` | Matches the PRD §14 endpoint list. One language end to end. |
| Database | PostgreSQL | Relational model with many joins (members–roles–businesses–catalogue). Row-level checks for privacy. |
| Files | S3-compatible object storage, private bucket, signed URLs, malware scan on upload | PRD §16 |
| PDF | Server-side HTML → PDF with headless Chromium, templates using the same tokens; snapshot stored with version + hash | Adaptive pagination, print CSS, deterministic output |
| QR | Server-generated SVG/PNG encoding `/q/{token}`; token revocable, maps to slug | QR never holds personal data |
| Notifications | Provider abstraction (SMS for OTP via a DLT-registered Indian provider, Q9; email; in-app) | Swappable providers |
| Admin | Same API with a separate route namespace and RBAC, MFA (TOTP), separate host | PRD §12, §16 |

## Modules

| Module | Covers |
|---|---|
| identity | registration, OTP, sessions, recovery, consent |
| profile | roles, role sections, skills, education, employment |
| business | businesses, registrations (encrypted), hours, locations |
| catalogue | products, services, groups, media |
| media | uploads, scanning, albums |
| privacy | visibility settings, projection |
| passport | slug, QR tokens, configuration, PDF snapshots |
| enquiry | relay, inbox, status, rate limits |
| notification | — |
| admin | members, moderation, master data, audit |
| audit | — |

## Data model

Follows PRD §13 (`members`, `member_profiles`, `member_roles`, …, `audit_logs`), plus:

- `visibility_settings(entity_type, entity_id, field_key, mode)` with modes `public | members | contact_on_request | private`. "Never shown" is enforced in code, not stored.
- `passport_snapshots(id, member_id, version, view_mode, field_manifest_json, file_key, sha256, created_at)`
- `qr_tokens(token, member_id, revoked_at)`
- `master_lists(list_key, version, status)` and `master_values(...)`

## Privacy projection (the critical rule)

The public Passport API never serialises member rows. A `PassportProjection` builds a response from an **explicit allow-list per field**:

1. Look up the field's visibility mode.
2. Compare it with the viewer type (public, member, owner).
3. Drop any field on the never-list: Aadhaar, DOB, age, parent name, residential address, community, PAN, TAN, salary.
4. Omit empty sections.

The same projection feeds the web Passport, the PDF and search (P1). Contract tests assert that no never-list key can appear in any projection.

## Authentication

- **Members:** mobile + OTP. OTPs are hashed with a 10-minute expiry, 3 attempts, resend limits and per-IP throttling. Refresh-token rotation; httpOnly cookies.
- **Admins:** email + password + TOTP MFA, short sessions, and re-authentication for sensitive reveals.

## Security

- **Threats and controls:**
  - OTP abuse: rate limits and DLT templates.
  - Enumeration: duplicate-mobile messages never reveal the owner.
  - IDOR: owner checks in every module.
  - Upload malware: file scanning.
  - Data scraping: rate-limited public endpoints; slug guessing returns "not available".
  - Admin misuse: purpose-bound reveals and an immutable audit log.
- **Encryption:** sensitive identifiers are encrypted at column level.
- **Backups:** daily, with point-in-time recovery and quarterly restore tests.

## Deployment (later)

Separate environments (dev, staging, prod), infrastructure as code, BECCI-owned accounts (PRD §23). Hosting needs a Node runtime and PostgreSQL. The current static shared hosting is not sufficient.
