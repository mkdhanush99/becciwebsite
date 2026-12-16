// Main navigation: the client's 13 primary headers (Website_Navigation.docx, Dec 2026).
// Each header opens a full-width panel: groups on the left (title and one line), their links in rows on the right.
// Every link points to a real page: the section pages, or the topic pages in src/data/topics.ts.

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
      { title: 'National Leadership', desc: 'Founder and national office', links: [l('Founder & Chief Patron', '/about#founder'), l('National Office Bearers', '/leadership/national-office-bearers'), l('National Leadership', '/leadership/national-leadership')] },
      { title: 'State Leadership', desc: 'Leadership in every State', links: [l('State Presidents', '/leadership/state-presidents'), l('State Office Bearers', '/leadership/state-office-bearers'), l('State Leadership Teams', '/leadership/state-leadership-teams')] },
      { title: 'Advisory & Governing Bodies', desc: 'Guidance and governance', links: [l('Advisory Council', '/leadership/advisory-council'), l('Central Governing Council', '/leadership/central-governing-council'), l('State Governing Councils', '/leadership/state-governing-councils')] },
      { title: 'Committees & Wings', desc: 'Sectors, women and youth', links: [l('Sector Committees', '/wings'), l("Women's Wing", '/wings/women'), l('Youth Wing', '/wings/youth')] },
    ] },
  { label: 'Membership', title: 'Membership', href: '/membership', icon: 'membership', desc: 'Membership, privileges and participation in the BECCI ecosystem.',
    groups: [
      { title: 'Membership', desc: 'What membership gives you', links: [l('Membership Overview', '/membership'), l('Privileges & Benefits', '/membership#benefits'), l('Eligibility & Enrolment', '/membership#eligibility'), l('Member Directory', '/membership#directory')] },
      { title: 'Membership Categories', desc: 'Choose how you join', links: [l('Free BC/OBC Registration', '/membership/free-registration'), l('Affiliate Membership', '/membership/affiliate'), l('Associate Membership', '/membership/associate'), l('Digital Membership Passport', '/membership/digital-passport')] },
      { title: 'Fees & Policies', desc: 'Costs, renewal and rules', links: [l('Membership Fees & Renewal', '/membership-fees'), l('Membership Policies', '/membership-terms')] },
      { title: 'Get Started', desc: 'Join or sign in', links: [l('Join BECCI', JOIN), l('Upgrade Your Membership', '/membership#upgrade'), l('Member Login', LOGIN)] },
    ] },
  { label: 'Biz Connect', title: 'Biz Connect', href: '/biz-connect', icon: 'chapters', desc: 'Structured business networking and relationship-driven business development.',
    groups: [
      { title: 'Networking', desc: 'Meet and work with members', links: [l('About Biz Connect', '/biz-connect'), l('Business Networking', '/biz-connect/networking'), l('Weekly Business Meetings', '/biz-connect/weekly-meetings'), l('One-to-One Meetings', '/biz-connect/one-to-one')] },
      { title: 'Business Exchange', desc: 'Turn connections into business', links: [l('Referrals & Recommendations', '/biz-connect/referrals'), l('Gives & Asks', '/biz-connect/gives-asks'), l('Business Offers & Requirements', '/biz-connect/offers-requirements'), l('Chapter Networks', '/biz-connect/chapter-networks')] },
      { title: 'Recognition', desc: 'Results that count', links: [l('Business Performance & Recognition', '/biz-connect/performance'), l('Success Stories', '/success-stories')] },
    ] },
  { label: 'Marketplace', title: 'Marketplace', href: '/marketplace', icon: 'entrepreneur', desc: 'Business discovery, visibility and commercial connectivity.',
    groups: [
      { title: 'Directories', desc: 'Find member businesses', links: [l('Business Directory', '/marketplace/business-directory'), l('Product Directory', '/marketplace/product-directory'), l('Services Directory', '/marketplace/services-directory')] },
      { title: 'Visibility', desc: 'Get your business seen', links: [l('Business Listings', '/marketplace/listings'), l('Discover Enterprises', '/marketplace/discover'), l('Promote Your Business', '/marketplace/promote')] },
    ] },
  { label: 'Schemes', title: 'Schemes', href: '/schemes', icon: 'schemes', desc: 'Government assistance, financial support and enterprise incentives.',
    groups: [
      { title: 'By Government', desc: 'Central and State schemes', links: [l('Central Government Schemes', '/schemes?level=Central'), l('State Government Schemes', '/schemes?level=State')] },
      { title: 'By Support', desc: 'Money, incentives and skills', links: [l('Financial Assistance Schemes', '/schemes?purpose=Credit'), l('Subsidy & Incentive Schemes', '/schemes?purpose=Subsidy'), l('Entrepreneurship Development Schemes', '/schemes?purpose=Skills')] },
      { title: 'By Enterprise', desc: 'For artisans and MSMEs', links: [l('Artisan & Traditional Occupation Schemes', '/schemes?for=Artisans%20and%20craftspeople'), l('MSME Support Schemes', '/schemes?for=Entrepreneurs')] },
    ] },
  { label: 'Tenders', title: 'Tenders', href: '/tenders', icon: 'tenders', desc: 'Government and institutional procurement opportunities.',
    groups: [
      { title: 'Government', desc: 'Central, State and GeM', links: [l('Central Government Tenders', '/tenders/central'), l('State Government Tenders', '/tenders/state'), l('GeM Procurement', '/tenders/gem')] },
      { title: 'Institutional', desc: 'PSUs, companies and institutions', links: [l('Public Sector Procurement', '/tenders/public-sector'), l('Corporate Tenders', '/tenders/corporate'), l('Institutional Procurement', '/tenders/institutional')] },
    ] },
  { label: 'Opportunities', title: 'Enterprise Opportunities', href: '/opportunities', icon: 'jobs', desc: 'Career, education, training and skill-development opportunities.',
    groups: [
      { title: 'Work', desc: 'Jobs and on-the-job learning', links: [l('Jobs & Employment', '/opportunities/jobs'), l('Internships', '/enterprise-opportunities/internships'), l('Apprenticeships', '/enterprise-opportunities/apprenticeships')] },
      { title: 'Learning', desc: 'Study, training and skills', links: [l('Scholarships', '/opportunities/scholarships'), l('Training Programmes', '/enterprise-opportunities/training'), l('Skill Development Programmes', '/enterprise-opportunities/skill-development')] },
    ] },
  { label: 'Innovation', title: 'Innovation & Incubation', href: '/innovation', icon: 'sectors', desc: 'Transforming ideas into enterprises and enterprises into scalable businesses.',
    groups: [
      { title: 'Start', desc: 'From idea to enterprise', links: [l('Entrepreneurship Development', '/innovation/entrepreneurship'), l('Ideation & Business Concept', '/innovation/ideation'), l('Startup Support', '/innovation/startup-support'), l('Incubation Programmes', '/innovation/incubation')] },
      { title: 'Build', desc: 'Mentors, products and technology', links: [l('Business Mentorship', '/innovation/mentorship'), l('Prototype & Product Development', '/innovation/prototype'), l('Technology Adoption & Innovation', '/innovation/technology')] },
      { title: 'Scale', desc: 'Grow and partner', links: [l('Enterprise Acceleration', '/innovation/acceleration'), l('Producer Company Development', '/innovation/producer-companies'), l('Institutional & Academic Partnerships', '/innovation/partnerships')] },
    ] },
  { label: 'Business Services', title: 'Business Services', href: '/services', icon: 'services', desc: 'Professional, financial, technical and advisory services for enterprises.',
    groups: [
      { title: 'Finance & Credit', links: [l('Business Loans', '/services/finance-credit'), l('Institutional Finance', '/services/finance-credit'), l('Working Capital', '/services/finance-credit'), l('Credit Facilitation', '/services/finance-credit'), l('Financial Advisory', '/services/finance-credit')] },
      { title: 'Legal & Compliance', links: [l('Company Registration', '/services/legal-compliance'), l('GST & Taxation', '/services/legal-compliance'), l('Legal Advisory', '/services/legal-compliance'), l('Regulatory Compliance', '/services/legal-compliance'), l('Intellectual Property Rights', '/services/legal-compliance')] },
      { title: 'Consultancy & Reports', links: [l('Business Planning & Strategy', '/services/consultancy'), l('Management Consultancy', '/services/consultancy'), l('Detailed Project Reports', '/services/project-reports'), l('Feasibility Studies', '/services/project-reports'), l('Financial Projections', '/services/project-reports')] },
      { title: 'Insurance & Marketing', links: [l('Business Insurance', '/services/insurance'), l('Asset & Employee Insurance', '/services/insurance'), l('Branding', '/services/marketing'), l('Digital Marketing', '/services/marketing'), l('Market Development', '/services/marketing')] },
      { title: 'Professional & Technical', links: [l('Accounting & Bookkeeping', '/services/professional-technical'), l('Auditing', '/services/professional-technical'), l('Human Resources', '/services/professional-technical'), l('Technology Services', '/services/professional-technical'), l('Request a Service', '/services#service')] },
    ] },
  { label: 'Knowledge & Media', title: 'Knowledge & Media', href: '/knowledge', icon: 'knowledge', desc: 'Knowledge dissemination, enterprise intelligence and institutional communication.',
    groups: [
      { title: 'Knowledge & Insights', desc: 'Guides, research and updates', links: [l('Business Guides', '/knowledge?topic=How-to%20guides'), l('Research & Reports', '/knowledge/research-reports'), l('Enterprise Learning', '/knowledge/enterprise-learning'), l('MSME & Entrepreneurship Updates', '/knowledge/msme-updates')] },
      { title: 'Policy & Expertise', desc: 'Rules and expert views', links: [l('Government Policy Updates', '/knowledge/policy-updates'), l('Business Laws & Regulations', '/knowledge/laws-regulations'), l('Expert Insights', '/knowledge/expert-insights'), l('Enterprise Impact Stories', '/success-stories')] },
      { title: 'Media Centre', desc: 'News from the chamber', links: [l('News', '/news'), l('Press Releases', '/media/press-releases'), l('Media Coverage', '/media/coverage'), l('Institutional Announcements', '/media/announcements')] },
      { title: 'Gallery', desc: 'Photos, videos and publications', links: [l('Photo Gallery', '/media/photos'), l('Video Gallery', '/media/videos'), l('BECCI Publications', '/knowledge/publications')] },
    ] },
  { label: 'Events', title: 'Events & Engagements', href: '/events', icon: 'events', desc: 'Institutional programmes, networking and collective participation.',
    groups: [
      { title: 'Calendar & Conferences', desc: 'National and State gatherings', links: [l('Event Calendar', '/events'), l('National Conferences', '/engagements/national-conferences'), l('State-Level Conferences', '/engagements/state-conferences'), l('Entrepreneur Conventions', '/engagements/conventions')] },
      { title: 'Learning & Networking', desc: 'Meet, learn and grow', links: [l('Business Networking Meetings', '/engagements/networking-meetings'), l('Workshops & Seminars', '/engagements/workshops-seminars'), l('Training & Development', '/engagements/training'), l('Institutional Programmes', '/engagements/institutional-programmes')] },
      { title: 'Trade', desc: 'Buy and sell together', links: [l('Trade Meets', '/engagements/trade-meets'), l('Buyer–Seller Meets', '/engagements/buyer-seller-meets')] },
    ] },
  { label: 'Franchise', title: 'Franchise', href: '/franchise', icon: 'franchise', desc: 'Business ownership opportunities through structured franchise and enterprise models.',
    groups: [
      { title: 'Franchise Categories', desc: 'Proven business models', links: [l('Salon Franchise', '/franchise/salon'), l('Laundry Franchise', '/franchise/laundry'), l('Pharmacy Franchise', '/franchise/pharmacy'), l('Service Centre Franchise', '/franchise/service-centre')] },
      { title: 'Get Started', desc: 'Explore and enquire', links: [l('Other Franchise Opportunities', '/franchise/other'), l('Franchise Enquiry', '/contact'), l('Loans and Funding', '/opportunities/finance')] },
    ] },
];
