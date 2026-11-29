# 06 — Research findings: CRED (Mobbin) and supporting references

Recorded 29 Nov 2026.

## 1. What was actually accessible

| Source | Result |
|---|---|
| Mobbin MCP `list_collections` | One entry only: **All saved** — 0 iOS screens, 0 iOS flows, 0 web screens, 0 web flows, 1 website section. No named collections. |
| Mobbin MCP `get_collection_contents` (all-saved, sections) | 1 item: Tines homepage hero ([link](https://mobbin.com/sites/sections/a90189ce-4ea6-485c-bb15-fcee4b045e20)). Not CRED, not relevant. |
| **Saved CRED screens/collections** | **Not visible to this MCP connection.** Saves are scoped to the Mobbin account/workspace the MCP is connected with. If CRED items are saved in another workspace or a team library, they are not reachable from here. |
| Link supplied by you | `mobbin.com/apps/cred-ios-bb333576-…` — CRED **iOS app page in the Mobbin catalogue**. The MCP has no "open app by URL" action, but `search_screens` / `search_flows` filtered by app name return that same CRED iOS catalogue. All CRED material below comes from it. |
| CRED web | Not in Mobbin (a web search for "CRED" returned other products only). All CRED references are iOS. |

Queries run: `CRED profile screen`, `CRED onboarding` (flows), `CRED settings and transactions list`, `CRED editing profile` (flows), `CRED success confirmation screen`, `CRED loading or empty state`. About 40 CRED screens and 6 complete flows were inspected visually.

## 2. CRED references used (iOS)

| # | Flow / screen | Link | What it shows |
|---|---|---|---|
| R1 | Onboarding (14 screens) | [flow](https://mobbin.com/flows/a2021417-2226-466b-a265-fa72df9499ee) | Dark statement band ("MEMBERSHIP APPLICATION" overline + serif lowercase question) above a white form; outlined inputs with label set in the border; one question per step; disabled → enabled primary with long arrow |
| R2 | Activating membership (10) | [flow](https://mobbin.com/flows/ad783bef-38ab-40a1-899d-7be83f15a627) | Identity reveal (emblem + spaced "MEMBER"), "SETUP COMPLETE" overline + serif statement, checklist of what is now true |
| R3 | Profile (4) | [flow](https://mobbin.com/flows/f5eca05d-86e1-4c23-969f-c0feb9152ec7) | Settings as grouped lists: overline section headers, hairline dividers, chevrons, no cards; upload photo as bottom sheet |
| R4 | Manage account (3) | [flow](https://mobbin.com/flows/95430474-e7e6-46a7-979d-885eb89592bc) | Title + one-line purpose; rows with title + muted description; **trust statement panel** ("your data is secure…"); sheet for detail with bullets explaining use of data |
| R5 | Manage address (5) | [flow](https://mobbin.com/flows/246fd325-6c86-49d1-b2a0-2f654895e16e) | Large-value form: small caps label, large entered value, generous vertical rhythm |
| R6 | Transaction history | [screen](https://mobbin.com/screens/ecb18e8b-f5bf-4702-a4b5-eb33b21673c9) | Category list rows: icon tile, title, one-line description, chevron |
| R7 | Fastag history | [screen](https://mobbin.com/screens/ead9e6ec-a429-424a-98a1-cfa1fa7d49bf) | Filter row of outlined dropdown chips (STATUS / TYPE / MONTH) above a quiet list |
| R8 | Help / recent transactions | [screen](https://mobbin.com/screens/d8232e1f-4588-4596-9e66-db9ea9ffefef) | Status label as a solid tag inside a white record card, secondary action button |
| R9 | Garage ready | [screen](https://mobbin.com/screens/e54b3ebf-b4ab-48d5-91f7-e9c3ec21060d) | Minimal full-screen success: ring + check + two-line serif statement |
| R10 | Manage cards / card added sheet | flow R1 previews | Bottom sheet "you are all set!" with stacked primary + secondary full-width buttons |
| R11 | CRED Protect | flow R2 previews | Permission explained before asked; bordered "what we read / what we don't keep" panel |
| R12 | Product detail | [screen](https://mobbin.com/screens/eda03784-08ea-4616-91e9-5763e31f4c63) | Editorial item page: brand overline, serif product title, variant tiles, split bottom action bar |

## 3. Principles extracted → BECCI translation

| Dimension | CRED observation | BECCI adaptation (original) | Not copied |
|---|---|---|---|
| Premium hierarchy | One statement per screen in a serif, everything else small and quiet (R1, R2) | Each task screen leads with one Source Serif statement; supporting text one line | Lowercase-everything voice (wrong for an institution) |
| Dark/light balance | Dark band for the question, white body for input (R1) | **Statement band** component: navy 950 band + overline + serif title, ivory/white form below — used on mobile registration and success moments | Pure black surfaces; BECCI uses navy 950 |
| Identity presentation | Emblem centred, spaced caps "MEMBER" (R2) | Passport cover: BECCI symbol, spaced overline "DIGITAL PASSPORT", member name in serif, registration ID; **no "member" claim unless membership is confirmed** | CRED tier badges/illustrations |
| Success states | "SETUP COMPLETE" + statement + checklist of what is now true (R2, R9) | Success screens state exactly what happened and what did **not** (e.g. "Registered · Membership pending · Not verified") | Celebration confetti, coins |
| Settings / privacy | Grouped hairline lists, no card per row (R3, R4) | Privacy overview and account settings as grouped lists with the Visibility control on the right of each row | Dark settings (BECCI settings stay light for readability) |
| Trust messaging | Bordered statement panel before sensitive steps (R4, R11) | **Trust note** component (shield icon + 1–2 lines) on registration, identifiers, enquiry form, PDF | — |
| Forms | Label inside border, big value text (R1, R5) | Kept BECCI label-above (more accessible, WCAG labels persistent); adopted larger value text on mobile review rows | Floating-in-border labels |
| Progressive disclosure | One question per screen on mobile (R1) | Mobile registration split into 3 short steps + review (already in place); conditional reveal blocks in onboarding | — |
| Actions | Long-arrow primary; sheets with stacked primary/secondary (R10) | Primary keeps trailing arrow; destructive and share actions open bottom sheets on mobile, dialogs on desktop | Square black buttons |
| Lists & filters | Outlined dropdown chips above quiet list (R7) | Enquiry inbox and admin lists use filter chips + quiet rows | — |
| Status | Solid status tag inside record (R8) | Status pill (dot + text) | — |
| Motion | Short fades, sheet slide-up | 150–200 ms ease-out; sheet slide 240 ms; no ambient motion; reduced-motion respected | Particle / 3D effects |

## 4. Supporting (non-CRED) references from the earlier round

Base44 public-profile picker, Meetup and Twenty privacy settings, Mercury, Pinterest, Melio and PayPal business onboarding, Snowflake, Gumloop and Meetup member tables, folk/Upwork/Contra inboxes, Upwork and Stripe profile share sheets (links in the previous research log in this document's git history). Used for: per-field visibility selector placement, one-question-per-step business onboarding, admin table density, inbox list + detail split, share sheet with copy link / WhatsApp / email.

## 5. Research → design mapping (where each adopted pattern appears)

| Pattern | Figma components/screens |
|---|---|
| Statement band | `Statement band` component; A2/A3 mobile, S0 Passport hub hero, T1 dashboard hero |
| Identity cover | `Passport/Cover` — S0, S2, S3, S6 PDF page 1 |
| Grouped hairline list | `List row`; P1 privacy, T4 settings, More menu |
| Trust note | `Trust note`; A2-R, G5, Q1, S6 |
| Explicit success checklist | A4, S4 link copied, Q1 sent, U3 action recorded |
| Bottom sheet / dialog | `Sheet`, `Dialog`; share, regenerate QR, role removal, suspend member |
| Filter chips + quiet list | Q2 inbox, U2 member search, U5 moderation |
