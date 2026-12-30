// Search data for the header search box and the Ctrl K panel: only pages that exist on the site, and
// schemes and listings from the site's own verified data. Rendered into the page as JSON at build time.
import { opportunities, CATEGORY_META } from './opportunities';

export type SearchIcon = 'home' | 'info' | 'landmark' | 'user-plus' | 'users' | 'calendar' | 'handshake' | 'store' | 'book' | 'mail' | 'building' | 'briefcase' | 'cap' | 'wallet' | 'file';

export interface SearchItem {
  id: string;
  group: string;
  title: string;
  subtitle?: string;
  icon: SearchIcon;
  keywords?: string;
  href: string;
  desc?: string;
  details?: [string, string][];
}

const PAGES: SearchItem[] = [
  { id: 'home', group: 'Go to', title: 'Home', subtitle: 'Where Community Meets Commerce', icon: 'home', href: '/', desc: "The BECCI homepage: opportunities, membership and the chamber's work." },
  { id: 'about', group: 'Go to', title: 'About BECCI', subtitle: 'Purpose, vision and governance', icon: 'info', keywords: 'vision mission governance', href: '/about', desc: 'Who BECCI is, why it exists and how it is run.' },
  { id: 'schemes', group: 'Go to', title: 'Government schemes', subtitle: 'Central and State schemes', icon: 'landmark', keywords: 'yojana subsidy', href: '/schemes', desc: CATEGORY_META.schemes.blurb },
  { id: 'membership', group: 'Go to', title: 'Membership', subtitle: 'Join the chamber', icon: 'user-plus', keywords: 'join member login', href: '/membership', desc: 'How to become a BECCI member and what membership includes.' },
  { id: 'member-login', group: 'Go to', title: 'Member login', subtitle: 'Sign in to the member portal', icon: 'users', keywords: 'login sign in member portal account', href: 'https://member.becci.in/sign-in', desc: 'Sign in to the BECCI member portal.' },
  { id: 'join', group: 'Go to', title: 'Join as a Member', subtitle: 'Register on the member portal', icon: 'user-plus', keywords: 'join register apply application membership signup', href: 'https://member.becci.in/register/details', desc: 'Start your BECCI membership application on the member portal.' },
  { id: 'events', group: 'Go to', title: 'Events', subtitle: 'Chamber events', icon: 'calendar', keywords: 'meetings programmes', href: '/events' },
  { id: 'biz-connect', group: 'Go to', title: 'Biz Connect', subtitle: 'Business networking', icon: 'handshake', keywords: 'network b2b', href: '/biz-connect' },
  { id: 'marketplace', group: 'Go to', title: 'Marketplace', subtitle: 'Member businesses', icon: 'store', keywords: 'shop buy sell', href: '/marketplace' },
  { id: 'wings', group: 'Go to', title: 'Women and Youth wings', subtitle: 'BECCI wings', icon: 'users', keywords: 'women youth', href: '/wings' },
  { id: 'knowledge', group: 'Go to', title: 'Knowledge', subtitle: 'Guides and resources', icon: 'book', keywords: 'learn guides', href: '/knowledge' },
  { id: 'contact', group: 'Go to', title: 'Contact', subtitle: 'Reach the BECCI team', icon: 'mail', keywords: 'email help', href: '/contact' },
  { id: 'tenders', group: 'Opportunities', title: CATEGORY_META.tenders.label, icon: 'building', keywords: 'bids procurement gem', href: CATEGORY_META.tenders.path, desc: CATEGORY_META.tenders.blurb },
  { id: 'jobs', group: 'Opportunities', title: CATEGORY_META.jobs.label, icon: 'briefcase', keywords: 'internship apprenticeship careers', href: CATEGORY_META.jobs.path, desc: CATEGORY_META.jobs.blurb },
  { id: 'scholarships', group: 'Opportunities', title: CATEGORY_META.scholarships.label, icon: 'cap', keywords: 'students education', href: CATEGORY_META.scholarships.path, desc: CATEGORY_META.scholarships.blurb },
  { id: 'finance', group: 'Opportunities', title: CATEGORY_META.finance.label, icon: 'wallet', keywords: 'loan credit grant subsidy', href: CATEGORY_META.finance.path, desc: CATEGORY_META.finance.blurb },
];

const LISTINGS: SearchItem[] = opportunities.map((o) => ({
  id: `o-${o.slug}`,
  group: o.categories.includes('schemes') ? 'Schemes' : 'Listings',
  title: o.title,
  subtitle: o.authority,
  icon: o.categories.includes('scholarships') ? 'cap' : o.categories.includes('finance') ? 'wallet' : 'file',
  keywords: `${o.slug} ${o.categories.join(' ')}`,
  href: o.scheme ? `/schemes/${o.slug}` : `/opportunities/${o.slug}`,
  desc: o.summary,
  details: [['Level', o.level], ['Where', o.geography.join(', ')], ['Last verified', o.lastVerified]],
}));

export const SEARCH_ITEMS: SearchItem[] = [...PAGES, ...LISTINGS];
