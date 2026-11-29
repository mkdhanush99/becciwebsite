# 02 — Requirements traceability matrix

Source of truth: PRD v1.0 (28 Nov 2026). PRD §19 IDs are kept. Sub-IDs (e.g. `REG-01.3`) are added so every bullet in the PRD has one row. "Ref" columns note where the client's two reference images agree (✓), add (+) or conflict (⚠) — conflicts are resolved in doc 07.

**Round 2 update (29 Nov 2026):** every row marked D now has frames in Figma. Frame node IDs, journeys and responsive treatment per screen are in doc 13, acceptance evidence for privacy rules in doc 12 §4. Rows previously listing screens P, Q, S, T, U are now designed.

Design status: **D** = designed in Figma (P0) · **A** = architecture/placeholder only (P1) · **X** = deferred, not shown as working (P2) · **N** = explicitly not in MVP.

## Registration (PRD §3)

| ID | Requirement | PRD | Rel. | Screens | Acceptance check (PRD §21) | Ref | Status |
|---|---|---|---|---|---|---|---|
| REG-01.1 | Registration landing and explanation (what registration is, what it is not: not membership, not verification) | §3 flow 1 | P0 | A1 | Landing states the three statuses separately | ✓ wf step 1 | D |
| REG-01.2 | Name: first (req), middle (opt), last (req) | §3 table | P0 | A2 | Required fields validated | ⚠ wf uses single "Full Name" | D |
| REG-01.3 | Parent name per form policy; extra parent/spouse optional | §3 | P0 | A2 | — | ⚠ wf "Parents' Name *" required | D (policy flagged, doc 07 Q4) |
| REG-01.4 | DOB required; age computed, never public | §3 | P0 | A2 | DOB and age logic correct | ⚠ ref Passport shows DOB+age | D |
| REG-01.5 | Gender from configurable master | §3 | P0 | A2, U4 | — | ✓ | D |
| REG-01.6 | Email required; verification optional | §3 | P0 | A2 | — | ✓ | D |
| REG-01.7 | Mobile required, OTP | §3 | P0 | A2, A3 | OTP delivery, expiry, retry, rate limit | ✓ | D |
| REG-01.8 | State, district (dependent) | §3 | P0 | A2 | Dependent state/district validated | ✓ | D |
| REG-01.9 | Residential address (house, street, landmark, village/town/city, PIN), private by default | §3 | P0 | A2 | — | ⚠ ref Passport shows address | D |
| REG-01.10 | Caste/community: state-specific searchable list, "Others" entry, declaration separate from verification | §3 | P0 | A2 | Community selection validated | ⚠ ref Passport shows caste | D |
| REG-01.11 | Consent: terms, privacy notice, versioned + timestamped | §3 | P0 | A2 (review) | Consent recorded | — | D |
| REG-01.12 | Review and submit | §3 flow 3 | P0 | A2-R | — | + (UXPeak review step) | D |
| REG-01.13 | OTP sent; entry; resend limits; expiry | §3 flow 4–5 | P0 | A3 (+ states) | — | ✓ | D |
| REG-02.1 | Verification creates registration record + registration ID | §3 flow 6 | P0 | A4 | Registration ID generated | ✓ | D |
| REG-02.2 | Thank-you and redirect to dashboard | §3 flow 7 | P0 | A4 → T1 | Success + dashboard access | ✓ | D |
| REG-02.3 | Status "Registration completed — Membership pending" | §3 flow 8 | P0 | A4, T1 | Status updated | ⚠ ref shows "Membership valid till" | D |
| REG-02.4 | Duplicate-mobile detection and account recovery | §3 controls | P0 | A3-dup, A5 (sign in) | Duplicate handling works | — | D |
| REG-02.5 | OTP throttling, abuse protection; clear error/retry | §3 controls | P0 | A3 states | — | — | D |
| REG-02.6 | Save draft where appropriate | §3 controls | P0 | A2 (draft banner) | — | — | D |
| REG-02.7 | Registration and membership status distinct | §1, §3 | P0 | A4, T1, U3 | — | ⚠ | D |
| REG-03 | State/district and community master data | §19 | P0 | U4 | Admin master data works | — | D |

## Profession and onboarding (PRD §4)

| ID | Requirement | PRD | Rel. | Screens | Acceptance | Ref | Status |
|---|---|---|---|---|---|---|---|
| PROF-01.1 | Profession selection: Student, Homemaker, Self-employed/Professional, Salaried, Business owner/Entrepreneur, Artisan/Traditional, Other | §4 | P0 | B1 | Conditional forms load | ⚠ ref: Employee, Retired; no Artisan | D (union + Q6) |
| PROF-01.2 | Student: education, course, institution, qualification, specialisation, year/semester, completion year, skills, aspirations, entrepreneurship interest, idea | §4 | P0 | C1–C3 | — | ✓ | D |
| PROF-01.3 | Homemaker: activity status, current/planned activity, idea, readiness, needs | §4 | P0 | D1–D3 | — | ✓ | D |
| PROF-01.4 | Self-employed/Professional: category, specialisation, experience, services, skills, location, business name/registration status, aspirations | §4 | P0 | E1–E3 | — | ✓ | D |
| PROF-01.5 | Salaried: employer, industry, designation, type, experience, qualifications, location, aspirations; salary optional + private | §4 | P0 | F1–F2 | — | ✓ | D |
| PROF-01.6 | Business owner: routes to business builder | §4 | P0 | B1 → G1 | — | ✓ | D |
| PROF-01.7 | Artisan: occupation, skills, experience, products/services, methods, location, portfolio, opportunities | §4 | P0 | E1–E3 (artisan variant), L1 | — | ⚠ missing in ref | D |
| PROF-01.8 | Other: general profile, occupation, skills, aspirations | §4 | P0 | E1 (other variant) | — | ✓ | D |
| PROF-01.9 | Aspiration option sets per role (student, homemaker, professional/salaried) | §4 | P0 | B2, C2, D2, E3, F2 | — | ✓ | D |
| PROF-02.1 | Multiple roles + primary role | §4 | P0 | B1, T1 roles card | Multiple roles supported | — | D |
| PROF-02.2 | Show relevant sections by role and answers | §4 rules | P0 | B1→C/D/E/F/G | Conditional forms load | ✓ | D |
| PROF-02.3 | Role switching; never silently delete; archive/retain and confirm before deletion | §4 rules | P0 | B1-remove dialog | Role changes don't delete data | — | D |
| PROF-02.4 | Completion recalculated per active roles | §4, §11 | P0 | T2 | — | — | D |
| PROF-02.5 | Save and continue later | §4 | P0 | All onboarding (footer) | Save/continue works | — | D |

## Business builder (PRD §5)

| ID | Requirement | PRD | Rel. | Screens | Acceptance | Ref | Status |
|---|---|---|---|---|---|---|---|
| BUS-01.1 | Modular, independently saveable sections | §5 | P0 | G1–G6 shell | — | — | D |
| BUS-01.2 | Multiple enterprises; designate primary | §5 | P0 | G0 (business list), T1 switcher | Multiple businesses | — | D |
| BUS-01.3 | Name (req), brand/trade name, logo, cover | §5 | P0 | G2 | — | ✓ | D |
| BUS-01.4 | Hierarchical category, multi-category | §5 | P0 | G3 | — | ✓ | D |
| BUS-01.5 | Short + full description, established year | §5 | P0 | G6 | — | ✓ | D |
| BUS-01.6 | Constitution (11 types) | §5 | P0 | G4 | — | ✓ | D |
| BUS-01.7 | Website, business email/contact (visibility-controlled), contact person | §5 | P0 | G2 | — | ✓ | D |
| BUS-02.1 | Conditional identifiers: PAN, GSTIN, Udyam, CIN, LLPIN, FSSAI, IEC, EPFO, ESIC, DPIIT, trademark, GeM, licences | §5 | P0 | G5 | — | ⚠ ref collects all; shows TAN, PAN on Passport | D |
| BUS-02.2 | Collect only relevant identifiers (by constitution/category) | §5 | P0 | G5 | — | — | D |
| BUS-02.3 | Identifiers private by default, protected storage | §5, §7 | P0 | G5 lock rows | Sensitive data not exposed | — | D |
| BUS-02.4 | Self-declared ≠ verified | §5 | P0 | G5 status pill | — | ⚠ | D |
| BUS-02.5 | No promise of automatic financial/turnover retrieval | §5 | P0 | G5 helper copy | — | ⚠ ref shows turnover | D |
| CAT-01.1 | Product: name, category, description, images/video, SKU, price/range/starting/quote/hidden, availability, unit, MOQ, featured/seasonal, brochure | §5 | P0 | H2 | Products, optional pricing work | ✓ | D |
| CAT-01.2 | Service: name, category, description, duration, pricing type, availability, area, featured | §5 | P0 | H3 | — | ✓ | D |
| CAT-01.3 | Group and reorder | §5 | P0 | H4 | — | — | D |
| CAT-01.4 | Visibility + price visibility configurable | §5 | P0 | H2, H3, H4 | Visibility works | — | D |
| CAT-01.5 | Enquiry action on entries | §5 | P0 | S2 catalogue, Q1 prefilled | — | ✓ | D |
| CAT-01.6 | Documents / rate cards | §20 | P0 | I1 | — | ✓ wf step 4 | D |
| BUS-03 | Operating hours: weekdays, open/close, breaks, closed days, appointment-only, 24h, seasonal/holiday | §5 | P0 | J1 | — | ✓ | D |
| BUS-04.1 | Locations: registered, office, shop, factory, warehouse, branch, service | §5 | P0 | K1 | — | + multiple locations | D |
| BUS-04.2 | Service scope: local → international; optional map | §5 | P0 | K2 | — | — | D |
| BUS-04.3 | Residential address never auto-becomes business address | §5 | P0 | K1 (explicit copy, no prefill) | — | — | D |
| MEDIA-01.1 | Gallery and portfolio; albums (Products, Projects, Facilities, Events, Awards) | §5 | P0 | L1, L2 | Media works | ✓ | D |
| MEDIA-01.2 | Upload limits: photo 5MB, logo 5MB, cover 10MB, gallery 10MB, PDF 20MB; video = link | §16 | P0 | L1 upload states | — | — | D |
| MEDIA-01.3 | Upload progress, retry, replace; malware scan | §16 | P0 | Upload component states | — | — | D (scan = backend) |
| CRED-01 | Credentials: title, issuer, description, date, document/link, visibility; self-declared vs verified label | §5 | P0 | M1 | — | ✓ achievements | D |

## Digital presence, networking (PRD §6)

| ID | Requirement | PRD | Rel. | Screens | Acceptance | Ref | Status |
|---|---|---|---|---|---|---|---|
| DIG-01.1 | Links: Website, Instagram, Facebook, LinkedIn, X, YouTube, WhatsApp Business, Threads, Pinterest, Telegram, other | §6 | P0 | N1 | — | ✓ | D |
| DIG-01.2 | Link belongs to member or a business; custom label; visibility; validation | §6 | P0 | N1 | — | — | D |
| DIG-01.3 | No OAuth/social sync | §6 | N | — | — | — | N |
| NET-01.1 | What I offer (configurable list) | §6 | P0 | O1 | — | ✓ "I Offer" | D |
| NET-01.2 | What I seek | §6 | P0 | O2 | — | ✓ "I Seek" | D |
| NET-01.3 | Availability (accepting orders, projects, hiring …) | §6 | P0 | O3 | — | — | D |
| NET-01.4 | Geographic scope + visibility per preference | §6 | P0 | O4 | — | — | D |

## Privacy (PRD §7)

| ID | Requirement | PRD | Rel. | Screens | Acceptance | Ref | Status |
|---|---|---|---|---|---|---|---|
| PRIV-01.1 | Four modes: Public, BECCI Members, Private, Contact on Request | §7 | P0 | Visibility control component, P1–P3 | — | ⚠ ref has one "hide phone" checkbox | D |
| PRIV-01.2 | Defaults table (phone private, email private/CoR, residential private, business address private until enabled, DOB/age private, caste private, Aadhaar never, PAN private, GSTIN/Udyam private, CIN optional, social public when enabled) | §7 | P0 | P1 defaults, P2 | — | ⚠ | D |
| PRIV-01.3 | Field, section and entity level | §7 | P0 | P2 (field), P1 (section), P3 (entity) | — | — | D |
| PRIV-01.4 | Public profile assembled from explicit allowlist | §7, §13 | P0 | Doc 08 projection | Privacy preview matches permissions | — | A (backend) |
| PRIV-01.5 | Preview public and member views | §7 | P0 | P1 preview toggle, S1 | — | — | D |
| PRIV-01.6 | Changes affect live profile + new PDFs | §7 | P0 | P1 save banner | — | — | D |
| PRIV-01.7 | Downloaded PDFs can't be recalled — explained in UX | §7 | P0 | P1 note, S6 dialog | — | — | D |
| PRIV-01.8 | QR-linked profile never exposes sensitive numbers/docs/residential address | §7 | P0 | S2, S5 | QR not sensitive | ⚠ | D |

## Enquiries (PRD §8)

| ID | Requirement | PRD | Rel. | Screens | Acceptance | Ref | Status |
|---|---|---|---|---|---|---|---|
| ENQ-01.1 | Form: sender name, business (opt), email, mobile (opt), type, subject, message, referenced product/service, consent/anti-spam | §8 | P0 | Q1 (+ success, error) | Enquiry validates | — | D |
| ENQ-01.2 | Record, notify member | §8 | P0 | T3 notification | Notifies | — | D |
| ENQ-01.3 | Inbox and detail | §8 | P0 | Q2, Q3 | — | — | D |
| ENQ-01.4 | Respond through permitted channel | §8 | P0 | Q3 reply | Private contact hidden | — | D |
| ENQ-01.5 | Status: new, viewed, responded, closed (+ spam) | §8 | P0 | Q2 filters, Q3 | Status-managed | — | D |
| ENQ-01.6 | Spam/abuse, rate limits, moderation | §8 | P0 | Q3 report, U5 | — | — | D |

## Verification (PRD §9) — P1

| ID | Requirement | PRD | Rel. | Screens | Status |
|---|---|---|---|---|---|
| VER-01.1 | Mobile verification (OTP) | §9 | **P0** | A3; shown as "Mobile confirmed" only | D |
| VER-01.2 | Email verification if enabled | §9 | P0 opt. | T4 settings (optional) | D (Q10) |
| VER-01.3 | Identity, business, Udyam, GST, CIN/LLPIN, licence, credential verification | §9 | P1 | R0 placeholder ("Not available yet") | A |
| VER-01.4 | Statuses: Not started, Submitted, In progress, Verified, Failed, Rejected, Expired | §9 | P1 | Design system status tokens only | A |
| VER-01.5 | Granular badges only for what was verified; no blanket badge | §9 | P1 | Badge component spec (doc 05) | A |
| VER-01.6 | Admin verification queue + review | §9 | P1 | R4/R5 not designed (P1) | A |

## Passport (PRD §10)

| ID | Requirement | PRD | Rel. | Screens | Acceptance | Ref | Status |
|---|---|---|---|---|---|---|---|
| PASS-01.1 | Unique URL/slug | §10 | P0 | S1, S4 | URL works | ✓ | D |
| PASS-01.2 | Photo or logo, intro, profession/business identity | §10 | P0 | S2 | — | ✓ | D |
| PASS-01.3 | Skills, education, services, business info as relevant | §10 | P0 | S2 variants (student, business) | — | ✓ | D |
| PASS-01.4 | Catalogue highlights, links, credentials, networking (if enabled) | §10 | P0 | S2 | — | ✓ | D |
| PASS-01.5 | Granular verification badges | §10 | P1 | Slot reserved, empty in P0 | — | ⚠ ref shows 5 badges | A |
| PASS-01.6 | Enquiry action, QR | §10 | P0 | S2, S5 | — | ✓ | D |
| PASS-01.7 | Public vs member-only Passport | §10 | P0 | S2, S3 | — | — | D |
| PASS-01.8 | Empty sections omitted | §10 | P0 | S2 student variant | Empty omitted | — | D |
| PASS-02.1 | PDF on demand, snapshot, version/date metadata | §10 | P0 | S6 | PDF generated | ✓ | D |
| PASS-02.2 | Adaptive pagination (cover, professional, business, presence, credentials) | §10 | P0 | S6 page set | Adapts to profile | ⚠ ref fixed 4 pages | D |
| PASS-02.3 | Public PDF access separately enabled | §10 | P0 | S4 share settings | — | — | D |
| PASS-02.4 | QR resolves to profile/view via revocable token; never encodes data | §10 | P0 | S5 (regenerate) | QR not sensitive | — | D |
| PASS-02.5 | QR actions: profile, enquiry, PDF, add-to-contacts (privacy-bound) | §10 | P0 | S5 | — | — | D |

## Dashboard (PRD §11)

| ID | Requirement | PRD | Rel. | Screens | Status |
|---|---|---|---|---|---|
| DASH-01.1 | Sections: registration status, completion, profession/aspirations, profile, business switcher, catalogue, presence, networking, verification, Passport, QR, enquiries, privacy, notifications, profile editing, membership status (if integrated) | §11 | P0 | T1 | D |
| DASH-01.2 | Role-specific weighted completion; verification separate, never penalises | §11 | P0 | T2 | D |
| DASH-01.3 | Next actions (complete section, preview, download, share, enquiries, privacy, optional verification) | §11 | P0 | T1 | D |
| DASH-01.4 | Notifications and account activity | brief §4 | P0 | T3 | D |
| DASH-01.5 | Account settings (mobile change, email, language, sessions, delete/deactivate request) | brief §13 | P0 | T4 | D |

## Admin (PRD §12)

| ID | Requirement | PRD | Rel. | Screens | Acceptance | Status |
|---|---|---|---|---|---|---|
| ADMIN-01.1 | Dashboard metrics (registrations, completion distribution, profession/state/district, business/professional counts, enquiries if permitted, moderation queue, suspended, membership if integrated) | §12 | P0 | U1 | — | D |
| ADMIN-01.2 | Search by reg ID, name, state, district, profession, business, status, permitted contact | §12 | P0 | U2 | Member search works | D |
| ADMIN-01.3 | Member record, profile, business inspection | §12 | P0 | U3 | — | D |
| ADMIN-01.4 | Suspend/restore/deactivate; flag duplicates; admin notes | §12 | P0 | U3 actions + dialogs | Account status actions | D |
| ADMIN-01.5 | Logged corrections (old/new value, reason) | §12 | P0 | U3 edit dialog, U6 | Actions audited | D |
| ADMIN-01.6 | Moderation: approve, reject, flag, remove, hide, request correction, escalate; "moderation ≠ endorsement" | §12 | P0 | U5 | Moderation works | D |
| ADMIN-01.7 | Master data: states, districts, communities, professions, industries, categories, qualifications, constitutions, registrations, skills, services, networking, credentials, languages, genders, employment types, visibility defaults, completion rules; versioned, audited, searchable, enable/disable, import/export | §12 | P0 | U4 | Master data works | D |
| ADMIN-01.8 | Audit log | §12, §16 | P0 | U6 | Admin actions audited | D |
| ADMIN-01.9 | Role-based, purpose-limited, MFA; sensitive data restricted | §12, §16 | P0 | U0 sign-in + MFA, U3 masked fields + reveal-with-reason | Sensitive access restricted | D |

## Non-functional and cross-cutting

| ID | Requirement | PRD | Design response |
|---|---|---|---|
| NFR-UX | Mobile-first, minimise typing, progress/back/save, searchable dropdowns, required/optional labels | §17 | Doc 05 form rules; 390 mobile screens for every journey |
| NFR-A11Y | WCAG 2.2 AA, keyboard, focus, screen reader, text scaling | §17 | Focus ring token, contrast checked palette, 44px targets, error summary pattern |
| NFR-LANG | Language-ready, English + Telugu initially (BECCI decision), Hindi later | §17 | Labels never baked into images; 30% text expansion allowance; Telugu sample frame (Q12) |
| NFR-SEC | HTTPS, OTP throttling, RBAC, admin MFA, encryption, upload scanning, audit | §16 | Doc 08 |
| SEARCH-01 | Directory and discovery | §18 | P1 — IA slot only |
| INT-01 | Biz Connect integration | §19 | P1/P2 — not shown |
| ANALYTICS-01 | Profile/enquiry/QR analytics | §19 | P2 — not shown |
| — | Marketplace, quotations, bookings, reviews, CRM, finance data, AI | §2 | N — not designed |
