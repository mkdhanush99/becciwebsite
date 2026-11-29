# 05 — BECCI Digital Passport design system (Figma page 04)

**Status:** for review. The gold accent and the typefaces are proposals pending Q2 and Q3.

## Foundations

| Area | Tokens |
|---|---|
| Primitives (31) | navy 950 `#081A30`, 900 `#10243B`, 800 `#10365C`, 700 `#174A78`, 500, 100, 50 · gold 500 `#C6A15B`, 600 `#A9874C`, 800 `#7A5C22`, 100 · ivory 50/100 `#F7F5EF`/200 · silver 200/300 `#D9E2EC`/400 `#AAB8C8`/**600 `#7D8A9C` (new)** · ink 900 `#121826`, 700, 500 `#4A5568`, **400 `#5E6878` (darkened)** · status green/red/amber/blue 700 + 100 |
| Semantic (31) | bg/page, surface, subtle, muted, inverse, inverse-raised, accent-soft · action/primary, primary-hover, link · text/primary, secondary, tertiary, on-inverse, on-inverse-muted, accent, gold · border/subtle, default, strong, focus · signature/gold, gold-deep · status × 8 |
| Spacing | 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 |
| Radius | 4 · 8 · 12 · full |
| Elevation | Overlay (dialogs, menus, sheets) · Document (Passport/PDF page) |
| Type (18 styles) | Display XL/L/M/Quote: Source Serif 4. Heading H1–H4, Body L/M/S (+Strong), Label M/S, Overline, Caption, Data: Onest |

All component colours, gaps, paddings and radii are bound to variables. Web code syntax is set (`var(--color-…)`).

## Contrast (computed, WCAG 2.2)

| Pair | Ratio | Result |
|---|---|---|
| text/primary on ivory | 16.3 | AA |
| text/secondary on ivory | 6.9 | AA |
| text/tertiary on ivory | 5.2 | AA (was 4.3 → fixed) |
| white on action/primary | 12.3 | AA |
| link on white | 9.2 | AA |
| on-inverse-muted on navy 950 | 8.7 | AA |
| status text on status background | 4.6–7.7 | AA |
| input border (border/strong) on white | 3.5 | 1.4.11 pass (was 2.0 → fixed) |
| signature gold on ivory | 2.2 | Decorative only; never used for text |

## Components

| Component | Variants / properties | Notes |
|---|---|---|
| Button | Style (Primary, Secondary, Ghost, Danger) × State (Default, Hover, Focus, Disabled); Label, Show icon | 48px; loading = Disabled with a progress label |
| Field | Kind (Text, Select, Search) × State (Default, Focus, Filled, Error, Disabled); Label, Requirement | Label above; "Required"/"Optional" always shown; error = 2px border + icon + message |
| Visibility | Public, BECCI members, Contact on request, Private, Never shown | Icon and text, never colour alone |
| Visibility menu | Open state with descriptions | Keyboard spec on P2 |
| Status | Neutral, Info, Success, Warning, Error, Self-declared | Dot + text |
| Checkbox, Radio, Toggle, Chip, Tab | On/Off states | 44px targets |
| Role card | Off, On, Primary | Multi-role selection |
| Alert | Info, Success, Warning, Error | Title + body |
| Toast | — | 4 s, pausable |
| Dialog | Default, Destructive | Desktop |
| Sheet | — | Mobile replacement for dialogs |
| Empty state, Skeleton/List | — | — |
| Progress | — | Completion |
| Trust note | — | Statement before sensitive steps |
| Statement band | Mobile, Desktop | CRED-derived principle, BECCI palette |
| List row | Chevron, Visibility, Value | — |
| Upload tile | Empty, Uploading, Done, Failed | PRD size limits |
| Avatar | S, M, L | Initials only |
| QR (sample) | — | Illustrative pattern, not scannable |
| Brand/Logo | Navy, White | Kit R2, unaltered |
| Shell | Sidebar · Mobile tab bar (5 variants) · Mobile top bar · Status bar | — |
| Icons | 57 Lucide-derived, 1.75 stroke | — |

## Usage rules

- Light editorial surfaces for tasks. Navy is reserved for identity moments: the Passport cover, success screens, the dashboard hero and admin chrome.
- Gold appears only as the 1px rule and seal ring on the Passport, PDF and success moments. It is never used on buttons, links, overlines in app chrome, or text.
- One serif statement per screen at most. Everything else uses Onest.
- Sticky bars never cover content. Long lists scroll above the bar, and the body gets padding equal to the bar height.
- Motion: 150–200 ms ease-out for state changes, 240 ms for sheets, no ambient motion, and `prefers-reduced-motion` is respected.
