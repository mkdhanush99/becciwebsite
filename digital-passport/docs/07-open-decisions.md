# 07 — Conflicts between sources and open client decisions

Rule applied: the PRD governs. Where a reference image or the brief differs, the conflict is recorded, a resolution is proposed, and the design follows the proposal **until BECCI decides**. Nothing below is treated as a silent scope change.

## A. Conflicts found

| # | Topic | PRD says | Reference / other source says | Proposed resolution (used in Figma) |
|---|---|---|---|---|
| C1 | **Organisation name** | "BECCI" only | Reference images: "Bharat Entrepreneurship & Commerce Chamber of India". Website (`src/data/site.ts`): "Bahujan Entrepreneurs Chamber for Commerce & Industry" | Use "BECCI" alone in the product. **BECCI must confirm the legal full name** before any Passport is issued. (Q1) |
| C2 | **Gold accent** | — | Master brief: champagne gold signature accent. Website `DESIGN.md` v2: "No gold (client decision, 23 Nov 2026)" | Gold used only as a thin signature line on the Passport and PDF (document seal, rule lines), never in app chrome or buttons. Token can be switched to silver-blue in one place. (Q2) |
| C3 | **Typeface** | — | `DESIGN.md` v2: New Black. Live `global.css`: Onest. New Black not installed in Figma | Onest for all UI (matches live site). Source Serif 4 for Passport/PDF display headings (proposal). (Q3) |
| C4 | **Aadhaar** | Not a registration option; never displayed; no mandatory authentication | Workflow image step 6: "Aadhaar (for individuals) *" required, "Verify KYC". Passport image: "KYC Verified (Aadhaar)" badge | No Aadhaar field anywhere in P0. Verification is P1, optional, via a lawful provider; badge would read "Identity verified" with no reference to the document. |
| C5 | **"BECCI Verified Member" badge** | Badges granular; must not imply everything is verified; registration ≠ membership ≠ verification | Both images: single "BECCI Verified Member" badge and gold seal | Not used. P0 shows "Mobile confirmed" (as account status, not a badge) and membership status as text. P1 adds granular badges. |
| C6 | **Caste / community on Passport** | Private by default | Passport image page 2 shows "Caste / Community: Vaishya" | Never shown on Passport (locked private). Member cannot make it public in P0. (Q5 — confirm it must never be public) |
| C7 | **DOB, age, father's name, residential address, personal mobile, email on Passport** | Private by default | Passport image page 2 shows all of them | Not shown by default. Mobile, email: member may choose Contact on Request or show. DOB/age, parent name, residential address: locked private on Passport. |
| C8 | **PAN, TAN, GSTIN, Udyam, CIN on Passport** | PAN private; GSTIN/Udyam private by default; CIN optional | Passport image page 3 shows all, incl. TAN | PAN, TAN: never on Passport. GSTIN, Udyam, CIN: member may opt in per business (shown as "self-declared"). |
| C9 | **Turnover, employees** | Do not promise automatic financial data | Passport image shows "Annual turnover ₹3.80 Crore", "26–50 employees" | Employees band: optional, self-declared. Turnover: not collected in P0. (Q7) |
| C10 | **Membership type, member since, valid till** | Membership status "where integrated"; registration distinct | Passport image page 1 | Show only "Registration ID" and membership status if BECCI's membership system provides it. Validity dates need a membership data source. (Q8) |
| C11 | **Role list** | Student, Homemaker, Self-employed/Professional, Salaried, Business owner, Artisan, Other | Workflow image: Business/Entrepreneur, Student, Home Maker, Professional/Service, Employee, Retired, Other (no Artisan) | PRD list + **Retired** added as an option (routes to the "Other"/professional path with past occupation). (Q6) |
| C12 | **Full name field** | First / middle / last | Workflow: single "Full Name" | PRD split kept (needed for correct display and search). |
| C13 | **Parent name required** | "according to form policy" | Workflow: "Parents' Name *" | Father's or mother's name, member chooses which; required pending policy. (Q4) |
| C14 | **Phone visibility** | Phone private by default; 4 modes | Workflow: one checkbox "Hide my phone number in public profile" (implies shown by default) | PRD default (private) with the four-mode control. |
| C15 | **Fixed 4-page PDF** | Adaptive pagination; 5 suggested sections; omit empty | Passport image: fixed 4 pages | Adaptive: 2 pages (thin profile) to 5+ pages (multi-business). Four-page sample treated as one possible output. |
| C16 | **Verification in onboarding** | Optional, separate, P1 | Workflow: step 6 of the registration flow, "Verify & Get Badge" | Removed from registration flow. Dashboard shows "Verification — not available yet". |
| C17 | **Social handles in step 5 of registration** | Progressive; not all at registration | Workflow: step 5 inside registration | Kept as post-registration section (N1), suggested from the dashboard. |
| C18 | **Verify URL in PDF footer** | QR via revocable token | Image: "Verify at www.becci.in/verify" | Footer shows the profile URL and generation date. A "verify this PDF" page needs a decision (Q11). |
| C19 | **Languages** | English + Telugu initially, subject to BECCI | Website is English only (`BECCI-BRIEF.md` §1) | Design English; layouts allow +30% text and Telugu script line height. (Q12) |
| C20 | **"I Offer" / "I Seek" items** | Configurable master lists | Image items (IT solutions…) | Used as sample content only, lists from master data (U4). |

## B. Open questions for BECCI (decisions required before sign-off)

| # | Question | Why it matters | Default if no answer |
|---|---|---|---|
| Q1 | What is BECCI's exact legal full name for the Passport? | Printed on every PDF | "BECCI" only |
| Q2 | Is a restrained gold accent approved for the Passport/PDF only? | Conflicts with 23 Nov "no gold" decision | Gold on Passport only |
| Q3 | Approve Onest (UI) + Source Serif 4 (Passport headings)? Or supply New Black licence for web/PDF use? | Font licence for PDF embedding | Onest + Source Serif 4 |
| Q4 | Parent name policy: father, mother, either, or optional? Spouse field? | Required-field rule | Either, required |
| Q5 | Confirm caste/community is collected for eligibility only and can never be published | Privacy + legal | Never published |
| Q6 | Add "Retired" as a role? Keep "Artisan / Traditional occupation"? | Onboarding branches | Both included |
| Q7 | Collect annual turnover at all? | Sensitive, unverifiable | Not collected |
| Q8 | Is there a membership system to integrate (type, since, valid till)? Who issues membership? | Dashboard + Passport status | "Membership pending" text only |
| Q9 | SMS provider and DLT sender ID for OTP | Required for build | — |
| Q10 | Email verification in MVP? | Optional per PRD | Off |
| Q11 | Should a PDF carry a verifiable code (scan → "this PDF was generated on …")? | Forgery resistance | QR → live profile only |
| Q12 | Launch languages: English only, or English + Telugu? | Content and testing effort | English, Telugu-ready |
| Q13 | Domain: passport.becci.in or becci.in/passport? | Links from website, QR permanence | passport.becci.in |
| Q14 | Who answers enquiries for members who do not log in — any reminder emails/SMS? | Notification cost | In-app + email |
| Q15 | Admin roles and who holds each (table in doc 04) | RBAC | As proposed |
| Q16 | Data retention: how long after deactivation are records kept? | Legal (DPDP Act 2023) | To be set with legal counsel |
| Q17 | Real photography for member avatars/business imagery in the prototype, or neutral placeholders? | Brief forbids invented records presented as real | Neutral, labelled "Sample" |
| Q18 | Public profile default: public, members only, or hidden until the member publishes? | Privacy default | Hidden until published |
| Q19 | Can a member's profile URL slug be chosen by them? | Squatting, impersonation | Auto + one change |
| Q20 | Approved logo usage for the Passport: navy symbol + wordmark from `public/brand/` (logo kit R2)? | Brand | Yes |

## C. Additions from the workflow image "Suggested additions" — classification

| Item | Classification |
|---|---|
| Profile visibility controls | P0 (PRIV-01) |
| Multiple business locations | P0 (K1) |
| Team / key contacts | P0 light: "Contact person" per business (G2). Full team list: P1 |
| Membership category / interest groups (Trade, Women entrepreneurs, Youth, Startups, Export, Skilling) | P1 (needs BECCI programme data); IA slot reserved |
| Referral / member code | P2 (brief: referrals are P2) |
| Consent for networking, opportunities, updates | P0 (A2-R consents, T4 settings) |
| Option to update profile anytime | P0 |
| QR for quick sharing | P0 (S5) |
| Testimonials / client references | P1 (needs moderation rules); credentials (M1) in P0 |
