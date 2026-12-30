// Pages for the menu items that had no page of their own (client navigation document, Dec 2026; page outlines from
// the Final Header document v1.0, 30 Dec 2026).
// One template renders them all (src/pages/[...topic].astro). Every page states plainly what exists today:
// nothing here claims a programme, person, listing or partner that BECCI has not published.
// The section outlines are the "internal page headings" from the client's document.
import { portals, type Portal } from './opportunities';

export type Status = 'planned' | 'awaiting' | 'live';
export type TopicLink = { label: string; href: string };
export interface Section {
  key: string; base: string; name: string; tone: 'ivory' | 'ice' | 'sky' | 'cyan'; icon: string;
  status: Status; note: string; statusText: string; outline: [string, string][]; /** Browser and search title of the section page. */ seoTitle?: string;
  related: TopicLink[]; cta: TopicLink; intro: string;
}
export interface Topic {
  section: string; slug: string; title: string; lede: string; /** Browser and search title, when the heading alone is too short. */ seoTitle?: string; portals?: Portal[]; links?: TopicLink[];
  /** The subheadings the client's header document (Final Header document, v1.0) lists for this page. */
  outline?: string[];
  /** Overrides the section's status for this page. */
  status?: Status; note?: string; statusText?: string; cta?: TopicLink;
}

const JOIN = 'https://member.becci.in/register/details';
const P = (...names: string[]) => portals.filter((p) => names.some((n) => p.name.startsWith(n)));

export const sections: Section[] = [
  { key: 'leadership', base: '/leadership', name: 'The Chamber', tone: 'ice', icon: 'leadership', status: 'awaiting', note: 'Profiles coming',
    intro: 'Institutional identity, leadership, governance and organisational structure.',
    statusText: 'Names and profiles are published only after BECCI approves them and each person consents. Until then this page explains the role.',
    outline: [['Leadership Profiles', 'Photograph, name, designation and a short introduction for each person.'], ['Roles & Responsibilities', 'What this body is accountable for.'], ['Organisational Structure', 'Where it sits in BECCI and who it works with.'], ['Governance Framework', 'How decisions are taken and recorded.'], ['Activities & Initiatives', 'What it has done and is working on.']],
    related: [{ label: 'Leadership & Governance', href: '/leadership' }, { label: 'Founder & Chief Patron', href: '/about#founder' }, { label: "Women's Wing", href: '/wings/women' }, { label: 'Youth Wing', href: '/wings/youth' }],
    cta: { label: 'Contact the BECCI office', href: '/contact' } },
  { key: 'membership', base: '/membership', name: 'Membership', tone: 'cyan', icon: 'membership', status: 'live', note: 'Membership',
    intro: 'Membership, privileges and participation in the BECCI ecosystem.',
    statusText: 'Registration is open on the BECCI member portal. Fees for paid categories are confirmed on the Membership Fees page before you pay anything.',
    outline: [['Who it is for', 'Who can choose this option.'], ['What you get', 'The privileges that come with it.'], ['How to join or move up', 'The steps on the member portal.'], ['Fees & renewal', 'What it costs and when it renews, once confirmed.']],
    related: [{ label: 'Membership overview', href: '/membership' }, { label: 'Who can join', href: '/membership#eligibility' }, { label: 'Membership fees', href: '/membership-fees' }, { label: 'Membership terms', href: '/membership-terms' }],
    cta: { label: 'Join BECCI', href: JOIN } },
  { key: 'biz-connect', base: '/biz-connect', name: 'Biz Connect', tone: 'ivory', icon: 'chapters', status: 'planned', note: 'Coming later',
    intro: 'Structured business networking and relationship-driven business development.',
    statusText: 'Biz Connect is a members-only service that will launch with the member portal. There is nothing to sign up for on this website today.',
    outline: [['Member Business Profiles', 'Who is in the room and what they do.'], ['Weekly Meeting Format', 'How a meeting runs, start to finish.'], ['Referral Exchange', 'How members pass business to one another.'], ['One-to-One Meeting Records', 'Notes from member meetings.'], ['Business Generated', 'The value of referrals that turned into business.'], ['Chapter Performance', 'How each chapter is doing.'], ['Member Recognition', 'Members who made the most difference.']],
    related: [{ label: 'About Biz Connect', href: '/biz-connect' }, { label: 'Success stories', href: '/success-stories' }, { label: 'Membership', href: '/membership' }],
    cta: { label: 'Join BECCI', href: JOIN } },
  { key: 'marketplace', base: '/marketplace', name: 'Marketplace', tone: 'ice', icon: 'sectors', status: 'planned', note: 'Coming later',
    intro: 'Business discovery, visibility and commercial connectivity.',
    statusText: 'The Marketplace is a members-only service that will launch with the member portal. No businesses are listed on this website yet.',
    outline: [['Explore Businesses', 'Browse member enterprises by sector and place.'], ['Find Products & Services', 'Search what members make and offer.'], ['Business Profile', 'Each listing’s details and verification.'], ['Business Description', 'What the business does, in its own words.'], ['Contact & Enquiry', 'Send an enquiry to the business.'], ['Business Listing Guidelines', 'The rules every listing follows.']],
    related: [{ label: 'About the Marketplace', href: '/marketplace' }, { label: 'Member directory', href: '/membership#directory' }, { label: 'Business services', href: '/services' }],
    cta: { label: 'Join BECCI', href: JOIN } },
  { key: 'tenders', base: '/tenders', name: 'Tenders', tone: 'sky', icon: 'tenders', status: 'live', note: 'Official portals',
    intro: 'Government and institutional procurement opportunities.',
    statusText: 'BECCI does not yet receive an authorised tender feed, so no individual tenders are listed. The official portals below open the issuing site directly.',
    outline: [['Tender Overview', 'What is being bought.'], ['Issuing Authority', 'Who issued it.'], ['Tender Eligibility', 'Who may bid.'], ['Estimated Value', 'The published value, where stated.'], ['Important Dates', 'Opening and closing dates.'], ['Required Documents', 'What to submit.'], ['Application & Bid Submission', 'How to bid.'], ['Official Tender Link', 'The tender on the issuing portal.']],
    related: [{ label: 'Tender finder', href: '/opportunities/tenders' }, { label: 'How we check listings', href: '/opportunities/about-data' }, { label: 'All opportunities', href: '/opportunities' }],
    cta: { label: 'Open the tender finder', href: '/opportunities/tenders' } },
  { key: 'enterprise-opportunities', base: '/enterprise-opportunities', name: 'Opportunities', seoTitle: 'Internships, Apprenticeships & Training', tone: 'sky', icon: 'jobs', status: 'live', note: 'Official portals',
    intro: 'Career, education, training and skill-development opportunities.',
    statusText: 'BECCI does not yet receive an authorised feed for openings, so no individual openings are listed. The official portals below are checked by BECCI.',
    outline: [['Opportunity Overview', 'What is on offer.'], ['Who Can Apply', 'Who it is for.'], ['Eligibility Criteria', 'The conditions to meet.'], ['Benefits', 'What you receive.'], ['Important Dates', 'When to apply.'], ['Application Procedure', 'The steps to apply.'], ['Official Application Link', 'Where to apply.']],
    related: [{ label: 'Jobs & internships', href: '/opportunities/jobs' }, { label: 'Scholarships', href: '/opportunities/scholarships' }, { label: 'All opportunities', href: '/opportunities' }],
    cta: { label: 'Open the opportunity finder', href: '/opportunities' } },
  { key: 'innovation', base: '/innovation', name: 'Innovation & Incubation', tone: 'cyan', icon: 'sectors', status: 'planned', note: 'Being planned',
    intro: 'Transforming ideas into enterprises and enterprises into scalable businesses.',
    statusText: 'BECCI is planning this programme. No incubation programme, mentor or partner institution has been announced yet. Tell us what you need and it shapes what comes first.',
    outline: [['From Idea to Enterprise', 'The path from an idea to a running business.'], ['Identify Business Opportunities', 'Spotting a real need worth serving.'], ['Validate Your Business Concept', 'Testing the idea before spending on it.'], ['Develop Your Business Model', 'How the business will earn.'], ['Incubation & Mentorship', 'Support in the early months.'], ['Prototype Development', 'Making a first version.'], ['Technology & Product Innovation', 'Using technology to do better.'], ['Enterprise Acceleration', 'Growing faster once it works.'], ['Scale Your Business', 'New markets and more capacity.'], ['Innovation Partnerships', 'Institutions that can help.']],
    related: [{ label: 'Startup India Seed Fund (scheme)', href: '/schemes?q=seed' }, { label: 'Loans and funding', href: '/opportunities/finance' }, { label: 'Business services', href: '/services' }, { label: 'Partner with BECCI', href: '/partnerships' }],
    cta: { label: 'Tell us what you need', href: '/services#service' } },
  { key: 'services', base: '/services', name: 'Business Services', tone: 'cyan', icon: 'services', status: 'planned', note: 'Providers not confirmed',
    intro: 'Professional, financial, technical and advisory services for enterprises.',
    statusText: 'No service provider has been confirmed yet, so nothing below is on offer today. Most services will be delivered by banks, insurers, chartered accountants and other professionals, with BECCI connecting members to them.',
    outline: [['Professional Support for Your Enterprise', 'How BECCI connects you with help.'], ['Find a Business Expert', 'Professionals by area.'], ['Available Services', 'What can be arranged now.'], ['Request a Service', 'Tell BECCI what you need.'], ['Become a Service Provider', 'For professionals who want to help members.'], ['Business Development Service Providers', 'Listed providers, each named with BECCI’s role.']],
    related: [{ label: 'All business services', href: '/services' }, { label: 'Request a service', href: '/services#service' }, { label: 'Become a service provider', href: '/partnerships' }],
    cta: { label: 'Request a service', href: '/services#service' } },
  { key: 'knowledge', base: '/knowledge', name: 'Knowledge & Media', tone: 'ice', icon: 'knowledge', status: 'awaiting', note: 'Awaiting publication',
    intro: 'Knowledge, learning, research, publications and media.',
    statusText: 'BECCI has not published material in this category yet. It will appear here first, each item with its date and source.',
    outline: [['Latest Knowledge Resources', 'The newest material first.'], ['Learn to Start a Business', 'First steps for new founders.'], ['Manage & Grow Your Enterprise', 'Running and growing a business.'], ['Understand Government Schemes', 'Schemes explained simply.'], ['Research & Publications', 'Reports and BECCI publications.']],
    related: [{ label: 'Knowledge Centre', href: '/knowledge' }, { label: 'Government schemes, explained', href: '/schemes' }, { label: 'News Desk', href: '/news' }],
    cta: { label: 'Open the Knowledge Centre', href: '/knowledge' } },
  { key: 'media', base: '/media', name: 'Media Centre', tone: 'ivory', icon: 'news', status: 'awaiting', note: 'Awaiting publication',
    intro: 'News, press and media from the chamber.',
    statusText: 'BECCI has not published anything in this category yet. Items will appear here first, each with its date.',
    outline: [['BECCI in the News', 'Coverage of the chamber in the press.'], ['Featured Videos', 'Talks, events and interviews.'], ['Enterprise Stories', 'Members and what they built.']],
    related: [{ label: 'News Desk', href: '/news' }, { label: 'Success stories', href: '/success-stories' }, { label: 'Event calendar', href: '/events' }],
    cta: { label: 'Media enquiries: contact BECCI', href: '/contact' } },
  { key: 'engagements', base: '/engagements', name: 'Events & Engagements', tone: 'sky', icon: 'events', status: 'awaiting', note: 'No dates announced',
    intro: 'Institutional programmes, networking and collective participation.',
    statusText: 'BECCI has not announced any events of this kind yet. Dates appear on the event calendar first, with the venue and how to register.',
    outline: [['Upcoming Events', 'What is next, with dates.'], ['Event Details', 'Venue, speakers and agenda.'], ['Event Registration', 'How to take part.'], ['Event Highlights', 'What happened.'], ['Photo & Video Coverage', 'Pictures and recordings.'], ['Event Reports', 'Outcomes and follow-up.'], ['Past Events', 'Everything held before.']],
    related: [{ label: 'Event calendar', href: '/events' }, { label: 'News Desk', href: '/news' }, { label: 'Contact', href: '/contact' }],
    cta: { label: 'Ask BECCI about upcoming events', href: '/contact' } },
  { key: 'franchise', base: '/franchise', name: 'Franchise', tone: 'ice', icon: 'franchise', status: 'awaiting', note: 'No listings yet',
    intro: 'Business ownership opportunities through structured franchise and enterprise models.',
    statusText: 'No franchise in this category has been listed with BECCI yet. Each listing will follow the structure below so you can compare like with like.',
    outline: [['Business Model Overview', 'How the business works.'], ['Brand & Business Concept', 'The brand and what it offers.'], ['Investment Requirement', 'What it costs to start.'], ['Infrastructure & Setup', 'Space and fit-out needed.'], ['Equipment & Technology', 'What you need to run it.'], ['Licences & Registrations', 'Permissions required.'], ['Operational Requirements', 'Staff and day-to-day running.'], ['Revenue Model', 'How it earns.'], ['Expected Business Potential', 'What the brand states, with its basis.'], ['Training & Operational Support', 'Help from the franchisor.'], ['Franchise Enquiry', 'How to ask about it.']],
    related: [{ label: 'All franchise opportunities', href: '/franchise' }, { label: 'Loans and funding', href: '/opportunities/finance' }, { label: 'Offer a franchise', href: '/franchise#fr-list' }],
    cta: { label: 'Enquire about franchises', href: '/contact' } },
];

const t = (section: string, slug: string, title: string, lede: string, extra: Partial<Topic> = {}): Topic => ({ section, slug, title, lede, ...extra });

export const topics: Topic[] = [
  // The Chamber (Final Header document v1.0)
  t('leadership', 'governance-framework', 'Governance Framework', 'How BECCI is governed: its constitution, principles, responsibilities, procedures, elections and council powers.', { outline: ['Constitutional Framework', 'Governance Principles', 'Governance Responsibilities', 'Governing Procedures', 'Election and Nomination Framework', 'Council Powers and Functions', 'Governance Policies and Documents'] }),
  t('leadership', 'organisational-structure', 'Organisational Structure', 'One organisational tree, from the national level to districts, wings and committees. Each person has one profile, linked wherever they appear.', { outline: ['National Level: National Office Bearers, Central Governing Council and its members, National Committees, National Advisory Council and members', 'State Level: State Leadership, State Governing Councils and their members, State Committees, State Advisory Members', 'District Level: District Leadership, District Chapters, District Office Bearers, District Committees', "Wings: Women's Wing, Youth Wing, other special wings", 'Sectoral & Special Committees: Artisan and Traditional Enterprise, MSME and Manufacturing, Trade and Commerce, Professional Services, and others'], links: [{ label: "Women's Wing", href: '/wings/women' }, { label: 'Youth Wing', href: '/wings/youth' }] }),
  // Leadership
  t('leadership', 'national-office-bearers', 'National Office Bearers', 'The office bearers who run the chamber nationally and are accountable for it as a whole.'),
  t('leadership', 'national-leadership', 'National Leadership', 'The national leadership that sets BECCI’s direction.'),
  t('leadership', 'state-presidents', 'State Presidents', 'The presidents who lead BECCI’s work in each State.'),
  t('leadership', 'state-office-bearers', 'State Office Bearers', 'The office bearers who support each State president.'),
  t('leadership', 'state-leadership-teams', 'State Leadership Teams', 'The teams that lead BECCI in each State and support its district and city chapters.'),
  t('leadership', 'advisory-council', 'Advisory Council', 'Experienced people from business, finance, public service and other fields who guide the chamber.'),
  t('leadership', 'central-governing-council', 'Central Governing Council', 'The council that governs the chamber at the national level.'),
  t('leadership', 'state-governing-councils', 'State Governing Councils', 'The councils that govern the chamber in each State.'),
  // Membership
  t('membership', 'find-a-member', 'Find a Member', 'Search registered BECCI members by name, profession, business name or category, and filter by membership category, State, district and sector.', { status: 'planned', note: 'Coming with the member portal', statusText: 'The Member Directory opens once members have published their profiles on the member portal. Only details a member chooses to show will appear.', outline: ['Search All Members', 'Browse All Registered Members', 'Search by Name', 'Search by Profession', 'Search by Business Name', 'Search by Business Category', 'Filter by Membership Category', 'Filter by State', 'Filter by District', 'Filter by Sector or Industry'] }),
  t('membership', 'categories', 'Membership Categories', 'Four ways to be part of BECCI: Free, Affiliate, Associate and Biz Connect membership.', { outline: ['Free Membership', 'Affiliate Membership', 'Associate Membership', 'Biz Connect Membership'], links: [{ label: 'Free Membership', href: '/membership/free-registration' }, { label: 'Affiliate Membership', href: '/membership/affiliate' }, { label: 'Associate Membership', href: '/membership/associate' }, { label: 'Biz Connect Membership', href: '/biz-connect/eligibility' }, { label: 'Membership fees', href: '/membership-fees' }] }),
  t('membership', 'free-registration', 'Free BC/OBC Registration', 'Registration for entrepreneurs, professionals and aspiring founders from the Central OBC list or a State BC/OBC list, at no cost.', { links: [{ label: 'Check who can join', href: '/membership#eligibility' }] }),
  t('membership', 'affiliate', 'Affiliate Membership', 'A paid category at ₹999 a year, which registered members can move up to from their account on the member portal.', { links: [{ label: 'Upgrading your membership', href: '/membership#upgrade' }] }),
  t('membership', 'associate', 'Associate Membership', 'A paid category at ₹9,999 for life plus ₹500 a year renewal, which registered members can move up to from the member portal.', { links: [{ label: 'Upgrading your membership', href: '/membership#upgrade' }] }),
  t('membership', 'digital-passport', 'Member Profiles & Digital Passport', 'Every member gets a Digital Business Passport on the member portal: one link, a QR code and a PDF to share with customers.', { links: [{ label: 'Sign in to see your passport', href: 'https://member.becci.in/sign-in' }] }),
  // Biz Connect
  t('biz-connect', 'how-it-works', 'How Biz Connect Works', 'Chapters with one member per business category, weekly meetings, one-to-one networking and referrals, run through the Biz Connect app.', { outline: ['Business Networking Model', 'Business Category Representation', 'Weekly Meeting Concept', 'One-to-One Networking', 'Business Exchange and Referrals', 'Role of the Native App'] }),
  t('biz-connect', 'benefits', 'Benefits of Biz Connect', 'What structured, chapter-based networking gives a business owner.', { outline: ['Structured Business Networking', 'Business Referrals and Opportunities', 'Professional Relationships', 'Business Visibility', 'Business Development', 'Knowledge Sharing', 'Business Growth Opportunities'] }),
  t('biz-connect', 'eligibility', 'Eligibility, Membership & Admission', 'Biz Connect is for existing business owners. Registered BECCI members apply, or join by invitation, subject to a vacancy in their business category.', { outline: ['Existing Business Owner Eligibility', 'Application by Registered BECCI Members', 'Invitation-Based Admission', 'Business Category Availability', 'Chapter Admission Process', 'Annual Membership', 'Membership Renewal and Expiry'] }),
  t('biz-connect', 'chapters', 'Explore Chapters & Category Availability', 'Logged-in members search by city and business category to see every chapter where that category is vacant, then apply.', { outline: ['Search by City', 'Select Business Category', 'View All Matching Chapters', 'View Available Business Categories', 'View Total Chapter Membership', 'Compare Chapter Strength', 'Apply to Join a Chapter'], cta: { label: 'Sign in to search chapters', href: 'https://member.becci.in/sign-in' } }),
  t('biz-connect', 'networking', 'Business Networking', 'Members meeting regularly to make introductions and pass on business.'),
  t('biz-connect', 'weekly-meetings', 'Weekly Business Meetings', 'A fixed weekly meeting where members present their business and exchange referrals.'),
  t('biz-connect', 'one-to-one', 'One-to-One Meetings', 'Short meetings between two members to understand each other’s business.'),
  t('biz-connect', 'referrals', 'Referrals & Recommendations', 'Members recommending one another to customers and suppliers, with each referral tracked.'),
  t('biz-connect', 'gives-asks', 'Gives & Asks', 'What each member can offer the group, and what they are looking for.'),
  t('biz-connect', 'offers-requirements', 'Business Offers & Requirements', 'Members posting what they sell and what they need to buy.'),
  t('biz-connect', 'chapter-networks', 'Chapter Networks', 'Biz Connect groups organised by State, district and city.'),
  t('biz-connect', 'performance', 'Business Performance & Recognition', 'The business generated through Biz Connect, and the members who made it happen.'),
  // Marketplace
  t('marketplace', 'business-directory', 'Businesses', 'Business listings and profiles, by category, industry and location. Every business has one main profile, with its products and services linked to it.', { outline: ['Business Listings', 'Business Profiles', 'Business Categories', 'Industry-Wise Businesses', 'Location-Wise Businesses'] }),
  t('marketplace', 'product-directory', 'Products', 'Products offered by approved businesses, each linked to its business profile.', { outline: ['All Products', 'Product Categories', 'Products by Industry', 'Products by Location'] }),
  t('marketplace', 'services-directory', 'Services', 'Professional and business services offered by approved businesses.', { outline: ['All Services', 'Professional Services', 'Business Services Offered by Companies', 'Services by Category', 'Services by Location'], seoTitle: 'Services in the BECCI Marketplace' }),
  t('marketplace', 'listings', 'Business Listings', 'How a member business appears in the Marketplace, and the rules every listing follows.'),
  t('marketplace', 'discover', 'Discover Enterprises', 'Browse member enterprises by sector and place.'),
  t('marketplace', 'promote', 'Promote Your Business', 'Submit a business listing with its products and services, or promote a listing you already have.', { outline: ['Submit a Business Listing', 'Submit Products', 'Submit Services', 'Upgrade or Promote a Listing', 'Listing Application Status'] }),
  t('marketplace', 'listing-plans', 'Listing Plans & Benefits', 'Associate and Biz Connect members get one free business profile. Affiliate members, free registered members and non-member businesses list on a paid plan.', { outline: ['Free Listing Eligibility', 'Associate Membership Listing Benefits', 'Biz Connect Membership Listing Benefits', 'Paid Listing Plans', 'Featured and Promotional Listings', 'Listing Renewal'] }),
  t('marketplace', 'policies', 'Marketplace Policies', 'Every business completes Know Your Business (KYB) verification and is approved before it is published, whether the listing is free or paid.', { outline: ['Listing Eligibility', 'KYB Verification and Approval', 'Listing Approval and Verification', 'Content and Advertising Guidelines', 'Prohibited Listings', 'Listing Fees and Refund Policy', 'Renewal, Suspension and Removal Policy'] }),
  // Tenders
  t('tenders', 'central', 'Central Government Tenders', 'Tenders issued by ministries and departments of the Government of India.', { portals: P('Central Public Procurement Portal') }),
  t('tenders', 'state', 'State Government Tenders', 'Tenders issued by State governments, starting with Telangana and Andhra Pradesh.', { portals: P('Telangana eProcurement', 'Andhra Pradesh eProcurement') }),
  t('tenders', 'gem', 'GeM Procurement Opportunities', 'Buying by government buyers through the Government e-Marketplace.', { portals: P('Government e-Marketplace') }),
  t('tenders', 'public-sector', 'Public Sector Undertaking (PSU) Tenders', 'Purchases by public sector undertakings, most of which publish on the central portal or GeM.', { portals: P('Central Public Procurement Portal', 'Government e-Marketplace') }),
  t('tenders', 'corporate', 'Corporate & Private Sector Tenders', 'Purchase requests and tenders from companies and private-sector buyers.'),
  t('tenders', 'institutional', 'Institutional & Other Procurement Opportunities', 'Purchases by universities, hospitals, trusts and other institutions.'),
  // Enterprise opportunities
  t('enterprise-opportunities', 'internships', 'Internships', 'Short work placements with companies and government bodies.', { portals: P('PM Internship Scheme') }),
  t('enterprise-opportunities', 'apprenticeships', 'Apprenticeships', 'Paid on-the-job training under the Apprentices Act.', { portals: P('Apprenticeship India') }),
  t('enterprise-opportunities', 'training', 'Training Programmes', 'Programmes that teach the skills to start or run a business.', { links: [{ label: 'Schemes with skills training', href: '/schemes?purpose=Skills' }] }),
  t('enterprise-opportunities', 'skill-development', 'Skill Development Programmes', 'Government and institutional programmes that build job and trade skills.', { portals: P('National Career Service'), links: [{ label: 'Schemes with skills training', href: '/schemes?purpose=Skills' }] }),
  // Innovation
  t('innovation', 'startup-incubation', 'Startup & Incubation', 'Support for new ventures: startup help, incubation and early-stage guidance.', { portals: P('Startup India Seed Fund') }),
  t('innovation', 'entrepreneurship', 'Entrepreneurship Development', 'Helping people take the first step from employment or study to running a business.'),
  t('innovation', 'ideation', 'Ideation & Business Concept Development', 'Turning an idea into a clear business concept.'),
  t('innovation', 'startup-support', 'Startup Support', 'Help for new ventures in their first months.', { portals: P('Startup India Seed Fund') }),
  t('innovation', 'incubation', 'Incubation Programmes', 'Space, guidance and services for early-stage businesses.'),
  t('innovation', 'mentorship', 'Business Mentorship', 'Experienced people guiding founders through decisions.'),
  t('innovation', 'prototype', 'Prototype & Product Development', 'Making and testing a first version of a product.'),
  t('innovation', 'technology', 'Technology Adoption & Innovation', 'Using technology to make, sell or run the business better.'),
  t('innovation', 'acceleration', 'Enterprise Acceleration', 'Support for businesses that work and are ready to grow faster.'),
  t('innovation', 'producer-companies', 'Producer Company Development', 'Helping producers come together as a company to buy, process and sell jointly.'),
  t('innovation', 'partnerships', 'Institutional & Academic Partnerships', 'Working with colleges, research bodies and institutions on innovation.', { links: [{ label: 'Partner with BECCI', href: '/partnerships' }] }),
  // Business services
  t('services', 'finance-credit', 'Banking & Financial Services', 'Bank accounts, personal and business loans, credit cards and other banking products, for individual members and business owners.', { outline: ['Bank Account Opening', 'Personal Loans', 'Business Loans', 'Credit Cards', 'Other Banking Products and Services'], portals: P('PM Mudra Yojana', 'Stand-Up India', 'CGTMSE'), links: [{ label: 'Loans and funding finder', href: '/opportunities/finance' }] }),
  t('services', 'legal-compliance', 'Legal & Compliance', 'Company registration, GST and taxation, legal advisory, regulatory compliance and intellectual property rights.'),
  t('services', 'consultancy', 'Business Consultancy', 'Business planning, strategy, management consultancy and business development advice.'),
  t('services', 'project-reports', 'Project Reports & Feasibility Studies', 'Detailed and bankable project reports, feasibility studies and financial projections.'),
  t('services', 'insurance', 'Insurance & Risk Management', 'Business, asset and employee insurance, and managing business risk.'),
  t('services', 'marketing', 'Marketing, Branding & Digital Services', 'Branding, digital marketing, business promotion and digital services.'),
  t('services', 'accounting-taxation', 'Accounting & Taxation', 'Accounting, bookkeeping, GST and income tax filing, and audit support.'),
  t('services', 'business-tools', 'Business Tools & Digital Solutions', 'Free online quotation and invoice generation for every registered member, on the BECCI website or app.', { status: 'live', note: 'Free for members', statusText: 'Quotations and invoices are free for Free, Affiliate, Associate and Biz Connect members. You prepare and share your own documents; BECCI provides the tool and does not issue them on your behalf.', outline: ['Online Quotation Generation', 'Online Invoice Generation', 'Create Quotations through BECCI Website or App', 'Create Invoices through BECCI Website or App', 'Share Quotations and Invoices with Customers or Requesters', 'Download Documents in PDF or Image Format'], cta: { label: 'Sign in to create a quotation or invoice', href: 'https://member.becci.in/sign-in' }, links: [{ label: 'Join BECCI free', href: JOIN }] }),
  t('services', 'professional-technical', 'Professional & Technical Services', 'Accounting and bookkeeping, auditing, human resources and technology services.'),
  // Knowledge
  t('knowledge', 'research-reports', 'Research & Reports', 'Research on Bahujan enterprise, MSMEs and the sectors members work in.'),
  t('knowledge', 'enterprise-learning', 'Training & Learning Resources', 'Courses, lessons and material on starting, managing and growing a business.'),
  t('knowledge', 'msme-updates', 'MSME & Entrepreneurship Updates', 'Changes that affect small businesses and founders.'),
  t('knowledge', 'policy-updates', 'Government Policy Updates', 'New and changed government policies that matter to members.'),
  t('knowledge', 'laws-regulations', 'Business Laws & Regulations', 'The rules businesses must follow, explained simply.'),
  t('knowledge', 'expert-insights', 'Expert Insights', 'Views from experienced professionals and business leaders.'),
  t('knowledge', 'publications', 'BECCI Publications', 'Reports, newsletters and documents published by BECCI.'),
  // Media
  t('media', 'press-releases', 'Press Releases', 'Official statements issued by BECCI.'),
  t('media', 'coverage', 'Media Coverage', 'BECCI in newspapers, television and online media.'),
  t('media', 'gallery', 'Media Gallery – Photos & Videos', 'Photographs and videos from BECCI events and programmes.'),
  t('media', 'photos', 'Photo Gallery', 'Photographs from BECCI events and programmes.'),
  t('media', 'videos', 'Video Gallery', 'Recordings of BECCI events, talks and interviews.'),
  t('media', 'announcements', 'Institutional Announcements', 'Formal announcements from the chamber.', { links: [{ label: 'News Desk', href: '/news' }] }),
  // Events
  t('engagements', 'national-conferences', 'National Conferences', 'National gatherings of members, leaders and partners.'),
  t('engagements', 'state-conferences', 'State-Level Conferences', 'Conferences held in each State.'),
  t('engagements', 'networking-meetings', 'Biz Connect Networking Meetings', 'Public Biz Connect meeting schedules, venues and how visitors can take part. Members’ own chapter work stays in the Biz Connect app.'),
  t('engagements', 'workshops-seminars', 'Workshops & Seminars', 'Practical sessions and talks on finance, registration, marketing and skills.'),
  t('engagements', 'training', 'Training & Development Programmes', 'Structured programmes that build business skills.'),
  t('engagements', 'trade-meets', 'Trade Meets & Buyer–Seller Meets', 'Gatherings where members meet traders, suppliers and buyers in their sector.'),
  t('engagements', 'buyer-seller-meets', 'Buyer–Seller Meets', 'Events that bring buyers face to face with member businesses.'),
  t('engagements', 'conventions', 'Entrepreneur Conventions & Institutional Programmes', 'Large gatherings of entrepreneurs, and programmes BECCI runs with government departments and institutions.'),
  t('engagements', 'institutional-programmes', 'Institutional Programmes', 'Programmes BECCI runs with government departments and institutions.'),
  // Franchise
  t('franchise', 'salon', 'Salon Franchise', 'Hair and beauty salons run under an established brand.'),
  t('franchise', 'laundry', 'Laundry Franchise', 'Laundry and dry-cleaning outlets run under an established brand.'),
  t('franchise', 'pharmacy', 'Pharmacy Franchise', 'Retail pharmacies run under an established brand. A licensed pharmacist is required by law.'),
  t('franchise', 'service-centre', 'Service Centre Franchise', 'Repair and service centres for vehicles, appliances or devices.'),
  t('franchise', 'other', 'Other Franchise Opportunities', 'Franchise models in other sectors.'),
];

export const sectionOf = (key: string) => sections.find((s) => s.key === key)!;
export const topicHref = (tp: Topic) => `${sectionOf(tp.section).base}/${tp.slug}`;
