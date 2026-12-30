// Main navigation: the ten approved primary headers and their subheadings, in the order of the client's
// Final Header document (BECCI Website Information Architecture, v1.0, 30 Dec 2026).
// `also` lists other paths that mark a tab as current.
// Each header opens a full-width panel: groups on the left (title and one line), their links in rows on the right.
// Every link points to a real page: the section pages, or the topic pages in src/data/topics.ts.

export type MenuLink = { label: string; href: string };
export type MenuGroup = { title: string; desc?: string; links: MenuLink[] };
export type MenuTab = { label: string; title: string; desc: string; href: string; also?: string[]; icon: string; groups: MenuGroup[] };

const l = (label: string, href: string): MenuLink => ({ label, href });

export const menu: MenuTab[] = [
  { label: 'The Chamber', title: 'The Chamber', href: '/about', also: ['/leadership', '/wings', '/partnerships'], icon: 'community', desc: 'Identity, mandate, leadership, governance and structure.',
    groups: [
      { title: 'Who We Are', desc: 'Identity and purpose', links: [l('About BECCI', '/about'), l('Vision & Mission', '/about#purpose'), l('Objectives & Areas of Work', '/about#what')] },
      { title: 'Leadership & Governance', desc: 'People and how BECCI is run', links: [l('Founder & Leadership', '/leadership'), l('Governance Framework', '/leadership/governance-framework'), l('Organisational Structure', '/leadership/organisational-structure')] },
      { title: 'Partnerships', desc: 'Institutions we work with', links: [l('Institutional Partnerships', '/partnerships')] },
    ] },
  { label: 'Member Directory', title: 'Member Directory', href: '/membership', also: ['/membership-fees', '/membership-terms'], icon: 'membership', desc: 'Find members, and see categories, benefits and how to join.',
    groups: [
      { title: 'Find Members', desc: 'Search registered members', links: [l('Find a Member', '/membership/find-a-member'), l('Member Profiles & Digital Passport', '/membership/digital-passport')] },
      { title: 'Membership', desc: 'Categories, benefits and joining', links: [l('Membership Categories', '/membership/categories'), l('Membership Privileges & Benefits', '/membership#benefits'), l('Join BECCI – Eligibility & Enrolment', '/membership#eligibility')] },
      { title: 'Fees & Policies', desc: 'Costs, renewal and rules', links: [l('Membership Fees & Renewal', '/membership-fees'), l('Membership Policies', '/membership-terms')] },
    ] },
  { label: 'Biz Connect', title: 'Biz Connect', href: '/biz-connect', icon: 'chapters', desc: 'Chapter-based business networking for business owners.',
    groups: [
      { title: 'About', desc: 'The networking model', links: [l('About Biz Connect', '/biz-connect'), l('How Biz Connect Works', '/biz-connect/how-it-works'), l('Benefits of Biz Connect', '/biz-connect/benefits')] },
      { title: 'Join a Chapter', desc: 'Eligibility and open categories', links: [l('Eligibility, Membership & Admission', '/biz-connect/eligibility'), l('Explore Chapters & Category Availability', '/biz-connect/chapters')] },
    ] },
  { label: 'Marketplace', title: 'Marketplace', href: '/marketplace', icon: 'entrepreneur', desc: 'Discover businesses, products and services.',
    groups: [
      { title: 'Explore', desc: 'Businesses, products, services', links: [l('Explore Marketplace', '/marketplace'), l('Businesses', '/marketplace/business-directory'), l('Products', '/marketplace/product-directory'), l('Services', '/marketplace/services-directory')] },
      { title: 'List Your Business', desc: 'Plans, rules and promotion', links: [l('Promote Your Business', '/marketplace/promote'), l('Listing Plans & Benefits', '/marketplace/listing-plans'), l('Marketplace Policies', '/marketplace/policies')] },
    ] },
  { label: 'Schemes', title: 'Schemes', href: '/schemes', icon: 'schemes', desc: 'Central and State Government schemes, open to every visitor.',
    groups: [
      { title: 'By Government', desc: 'Central and State', links: [l('Explore All Schemes', '/schemes'), l('Central Government Schemes', '/schemes?level=Central'), l('State Government Schemes', '/schemes?level=State')] },
      { title: 'By Purpose', desc: 'Money, incentives and skills', links: [l('Financial Assistance Schemes', '/schemes?purpose=Credit'), l('Subsidy & Incentive Schemes', '/schemes?purpose=Subsidy'), l('Entrepreneurship & MSME Development Schemes', '/schemes?purpose=Skills'), l('Artisan & Traditional Occupation Schemes', '/schemes?for=Artisans%20and%20craftspeople')] },
    ] },
  { label: 'Tenders', title: 'Tenders', href: '/tenders', also: ['/opportunities/tenders'], icon: 'tenders', desc: 'Public and private procurement opportunities.',
    groups: [
      { title: 'Government', desc: 'Central, State and GeM', links: [l('Explore All Tenders', '/opportunities/tenders'), l('Central Government Tenders', '/tenders/central'), l('State Government Tenders', '/tenders/state'), l('GeM Procurement Opportunities', '/tenders/gem')] },
      { title: 'PSU, Private & Institutional', desc: 'Beyond government departments', links: [l('Public Sector Undertaking (PSU) Tenders', '/tenders/public-sector'), l('Corporate & Private Sector Tenders', '/tenders/corporate'), l('Institutional & Other Procurement Opportunities', '/tenders/institutional')] },
    ] },
  { label: 'Opportunities', title: 'Opportunities', href: '/opportunities', also: ['/enterprise-opportunities'], icon: 'jobs', desc: 'Jobs, internships, scholarships, training and skills.',
    groups: [
      { title: 'Work', desc: 'Jobs and on-the-job learning', links: [l('Explore All Opportunities', '/opportunities'), l('Jobs & Employment', '/opportunities/jobs'), l('Internships', '/enterprise-opportunities/internships'), l('Apprenticeships', '/enterprise-opportunities/apprenticeships')] },
      { title: 'Learning', desc: 'Study, training and skills', links: [l('Scholarships', '/opportunities/scholarships'), l('Training Programmes', '/enterprise-opportunities/training'), l('Skill Development Programmes', '/enterprise-opportunities/skill-development')] },
    ] },
  { label: 'Business Services', title: 'Business Services', href: '/services', also: ['/franchise'], icon: 'services', desc: 'Banking, professional and business-support services, and free member tools.',
    groups: [
      { title: 'Finance & Compliance', desc: 'Money, law and tax', links: [l('Explore Business Services', '/services'), l('Banking & Financial Services', '/services/finance-credit'), l('Legal & Compliance', '/services/legal-compliance'), l('Accounting & Taxation', '/services/accounting-taxation')] },
      { title: 'Advisory & Growth', desc: 'Plans, cover and marketing', links: [l('Business Consultancy', '/services/consultancy'), l('Project Reports & Feasibility Studies', '/services/project-reports'), l('Insurance & Risk Management', '/services/insurance'), l('Marketing, Branding & Digital Services', '/services/marketing')] },
      { title: 'Franchise & Tools', desc: 'Business models and free tools', links: [l('Franchise Opportunities', '/franchise'), l('Business Tools & Digital Solutions', '/services/business-tools')] },
    ] },
  { label: 'Knowledge & Media', title: 'Knowledge & Media', href: '/knowledge', also: ['/innovation', '/media', '/news', '/success-stories'], icon: 'knowledge', desc: 'Knowledge, learning, research, stories, news and media.',
    groups: [
      { title: 'Knowledge', desc: 'Guides and research', links: [l('Knowledge Centre', '/knowledge'), l('Business Guides & Resources', '/knowledge?topic=How-to%20guides'), l('Research & Reports', '/knowledge/research-reports')] },
      { title: 'Innovation & Learning', desc: 'Start, build and learn', links: [l('Innovation & Entrepreneurship', '/innovation'), l('Startup & Incubation', '/innovation/startup-incubation'), l('Training & Learning Resources', '/knowledge/enterprise-learning')] },
      { title: 'Stories & Media', desc: 'Stories, news and gallery', links: [l('Enterprise Stories & Success Stories', '/success-stories'), l('News & Press Releases', '/news'), l('Media Gallery – Photos & Videos', '/media/gallery')] },
    ] },
  { label: 'Events & Engagements', title: 'Events & Engagements', href: '/events', also: ['/engagements'], icon: 'events', desc: 'Conferences, networking meetings, workshops and trade meets.',
    groups: [
      { title: 'Calendar & Conferences', desc: 'National and State gatherings', links: [l('Event Calendar', '/events'), l('National Conferences', '/engagements/national-conferences'), l('State-Level Conferences', '/engagements/state-conferences'), l('Biz Connect Networking Meetings', '/engagements/networking-meetings')] },
      { title: 'Programmes & Trade', desc: 'Learn, train and trade', links: [l('Workshops & Seminars', '/engagements/workshops-seminars'), l('Training & Development Programmes', '/engagements/training'), l('Trade Meets & Buyer–Seller Meets', '/engagements/trade-meets'), l('Entrepreneur Conventions & Institutional Programmes', '/engagements/conventions')] },
    ] },
];
