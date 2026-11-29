# 11 — Source of truth and decision register

Priority, in order:

1. PRD v1.0
2. Client reference images
3. Approved BECCI brand assets
4. Confirmed client decisions
5. Existing Figma work
6. CRED and other research

Status: **Confirmed** = in the PRD or approved by BECCI · **Proposed** = design default, safe and reversible · **Awaiting BECCI** = blocks sign-off.

No client decision has been received yet, so every non-PRD item is Proposed or Awaiting.

| # | Topic | Source A | Source B | Impact | Resolution used in Figma | Status |
|---|---|---|---|---|---|---|
| D1 | Organisation full name | Passport image: "Bharat Entrepreneurship & Commerce Chamber of India" | Website `site.ts`: "Bahujan Entrepreneurs Chamber for Commerce & Industry" | Printed on every PDF; legal identity | "BECCI" only in product and PDF | **Awaiting BECCI** (Q1) |
| D2 | Gold accent | Master brief: champagne gold signature | Website `DESIGN.md` v2: "No gold (client decision, 23 Nov 2026)" | Brand consistency | Gold only as a rule and seal line on the Passport cover and PDF; removed from app overlines | **Awaiting BECCI** (Q2) |
| D3 | Typeface | `DESIGN.md` v2: New Black | Live `global.css`: Onest; New Black not installed in Figma | Font licence for PDF embedding | Onest UI + Source Serif 4 display | **Awaiting BECCI** (Q3) |
| D4 | Aadhaar | PRD §3, §7: not a registration option; never displayed | Workflow image step 6: "Aadhaar (for individuals) *", "Verify KYC" | Legal and privacy | No Aadhaar anywhere in P0 | **Confirmed** (PRD) |
| D5 | "BECCI Verified Member" badge | PRD §9: granular badges only; P1 | Both images: single blanket badge | Misrepresentation risk | No blanket badge. P0 shows status text; badge slot reserved for P1 | **Confirmed** (PRD) |
| D6 | Caste/community on Passport | PRD §7: private | Passport image page 2 shows it | Sensitive data exposure | Locked "Never shown" on Passport | **Confirmed** (PRD); policy change would need BECCI (Q5) |
| D7 | DOB, age, parent name, residential address, personal phone, email on Passport | PRD §7: private by default | Passport image page 2 shows all of them | Exposure | DOB, age, parent name, residential address: Never shown. Phone and email: member chooses, default Private or Contact on request | **Confirmed** (PRD) |
| D8 | PAN, TAN, GSTIN, Udyam, CIN on Passport | PRD §7: PAN private, GSTIN/Udyam private by default, CIN optional | Passport image page 3 shows all of them | Exposure | PAN and TAN Never shown. GSTIN, Udyam and CIN opt-in per business, labelled "self-declared" | **Confirmed** (PRD) |
| D9 | Turnover, employees | PRD §5: no automatic financial data | Passport image: "₹3.80 Crore", "26–50" | Unverifiable claims | Team size band optional (self-declared). Turnover not collected | **Proposed** (Q7) |
| D10 | Membership type, since, valid till | PRD §11: "where integrated"; registration ≠ membership | Passport image page 1 | Conflation | Registration ID + membership status text only | **Awaiting BECCI** (Q8) |
| D11 | Role list | PRD §4: 7 roles incl. Artisan | Workflow image: adds Employee, Retired; no Artisan | Onboarding branches | PRD list + "Retired" marked provisional | **Proposed** (Q6) |
| D12 | Name fields | PRD §3: first, middle, last | Workflow image: single full name | Data model | PRD split | **Confirmed** (PRD) |
| D13 | Parent name required | PRD: per form policy | Workflow image: required | Form | Father or mother, required, flagged | **Awaiting BECCI** (Q4) |
| D14 | Phone visibility | PRD §7: private default, 4 modes | Workflow image: single "hide phone" checkbox (shown by default) | Privacy | PRD | **Confirmed** (PRD) |
| D15 | PDF page count | PRD §10: adaptive, omit empty | Image: fixed 4 pages | Layout | Adaptive 2–5 pages | **Confirmed** (PRD) |
| D16 | Verification inside registration | PRD §9: optional, separate, P1 | Workflow image: step 6 of registration | Scope | Removed from registration; R0 placeholder | **Confirmed** (PRD) |
| D17 | Social handles at registration | PRD: progressive | Workflow image: step 5 | Friction | Post-registration (N1) | **Proposed** |
| D18 | PDF verify URL | PRD §10: revocable QR token | Image: "becci.in/verify" | Forgery and recall | QR → live profile; footer shows URL + generation date | **Awaiting BECCI** (Q11) |
| D19 | Launch languages | PRD §17: English + Telugu subject to BECCI | Website: English only | Content effort | English, Telugu-ready layouts | **Awaiting BECCI** (Q12) |
| D20 | Offer/Seek items | PRD §6: configurable masters | Image sample items | Content | Master data (U4) | **Confirmed** (PRD) |
| D21 | Logo usage | Website `DESIGN.md` v2: official kit R2 installed | `DESIGN.md` v3: logo excluded until final artwork | Brand | Kit R2 logo used unaltered | **Awaiting BECCI** (Q20/Q21) |
| D22 | CRED as reference | Brief: saved CRED collection | Mobbin MCP shows no saved CRED items | Research provenance | CRED iOS catalogue used, labelled as such | **Proposed**; please confirm or share the collection |
| D23 | Public profile default | PRD: member-configurable | — | Privacy | Hidden until the member publishes | **Proposed** (Q18) |
| D24 | Public PDF link | PRD §10: separately enabled | — | Privacy | Off by default | **Confirmed** (PRD) |

The open questions Q1–Q20 with defaults are in doc 07 §B. Added in this round:

- **Q21:** confirm logo kit R2 is approved for product use.
- **Q22:** grant access to the saved CRED Mobbin collection, or confirm the catalogue references are acceptable.
