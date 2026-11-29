# 03 — P0 screen inventory

PRD §20 IDs are kept. IDs marked **(new)** fill gaps the PRD's flow needs (sign-in, recovery, business list, settings, admin sign-in). Each screen is designed mobile-first (390) and at desktop (1440); responsive rules for 360/430/768/1024/1920 are on Figma page 14.

State keys: **Df** default · **Ld** loading · **Em** empty · **Ve** validation error · **Se** server/network error · **Ok** success · **Di** disabled · **Pr** permission-restricted · **Us** unsaved changes · **Cd** confirm destructive · **Up** upload progress/failure · **Fo** keyboard focus.

Figma status is filled in by doc 09 (what is drawn in this review round).

## A. Registration and access — Figma page 05

| ID | Screen | Purpose | States | Notes |
|---|---|---|---|---|
| A0 (new) | Sign in | Returning member: mobile → OTP | Df, Ve, Se, Fo, rate-limited | Same OTP component as A3 |
| A1 | Registration landing | What the Passport is; three distinct statuses (registered, member, verified); time to complete; what you need | Df | Links from website "Join" / "Member Login" |
| A2 | Basic registration (3 short steps on mobile: You · Contact · Where you live) | Collect PRD §3 fields with progressive disclosure | Df, Ve (error summary), Se, Us (draft saved), Fo | Caste/community searchable, "Others" free text, declared-only note |
| A2-R | Review and consent | Edit-in-place review; terms + privacy consent with version | Df, Ve (consent missing) | |
| A3 | OTP verification | 6-digit, auto-advance, paste, resend timer, attempts left | Df, Ve (wrong code), expired, resend-limited, Se, Ok | |
| A3-D | Duplicate mobile | Mobile already registered → sign in or recover | Df | No disclosure of whose account |
| A4 | Registration success | Registration ID, "Registration completed — Membership pending", next step: choose profession | Ok | Not a "verified" message |
| A5 (new) | Account recovery | Lost access to mobile → assisted recovery request | Df, Ok | Admin-assisted, audited |

## B. Profession and aspirations — page 05

| ID | Screen | States |
|---|---|---|
| B1 | Profession selection: multi-select cards, choose primary | Df, Ve (none chosen), role-remove confirm (Cd, data retained) |
| B2 | Aspirations: grouped chips filtered by roles chosen | Df, Em (skip allowed) |

## C–F. Conditional onboarding — page 06

| ID | Screen | Role |
|---|---|---|
| C1 | Education (institution, course, qualification, specialisation, year, completion) | Student |
| C2 | Student aspirations (scholarships … mentors) | Student |
| C3 | Entrepreneurial interest + optional business idea | Student |
| D1 | Home-based activity status (current / planned / not yet) | Homemaker |
| D2 | Business interests and readiness | Homemaker |
| D3 | Support requirements (schemes, SHG, MUDRA, training …) | Homemaker |
| E1 | Professional identity (category, specialisation, experience, location, business name/registration status) — also Artisan and Other variants | Self-employed / Artisan / Other |
| E2 | Services and skills (Artisan: products, methods) | Self-employed / Artisan |
| E3 | Professional aspirations | Self-employed / Artisan / Other |
| F1 | Employment details (employer, industry, designation, type, experience, qualifications; salary optional + private) | Salaried |
| F2 | Career aspirations | Salaried |

All C–F screens share the onboarding shell: phase rail, "Step n of N" for this role, Back, Save and finish later, Continue. States: Df, Ve, Se, Us, Ok (section saved toast).

## G. Business profile builder — page 07

| ID | Screen | States |
|---|---|---|
| G0 (new) | My businesses: list, add, set primary, archive | Df, Em (no business yet), Cd (archive) |
| G1 | Create business: name + what kind (start) | Df, Ve |
| G2 | Identity: name, trade name, logo, cover, website, business email/phone (visibility), contact person | Df, Up, Ve |
| G3 | Category: hierarchical search, multi-select | Df, Em (no match → suggest) |
| G4 | Constitution (11 options) | Df |
| G5 | Registrations and identifiers: only relevant ones, private-by-default lock, self-declared label | Df, Ve (format), masked |
| G6 | Description (short 160, full), established year | Df, Ve (length) |

## H–I. Catalogue and documents — page 08

| ID | Screen | States |
|---|---|---|
| H1 | Catalogue overview (products / services tabs, groups) | Df, Em, Ld |
| H2 | Product form (drawer on desktop, full screen on mobile) | Df, Ve, Up, Us |
| H3 | Service form | Df, Ve, Us |
| H4 | Catalogue management: groups, reorder (drag + keyboard move), bulk visibility | Df, Cd (delete) |
| I1 | Documents and rate cards (PDF ≤ 20 MB, or link) | Df, Em, Up (progress, failed, scanning) |

## J–M. Hours, locations, gallery, credentials — page 08

| ID | Screen | States |
|---|---|---|
| J1 | Operating hours (weekly grid, breaks, closed, appointment only, 24h, holiday) | Df, Ve (close before open) |
| K1 | Locations (typed list; residential never prefilled) | Df, Em |
| K2 | Service area (local → international) + optional map pin | Df |
| L1 | Gallery: albums, upload, captions, visibility | Df, Em, Up |
| L2 | Portfolio item / album detail | Df |
| M1 | Credentials and achievements (self-declared label) | Df, Em, Up |

## N–O. Digital presence and networking — page 09

| ID | Screen | States |
|---|---|---|
| N1 | Digital links (platform, handle/URL, belongs to me or business, label, visibility) | Df, Ve (invalid URL), Em |
| O1 | What I offer | Df |
| O2 | What I seek | Df |
| O3 | Availability | Df |
| O4 | Scope and visibility of preferences | Df |

## P–Q. Privacy and enquiries — page 10

| ID | Screen | States |
|---|---|---|
| P1 | Privacy overview: section-level matrix, defaults, preview switch (Public / Members), PDF recall note | Df, Us, Ok |
| P2 | Field privacy (per field, four modes, locked fields explained) | Df, Fo |
| P3 | Profile visibility (whole profile: public / members only / hidden; per business) | Df, Cd (hide profile) |
| Q1 | Enquiry form (from public Passport or a catalogue item) | Df, Ve, Se, rate-limited, Ok |
| Q2 | Enquiry inbox (filters: new, viewed, responded, closed, spam) | Df, Em, Ld |
| Q3 | Enquiry detail (reply via BECCI relay, share contact by choice, change status, report spam) | Df, Ok |

## R. Verification — P1 (placeholder only in P0)

| ID | Screen | P0 treatment |
|---|---|---|
| R0 | Verification overview | "Not available yet" panel explaining what will be offered and that it is optional. No forms, no fake badges. |
| R1–R5 | Submission, status, admin queue, review | Not designed in P0 (P1). |

## S. Digital Passport, QR, PDF — page 11

| ID | Screen | States |
|---|---|---|
| S0 (new) | Passport overview (hub): live preview, mode, link, QR, PDF, last generated | Df, Em (profile too thin → what to add) |
| S1 | Passport configuration / live preview (sections on/off, order, mode switch) | Df, Us |
| S2 | Public Passport (web, privacy-filtered) — Business owner variant and Student variant | Df, Pr (profile hidden / members only) |
| S3 | Member-only Passport (signed-in BECCI member) | Df, Pr |
| S4 | Share controls (link, copy, WhatsApp, email, public PDF on/off, regenerate link) | Df, Ok (copied), Cd (regenerate) |
| S5 | QR (download PNG/SVG, actions, revoke/regenerate) | Df, Cd |
| S6 | PDF preview and download (adaptive pages, generation date, snapshot warning) | Df, Ld (generating), Se, Ok |

## T. Member dashboard — page 12

| ID | Screen | States |
|---|---|---|
| T1 | Dashboard (status, completion, next actions, roles, business switcher, Passport card, enquiries, notifications) | Df, Em (new member), Ld |
| T2 | Profile completion breakdown (by applicable section; verification shown separately) | Df |
| T3 | Notifications and account activity | Df, Em |
| T4 (new) | Account settings (mobile change via OTP, email, language, sessions, deactivate request) | Df, Cd |

## U. Administration — page 13

| ID | Screen | States |
|---|---|---|
| U0 (new) | Admin sign-in + MFA | Df, Ve, locked |
| U1 | Admin dashboard (operational counts, queues) | Df, Ld |
| U2 | Member search and filters | Df, Em, Ld |
| U3 | Member record (overview, profile, businesses, enquiries if permitted, notes, audit tab; masked sensitive fields with reveal-with-reason) | Df, Pr, Cd (suspend/deactivate) |
| U4 | Master data (lists, versions, enable/disable, import/export) | Df, Ve, Cd |
| U5 | Content moderation queue | Df, Em |
| U6 | Audit log | Df, Em |
| U7 (new) | Admin users and roles | Df, Pr |

**Count (corrected in round 2):** 70 P0 screen IDs (excluding P1 R1–R5). Round 1 stated 74 in error. Figma frame mapping: doc 13. With the 12 state keys and 2 core breakpoints, the full specification is a state matrix, not 74 × 24 separate drawings: shared states are designed once on the component and shown in context on page 15.
