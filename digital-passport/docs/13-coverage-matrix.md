# 13 — P0 coverage matrix: screen → Figma frame → journey

The Figma file is `y1VDrC77dlWtHoWtphn4qO`. Node IDs are listed so each frame can be opened with `?node-id=` (replace `:` with `-`).

D = desktop 1440 · M = mobile 390 · R = responsive variant (page 14) · J = prototype journey number (page 15).

| ID | Screen | Frames | J | Status |
|---|---|---|---|---|
| A0 | Sign in | M 9:833 | 2 | Done |
| A1 | Landing | D 8:2 · M 9:480 | 1 | Done |
| A2 | Basic registration | D 8:74 (step 1), D 8:191 (step 2, error) · M 9:498 (step 3) · R 768/360 | 1 | Done |
| A2-R | Review + consent | D 8:286 | 1 | Done |
| A3 | OTP | D 8:391 · M 9:562 · M 9:600 (errors) · M 24:1390 (loading/resend) | 1, 2 | Done |
| A3-D | Duplicate mobile | M 9:663 | 2 | Done |
| A4 | Registered | D 8:460 · M 9:705 | 1, 3 | Done |
| A5 | Recovery | M 24:1328 | 2 | Done |
| B1 | Profession, multi-role | D 9:183 · M 9:749 · remove-role dialog 24:2015 | 3 | Done |
| B2 | Aspirations | D 9:374 | 3 | Done |
| C1–C3 | Student | D 10:2 · M 10:621 · M 10:681 | 4 | Done |
| D1–D3 | Homemaker | D 10:169 · M 24:1963 · M 10:730 | 5 | Done |
| E1–E3 | Self-employed / Artisan / Other | D 10:293 (artisan) · M 10:792 · M 10:861 | 6 | Done |
| F1–F2 | Salaried | D 10:460 · M 10:926 | 3 | Done |
| G0 | My businesses | D 11:9 · M 24:3873 (make primary) | 7, 8 | Done |
| G1 | Create business | M 11:1002 | 7 | Done |
| G* | Business home (BUS-01.1) | D 11:265 | 7 | Done |
| G2 | Identity | D 11:555 | 7 | Done |
| G3 | Category | M 11:1041 | 7 | Done |
| G4 | Constitution | M 11:1101 | 7 | Done |
| G5 | Registrations | D 11:799 | 7 | Done |
| G6 | Description | M 11:1156 | 7 | Done |
| H1 | Catalogue overview | D 12:16 | 7 | Done |
| H2 | Product form | D 12:437 | 7 | Done |
| H3 | Service form | M 24:3003 | 7 | Done |
| H4 | Manage / reorder | M 12:1175 | — | Done |
| I1 | Documents / rate cards | M 12:1258 | — | Done |
| J1 | Operating hours | D 12:711 | 7 | Done |
| K1–K2 | Locations, service area | M 12:1322 | — | Done |
| L1 | Gallery | D 12:927 | — | Done |
| L2 | Album detail | M 24:3099 | — | Done |
| M1 | Credentials | M 12:1391 | — | Done |
| N1 | Digital presence | D 13:9 · M 13:653 | — | Done |
| O1–O2 | Offer / seek | D 13:317 | — | Done |
| O3 | Availability | M 13:541 | — | Done |
| O4 | Scope + visibility | M 13:585 | — | Done |
| P1 | Privacy overview | D 20:16 | 9 | Done |
| P2 | Field privacy (menu open, locked) | D 20:447 | 9 | Done |
| P3 | Profile visibility + hide confirmation | M 21:965 | 9 | Done |
| Q1 | Enquiry form / errors / sent | M 21:656 · 21:770 · 21:735 | 12 | Done |
| Q2 | Inbox (+ empty) | D 21:457 · M 21:832 | 12 | Done |
| Q3 | Detail + reply | D 21:457 · M 21:896 | 12 | Done |
| R0 | Verification placeholder (P1) | M 22:1083 | — | Placeholder |
| S0 | Passport hub | D 18:648 | 10, 13 | Done |
| S1 | Configure + live preview | D 18:1132 | 10 | Done |
| S2 | Public Passport — business | D 16:2 · M 17:340 · R 1920/1024/768/430/360 | 9, 11, 12 | Done |
| S2 | Public Passport — student | M 17:254 | 4 | Done |
| S2-Pr | Members-only gate / not available | M 17:535 · M 17:576 | 11 | Done |
| S3 | Member-only Passport | M 17:435 | 10 | Done |
| S4 | Share sheet | M 17:601 | 10 | Done |
| S5 | QR | M 17:661 | 11 | Done |
| S6 | PDF preview + A4 pages | D 19:1690 · A4 19:1324, 19:1555, 19:1625 (business) · 19:1668 (student) | 13 | Done |
| T1 | Dashboard | D 22:2 · M 22:728 · M 22:819 (first run) · R 768 | 2, 3 | Done |
| T2 | Completion | D 22:507 | — | Done |
| T3 | Notifications / activity | M 22:893 | 12 | Done |
| T4 | Settings | M 22:986 | — | Done |
| U0 | Admin sign-in + MFA | D 23:2 | 14 | Done |
| U1 | Admin dashboard | D 23:27 | 14–16 | Done |
| U2 | Member search | D 23:178 · R 1024 | 14 | Done |
| U3 | Member record + reveal | D 23:343 | 14 | Done |
| U4 | Master data | D 24:185 | 16 | Done |
| U5 | Moderation | D 24:355 | 15 | Done |
| U6 | Audit log | D 24:479 | 14–16 | Done |
| U7 | Admin users + roles | D 24:594 | — | Done |

**Totals:**
- **70/70** P0 IDs designed, with R0 as an intended placeholder.
- **93** screen frames on pages 05–13.
- **11** responsive variants.
- **74** prototype frames on page 15, with **164** links, **30** back actions and **16** flows.

## Round 3 — every screen has both device variants

Added 54 frames. Each was converted from its counterpart, reusing the same components; nothing was redrawn from scratch.

| Page | Desktop added (from mobile-only) | Mobile added (from desktop-only) |
|---|---|---|
| 05 | A0 30:655 · A3-D 30:730 · A5 30:809 | A2-R 30:921 · B2 30:1002 |
| 06 | C2 31:591 · C3 31:734 · D2 31:867 · D3 31:992 · E2 31:1124 · E3 31:1290 · F2 31:1456 | C1 31:1577 · D1 31:1687 · E1 31:1763 · F1 31:1861 |
| 07 | G1 34:847 · G3 34:998 · G4 34:1167 · G6 34:1334 | G2 34:1480 · Business home 34:1613 · G5 34:1789 (table → cards) |
| 08 | H3 37:1123 · H4 37:1428 · I1 37:1713 · K1 37:1981 · L2 37:2249 · M1 37:2537 | H1 37:2816 (list) · H2 37:3004 (full-screen task) · J1 37:3155 · L1 37:3257 (2-col grid) |
| 09 | O3 37:3838 · O4 37:4101 | O1–O2 37:4388 · N1 list 37:4547 |
| 10 | P3 39:834 (dialog) · Q1 form 39:994 · Q1 sent 39:1071 | P1 39:1087 · P2 39:1328 (mode sheet) · Q2 list 39:1394 |
| 11 | S2 student 40:1677 · S3 40:2127 · S2-Pr gate 40:2586 · not available 40:2612 · S4 dialog 40:2633 · S5 dialog 40:2745 | S0 41:3057 · S1 41:3380 · S6 41:3599 |
| 12 | T3 44:766 · T4 44:992 · R0 44:1225 | T2 44:1450 |
| 13 | — | U2 read-only 44:2012 · "larger screen needed" 44:2087 (admin actions are tablet and desktop only) |

**Prototype (page 15, rebuilt):**

| Set | Frames |
|---|---|
| Desktop | 77 |
| Mobile | 71 |

| Wiring | Count |
|---|---|
| Content links (click and timed) | 237 |
| Navigation links (sidebar, mobile tab bar, admin sidebar on every frame) | 496 |
| Back actions | 70 |
| Named flows | 30: "D1"–"D16" desktop, "M1"–"M14" mobile |
