# 04 — User journeys and information architecture

## Actors

| Actor | Access | Goal |
|---|---|---|
| Visitor (public) | No account | View a public Passport via link/QR; send an enquiry |
| Registrant | Mobile confirmed by OTP | Build profile; registration ≠ membership |
| BECCI member | Registrant + formal membership (status from BECCI; integration TBD) | Same, plus view member-only Passports |
| Admin roles | Staff accounts with MFA | Operate, moderate, maintain master data (see roles below) |

## J1 — Registration (A0–A4)

```
Website "Join" ─► A1 Landing ─► A2 You (name, parent, DOB, gender)
                                  └► Contact (mobile, email)
                                  └► Where you live (state, district, address, community)
                              ─► A2-R Review + consent ─► A3 OTP
       ┌──────────── mobile already registered ◄──────────┤
       ▼                                                   ▼
   A3-D Sign in / recover (A0, A5)              A4 Registration ID + "Membership pending"
                                                           ▼
                                                     B1 Choose roles
```
Exit points: Save and finish later (draft kept on device until OTP; on server after OTP). Errors: wrong OTP (attempts left), expired, resend limit (timer), network error (retry, nothing lost).

## J2 — Profession and conditional onboarding (B1–F2)

```
B1 roles (multi, choose primary) ─► B2 aspirations (filtered by roles)
   ├─ Student ─────────► C1 ► C2 ► C3
   ├─ Homemaker ───────► D1 ► D2 ► D3
   ├─ Self-employed ───► E1 ► E2 ► E3
   ├─ Artisan ─────────► E1(artisan) ► E2(products, methods) ► L1 portfolio prompt
   ├─ Salaried ────────► F1 ► F2
   ├─ Business owner ──► G1 ► G2 … (J3)
   └─ Other ───────────► E1(other) ► E3
 ─► T1 Dashboard with next actions for any unfinished role
```
Rules: one role's steps at a time, in the order chosen, primary first. Each section saves on Continue. Leaving a role keeps its data (archived) and asks before deleting (PROF-02.3). Completion recalculates (T2).

## J3 — Business profile (G0–M1)

```
T1 "Add business" / B1 Business owner ─► G1 name + kind ─► G2 identity ─► G3 category
  ─► G4 constitution ─► G5 relevant registrations (private) ─► G6 description
  ─► Business home (sections checklist): Catalogue H1–H4 · Documents I1 · Hours J1
     · Locations K1–K2 · Gallery L1–L2 · Credentials M1 · Links N1 · Visibility P3
```
Each section in the business home is independent and can be done in any order. Multiple businesses: G0 list, primary star, switcher in the app bar.

## J4 — Privacy and Passport (P1–P3, S0–S6)

```
T1 Passport card ─► S0 Passport hub ─► S1 configure (sections, order)
   ├► Preview as: Public | BECCI members | Me
   ├► P1 privacy overview ─► P2 field level
   ├► S4 share link / WhatsApp / email
   ├► S5 QR (download, regenerate = old QR stops working)
   └► S6 Generate PDF ─► preview ─► download (snapshot; cannot be recalled)
```

## J5 — Enquiry (Q1–Q3)

```
Visitor scans QR / opens link ─► S2 public Passport ─► "Send an enquiry" (or on a product)
  ─► Q1 form (consent, anti-spam) ─► confirmation (no member contact shown)
Member: notification T3 ─► Q2 inbox ─► Q3 detail ─► reply via BECCI relay
          or choose to share own contact ─► mark responded / closed / spam
```

## J6 — Administration (U0–U7)

```
U0 sign in + MFA ─► U1 dashboard ─► U2 search ─► U3 member record
   ├► suspend / restore / deactivate (reason required, audited)
   ├► flag duplicate, add note
   ├► correct data (old/new value + reason, audited)
   └► reveal masked field (purpose required, audited; only roles allowed)
U5 moderation queue ─► approve / hide / remove / request correction / escalate
U4 master data ─► edit list ─► new version ─► publish
U6 audit log (filter by actor, action, member, date)
```

## Admin roles (proposal, doc 07 Q15)

| Role | Members | Sensitive fields | Moderation | Master data | Enquiries | Audit | Admin users |
|---|---|---|---|---|---|---|---|
| Super admin | Full | Reveal with reason | Full | Full | Metadata only | View | Manage |
| Membership officer | View, status, notes | Reveal with reason | — | — | — | Own actions | — |
| Moderator | View public fields | No | Full | — | Reported only | Own actions | — |
| Data steward | — | No | — | Full | — | Own actions | — |
| Support | View, recovery | Masked only | — | — | — | Own actions | — |
| Auditor (read-only) | View | No | View | View | Metadata | Full | View |

## Information architecture

### Member app (passport.becci.in — proposal)

```
Home (T1 dashboard)
├── My profile
│   ├── Personal (A2 fields, editable)
│   ├── Roles & aspirations (B1, B2)
│   ├── Education / Work / Professional / Home enterprise (C–F, shown per role)
│   ├── Skills, languages, interests
│   └── Credentials (M1)
├── Businesses (G0)  ── per business: Identity · Catalogue · Documents · Hours
│                       · Locations · Gallery · Credentials · Links · Visibility
├── Digital presence (N1)
├── Networking (O1–O4)
├── Privacy (P1–P3)
├── Passport (S0–S6)
├── Enquiries (Q2, Q3)
├── Notifications (T3)
├── Verification (R0 — "not available yet")
└── Settings (T4)
```
Desktop: left navigation (grouped: Profile · Business · Share · Inbox), business switcher at top of nav. Mobile: bottom bar with five items — Home, Profile, Passport, Enquiries, More.

### Public

```
/p/{slug}              Public Passport (S2) or "members only" / "not available" (Pr)
/p/{slug}/enquire      Enquiry form (Q1)
/p/{slug}.pdf          Public PDF, only if enabled
/q/{token}             QR resolver ─► /p/{slug} (revocable)
```

### Admin (admin.passport.becci.in — proposal)

```
Dashboard · Members · Moderation · Master data · Audit log · Admin users
(P1: Verification queue · Directory settings)
```
