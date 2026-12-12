import * as React from "react"
import { BookOpen, Briefcase, Building2, CalendarDays, FileText, GraduationCap, Handshake, Home, Info, Landmark, Mail, Store, UserPlus, Users, Wallet } from "lucide-react"
import { opportunities, CATEGORY_META } from "@/data/opportunities"

// Search data shared by the header search box and the full search panel. Kept apart from the panel so the
// header box does not load the panel's animation code.
export interface CommandItem {
  id: string
  group: string
  title: string
  subtitle?: string
  icon?: React.ReactNode
  keywords?: string
  shortcut?: string
  preview?: { description: string; details?: [string, string][] }
  onSelect?: () => void
}

/** Subsequence match. Returns the matched indexes and a score (lower is better), or null. */
export function fuzzy(text: string, q: string): { idx: number[]; score: number } | null {
  if (!q) return { idx: [], score: 0 }
  const t = text.toLowerCase(), s = q.toLowerCase()
  const at = t.indexOf(s)
  if (at >= 0) return { idx: Array.from({ length: s.length }, (_, i) => at + i), score: at * 0.5 }
  const idx: number[] = []
  let j = 0
  for (let i = 0; i < t.length && j < s.length; i++) if (t[i] === s[j]) { idx.push(i); j++ }
  if (j < s.length) return null
  return { idx, score: 20 + idx[idx.length - 1] - idx[0] }
}

const I = "size-4"
const go = (path: string) => () => { window.location.href = path }

const PAGES: CommandItem[] = [
  { id: "home", group: "Go to", title: "Home", subtitle: "Where Community Meets Commerce", icon: <Home className={I} />, onSelect: go("/"), preview: { description: "The BECCI homepage: opportunities, membership and the chamber's work." } },
  { id: "about", group: "Go to", title: "About BECCI", subtitle: "Purpose, vision and governance", icon: <Info className={I} />, keywords: "vision mission governance", onSelect: go("/about"), preview: { description: "Who BECCI is, why it exists and how it is run." } },
  { id: "schemes", group: "Go to", title: "Government schemes", subtitle: "Central and State schemes", icon: <Landmark className={I} />, keywords: "yojana subsidy", onSelect: go("/schemes"), preview: { description: CATEGORY_META.schemes.blurb } },
  { id: "membership", group: "Go to", title: "Membership", subtitle: "Join the chamber", icon: <UserPlus className={I} />, keywords: "join member login", onSelect: go("/membership"), preview: { description: "How to become a BECCI member and what membership includes." } },
  { id: "member-login", group: "Go to", title: "Member login", subtitle: "Sign in to the member portal", icon: <Users className={I} />, keywords: "login sign in member portal account", onSelect: go("https://member.becci.in/sign-in"), preview: { description: "Sign in to the BECCI member portal." } },
  { id: "join", group: "Go to", title: "Join as a Member", subtitle: "Register on the member portal", icon: <UserPlus className={I} />, keywords: "join register apply application membership signup", onSelect: go("https://member.becci.in/register/details"), preview: { description: "Start your BECCI membership application on the member portal." } },
  { id: "events", group: "Go to", title: "Events", subtitle: "Chamber events", icon: <CalendarDays className={I} />, keywords: "meetings programmes", onSelect: go("/events") },
  { id: "biz-connect", group: "Go to", title: "Biz Connect", subtitle: "Business networking", icon: <Handshake className={I} />, keywords: "network b2b", onSelect: go("/biz-connect") },
  { id: "marketplace", group: "Go to", title: "Marketplace", subtitle: "Member businesses", icon: <Store className={I} />, keywords: "shop buy sell", onSelect: go("/marketplace") },
  { id: "wings", group: "Go to", title: "Women and Youth wings", subtitle: "BECCI wings", icon: <Users className={I} />, keywords: "women youth", onSelect: go("/wings") },
  { id: "knowledge", group: "Go to", title: "Knowledge", subtitle: "Guides and resources", icon: <BookOpen className={I} />, keywords: "learn guides", onSelect: go("/knowledge") },
  { id: "contact", group: "Go to", title: "Contact", subtitle: "Reach the BECCI team", icon: <Mail className={I} />, keywords: "email help", onSelect: go("/contact") },
  { id: "tenders", group: "Opportunities", title: CATEGORY_META.tenders.label, icon: <Building2 className={I} />, keywords: "bids procurement gem", onSelect: go(CATEGORY_META.tenders.path), preview: { description: CATEGORY_META.tenders.blurb } },
  { id: "jobs", group: "Opportunities", title: CATEGORY_META.jobs.label, icon: <Briefcase className={I} />, keywords: "internship apprenticeship careers", onSelect: go(CATEGORY_META.jobs.path), preview: { description: CATEGORY_META.jobs.blurb } },
  { id: "scholarships", group: "Opportunities", title: CATEGORY_META.scholarships.label, icon: <GraduationCap className={I} />, keywords: "students education", onSelect: go(CATEGORY_META.scholarships.path), preview: { description: CATEGORY_META.scholarships.blurb } },
  { id: "finance", group: "Opportunities", title: CATEGORY_META.finance.label, icon: <Wallet className={I} />, keywords: "loan credit grant subsidy", onSelect: go(CATEGORY_META.finance.path), preview: { description: CATEGORY_META.finance.blurb } },
]

const SCHEMES: CommandItem[] = opportunities.map((o) => ({
  id: `o-${o.slug}`,
  group: o.categories.includes("schemes") ? "Schemes" : "Listings",
  title: o.title,
  subtitle: o.authority,
  icon: o.categories.includes("scholarships") ? <GraduationCap className={I} /> : o.categories.includes("finance") ? <Wallet className={I} /> : <FileText className={I} />,
  keywords: `${o.slug} ${o.categories.join(" ")}`,
  onSelect: go(o.scheme ? `/schemes/${o.slug}` : `/opportunities/${o.slug}`),
  preview: { description: o.summary, details: [["Level", o.level], ["Where", o.geography.join(", ")], ["Last verified", o.lastVerified]] },
}))

export const BECCI_ITEMS: CommandItem[] = [...PAGES, ...SCHEMES]
