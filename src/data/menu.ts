// Main navigation: the client's 13 primary headers (Website_Navigation.docx, Dec 2026).
// Each header opens a full-width panel: groups on the left (title and one line), their links in rows on the right.
// Links point only to pages that exist today. Items with no page of their own yet go to the nearest existing page.

export type MenuLink = { label: string; href: string };
export type MenuGroup = { title: string; desc?: string; links: MenuLink[] };
export type MenuTab = { label: string; title: string; desc: string; href: string; icon: string; groups: MenuGroup[] };

const JOIN = 'https://member.becci.in/register/details';
const LOGIN = 'https://member.becci.in/sign-in';
const l = (label: string, href: string): MenuLink => ({ label, href });

export const menu: MenuTab[] = [
  { label: 'The Chamber', title: 'The Chamber', href: '/about', icon: 'community', desc: 'Institutional identity, purpose and mandate.',
    groups: [
      { title: 'About BECCI', desc: 'Who we are and why we exist', links: [l('About BECCI', '/about'), l('Vision & Mission', '/about#purpose'), l('Institutional Mandate', '/about#what'), l('Objectives & Areas of Work', '/about#what')] },
      { title: 'Our Work', desc: 'Story, people and partners', links: [l('The BECCI Story', '/about#journey'), l('Who We Serve', '/about#whom'), l('Our Approach & Impact', '/about#why'), l('Institutional Partnerships', '/partnerships')] },
    ] },
  { label: 'Leadership', title: 'Leadership', href: '/leadership', icon: 'leadership', desc: 'Institutional leadership, governance and organisational structure.',
    groups: [
      { title: 'National Leadership', desc: 'Founder and national office', links: [l('Founder & Chief Patron', '/about#founder'), l('National Office Bearers', '/leadership'), l('National Leadership', '/leadership')] },
      { title: 'State Leadership', desc: 'Leadership in every State', links: [l('State Presidents', '/leadership'), l('State Office Bearers', '/leadership'), l('State Leadership Teams', '/leadership')] },
      { title: 'Advisory & Governing Bodies', desc: 'Guidance and governance', links: [l('Advisory Council', '/leadership'), l('Central Governing Council', '/leadership'), l('State Governing Councils', '/leadership')] },
      { title: 'Committees & Wings', desc: 'Sectors, women and youth', links: [l('Sector Committees', '/wings'), l("Women's Wing", '/wings/women'), l('Youth Wing', '/wings/youth')] },
    ] },
  { label: 'Membership', title: 'Membership', href: '/membership', icon: 'membership', desc: 'Membership, privileges and participation in the BECCI ecosystem.',
    groups: [
      { title: 'Membership', desc: 'What membership gives you', links: [l('Membership Overview', '/membership'), l('Privileges & Benefits', '/membership#benefits'), l('Eligibility & Enrolment', '/membership#eligibility'), l('Member Directory', '/membership#directory')] },
      { title: 'Membership Categories', desc: 'Choose how you join', links: [l('Free BC/OBC Registration', '/membership#eligibility'), l('Affiliate Membership', '/membership#upgrade'), l('Associate Membership', '/membership#upgrade'), l('Digital Membership Passport', '/membership')] },
      { title: 'Fees & Policies', desc: 'Costs, renewal and rules', links: [l('Membership Fees & Renewal', '/membership-fees'), l('Membership Policies', '/membership-terms')] },
      { title: 'Get Started', desc: 'Join or sign in', links: [l('Join BECCI', JOIN), l('Upgrade Your Membership', '/membership#upgrade'), l('Member Login', LOGIN)] },
    ] },
  { label: 'Biz Connect', title: 'Biz Connect', href: '/biz-connect', icon: 'chapters', desc: 'Structured business networking and relationship-driven business development.',
    groups: [
      { title: 'Networking', desc: 'Meet and work with members', links: [l('About Biz Connect', '/biz-connect'), l('Business Networking', '/biz-connect'), l('Weekly Business Meetings', '/biz-connect'), l('One-to-One Meetings', '/biz-connect')] },
      { title: 'Business Exchange', desc: 'Turn connections into business', links: [l('Referrals & Recommendations', '/biz-connect'), l('Gives & Asks', '/biz-connect'), l('Business Offers & Requirements', '/biz-connect'), l('Chapter Networks', '/biz-connect')] },
      { title: 'Recognition', desc: 'Results that count', links: [l('Business Performance & Recognition', '/biz-connect'), l('Success Stories', '/success-stories')] },
    ] },
  { label: 'Marketplace', title: 'Marketplace', href: '/marketplace', icon: 'entrepreneur', desc: 'Business discovery, visibility and commercial connectivity.',
    groups: [
      { title: 'Directories', desc: 'Find member businesses', links: [l('Business Directory', '/marketplace'), l('Product Directory', '/marketplace'), l('Services Directory', '/marketplace')] },
      { title: 'Visibility', desc: 'Get your business seen', links: [l('Business Listings', '/marketplace'), l('Discover Enterprises', '/marketplace'), l('Promote Your Business', '/marketplace')] },
    ] },
  { label: 'Schemes', title: 'Schemes', href: '/schemes', icon: 'schemes', desc: 'Government assistance, financial support and enterprise incentives.',
    groups: [
      { title: 'By Government', desc: 'Central and State schemes', links: [l('Central Government Schemes', '/schemes?level=Central'), l('State Government Schemes', '/schemes?level=State')] },
      { title: 'By Support', desc: 'Money, incentives and skills', links: [l('Financial Assistance Schemes', '/schemes'), l('Subsidy & Incentive Schemes', '/schemes'), l('Entrepreneurship Development Schemes', '/schemes')] },
      { title: 'By Enterprise', desc: 'For artisans and MSMEs', links: [l('Artisan & Traditional Occupation Schemes', '/schemes'), l('MSME Support Schemes', '/schemes')] },
    ] },
  { label: 'Tenders', title: 'Tenders', href: '/opportunities/tenders', icon: 'tenders', desc: 'Government and institutional procurement opportunities.',
    groups: [
      { title: 'Government', desc: 'Central, State and GeM', links: [l('Central Government Tenders', '/opportunities/tenders'), l('State Government Tenders', '/opportunities/tenders'), l('GeM Procurement', '/opportunities/tenders')] },
      { title: 'Institutional', desc: 'PSUs, companies and institutions', links: [l('Public Sector Procurement', '/opportunities/tenders'), l('Corporate Tenders', '/opportunities/tenders'), l('Institutional Procurement', '/opportunities/tenders')] },
    ] },
  { label: 'Opportunities', title: 'Enterprise Opportunities', href: '/opportunities', icon: 'jobs', desc: 'Career, education, training and skill-development opportunities.',
    groups: [
      { title: 'Work', desc: 'Jobs and on-the-job learning', links: [l('Jobs & Employment', '/opportunities/jobs'), l('Internships', '/opportunities/jobs'), l('Apprenticeships', '/opportunities/jobs')] },
      { title: 'Learning', desc: 'Study, training and skills', links: [l('Scholarships', '/opportunities/scholarships'), l('Training Programmes', '/opportunities'), l('Skill Development Programmes', '/opportunities')] },
    ] },
  { label: 'Innovation', title: 'Innovation & Incubation', href: '/services', icon: 'sectors', desc: 'Transforming ideas into enterprises and enterprises into scalable businesses.',
    groups: [
      { title: 'Start', desc: 'From idea to enterprise', links: [l('Entrepreneurship Development', '/services'), l('Ideation & Business Concept', '/services'), l('Startup Support', '/services'), l('Incubation Programmes', '/services')] },
      { title: 'Build', desc: 'Mentors, products and technology', links: [l('Business Mentorship', '/services'), l('Prototype & Product Development', '/services'), l('Technology Adoption & Innovation', '/services')] },
      { title: 'Scale', desc: 'Grow and partner', links: [l('Enterprise Acceleration', '/services'), l('Producer Company Development', '/services'), l('Institutional & Academic Partnerships', '/partnerships')] },
    ] },
  { label: 'Business Services', title: 'Business Services', href: '/services', icon: 'services', desc: 'Professional, financial, technical and advisory services for enterprises.',
    groups: [
      { title: 'Finance & Credit', links: [l('Business Loans', '/services'), l('Institutional Finance', '/services'), l('Working Capital', '/services'), l('Credit Facilitation', '/services'), l('Financial Advisory', '/services')] },
      { title: 'Legal & Compliance', links: [l('Company Registration', '/services'), l('GST & Taxation', '/services'), l('Legal Advisory', '/services'), l('Regulatory Compliance', '/services'), l('Intellectual Property Rights', '/services')] },
      { title: 'Consultancy & Reports', links: [l('Business Planning & Strategy', '/services'), l('Management Consultancy', '/services'), l('Detailed Project Reports', '/services'), l('Feasibility Studies', '/services'), l('Financial Projections', '/services')] },
      { title: 'Insurance & Marketing', links: [l('Business Insurance', '/services'), l('Asset & Employee Insurance', '/services'), l('Branding', '/services'), l('Digital Marketing', '/services'), l('Market Development', '/services')] },
      { title: 'Professional & Technical', links: [l('Accounting & Bookkeeping', '/services'), l('Auditing', '/services'), l('Human Resources', '/services'), l('Technology Services', '/services'), l('Request a Service', '/services#service')] },
    ] },
  { label: 'Knowledge & Media', title: 'Knowledge & Media', href: '/knowledge', icon: 'knowledge', desc: 'Knowledge dissemination, enterprise intelligence and institutional communication.',
    groups: [
      { title: 'Knowledge & Insights', desc: 'Guides, research and updates', links: [l('Business Guides', '/knowledge'), l('Research & Reports', '/knowledge'), l('Enterprise Learning', '/knowledge'), l('MSME & Entrepreneurship Updates', '/knowledge')] },
      { title: 'Policy & Expertise', desc: 'Rules and expert views', links: [l('Government Policy Updates', '/knowledge'), l('Business Laws & Regulations', '/knowledge'), l('Expert Insights', '/knowledge'), l('Enterprise Impact Stories', '/success-stories')] },
      { title: 'Media Centre', desc: 'News from the chamber', links: [l('News', '/news'), l('Press Releases', '/news'), l('Media Coverage', '/news'), l('Institutional Announcements', '/news')] },
      { title: 'Gallery', desc: 'Photos, videos and publications', links: [l('Photo Gallery', '/news'), l('Video Gallery', '/news'), l('BECCI Publications', '/knowledge')] },
    ] },
  { label: 'Events', title: 'Events & Engagements', href: '/events', icon: 'events', desc: 'Institutional programmes, networking and collective participation.',
    groups: [
      { title: 'Calendar & Conferences', desc: 'National and State gatherings', links: [l('Event Calendar', '/events'), l('National Conferences', '/events'), l('State-Level Conferences', '/events'), l('Entrepreneur Conventions', '/events')] },
      { title: 'Learning & Networking', desc: 'Meet, learn and grow', links: [l('Business Networking Meetings', '/events'), l('Workshops & Seminars', '/events'), l('Training & Development', '/events'), l('Institutional Programmes', '/events')] },
      { title: 'Trade', desc: 'Buy and sell together', links: [l('Trade Meets', '/events'), l('Buyer–Seller Meets', '/events')] },
    ] },
  { label: 'Franchise', title: 'Franchise', href: '/franchise', icon: 'franchise', desc: 'Business ownership opportunities through structured franchise and enterprise models.',
    groups: [
      { title: 'Franchise Categories', desc: 'Proven business models', links: [l('Salon Franchise', '/franchise#fr-list'), l('Laundry Franchise', '/franchise#fr-list'), l('Pharmacy Franchise', '/franchise#fr-list'), l('Service Centre Franchise', '/franchise#fr-list')] },
      { title: 'Get Started', desc: 'Explore and enquire', links: [l('Other Franchise Opportunities', '/franchise'), l('Franchise Enquiry', '/contact'), l('Loans and Funding', '/opportunities/finance')] },
    ] },
];
