// ============================================================================
// IT Serve Global — single source of truth for company facts, navigation,
// services, industries, clients and partners.
// Facts here come from the live site (audited 11 Dec 2026); see
// docs/content-verification-report.md before changing anything.
// ============================================================================

export const SITE = {
  // Canonical origin used for <link rel=canonical>, Open Graph, JSON-LD and sitemap.xml.
  // GO-LIVE CHECK: the live HTTPS certificate is invalid (self-signed, expired 2018).
  // Install a valid certificate before launch, or change this to 'http://www.itserveglobal.com/'.
  url: 'https://www.itserveglobal.com/',
  name: 'IT Serve Global',
  legalName: 'IT Serve Global Pvt. Ltd.',
  short: 'ITSG',
  phone: '+91 40-39999700',
  phoneTel: '+914039999700',
  emailInfo: 'info@itserveglobal.com',
  emailSupport: 'support@itserveglobal.com',
  address: {
    lines: ['1st Floor, Ramky Grandiose', 'Sy. No: 136/2&4, Gachibowli', 'Hyderabad – 500032'],
    street: '1st Floor, Ramky Grandiose, Sy. No: 136/2&4, Gachibowli',
    locality: 'Hyderabad',
    postalCode: '500032',
    country: 'IN',
  },
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.297861712626!2d78.36359831448729!3d17.445451988043892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93c1bebfdb61%3A0x20261759b77355b1!2sIT+Serve+Global+Pvt.+Ltd.!5e0!3m2!1sen!2sin!4v1477485414761',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=IT+Serve+Global+Pvt.+Ltd.+Ramky+Grandiose+Gachibowli+Hyderabad',
};

// ---------------------------------------------------------------------------
// Claims that need company confirmation before publication.
// Set to true ONLY after the business has confirmed the claim is current.
// ---------------------------------------------------------------------------
export const CLAIMS = {
  // Live site says "ISO 27001:2013 Certified Company". ISO/IEC 27001:2013 was
  // withdrawn; certificates had to transition to 27001:2022 by 31 Oct 2025.
  // Publish only with a current certificate; update the wording below.
  isoCertification: false,
  isoLabel: 'ISO/IEC 27001 certified',
};

export const SERVICES = [
  {
    slug: 'custom-software-development', href: 'custom-software-development.html',
    title: 'Custom Software Development', short: 'Custom Software', icon: 'code', phase: 'Build',
    img: 'svc-custom',
    summary: 'Tailor-made applications shaped around your needs, budget, schedule and existing infrastructure.',
  },
  {
    slug: 'mobile-application-development', href: 'mobile-application-development.html',
    title: 'Mobile Application Development', short: 'Mobile Apps', icon: 'smartphone', phase: 'Build',
    img: 'svc-mobile',
    summary: 'Compelling, user-friendly enterprise mobile applications for iOS, Android and Windows.',
  },
  {
    slug: 'outsourced-product-development', href: 'outsourced-product-development.html',
    title: 'Outsourced Product Development', short: 'Product Development', icon: 'layers', phase: 'Build',
    img: 'svc-opd',
    summary: 'Complete products, or the parts you need, engineered for start-ups and established ISVs.',
  },
  {
    slug: 'software-maintenance-services', href: 'software-maintenance-services.html',
    title: 'Software Maintenance Services', short: 'Maintenance & Support', icon: 'activity', phase: 'Run',
    img: 'svc-maintenance',
    summary: '24x7 application tracking, incident and problem management, and release support.',
  },
  {
    slug: 'reengineering-migration', href: 'reengineering-migration.html',
    title: 'Reengineering and Migration', short: 'Reengineering & Migration', icon: 'refresh', phase: 'Modernise',
    img: 'svc-reengineering',
    summary: 'Reengineer every module of an application and move it to cloud, mobile and web platforms.',
  },
  {
    slug: 'software-qa-testing', href: 'software-qa-testing.html',
    title: 'Software QA and Testing', short: 'QA & Testing', icon: 'check-circle', phase: 'Assure',
    img: 'svc-qa',
    summary: 'A rigorous quality structure with test strategy, design, planning and clear reporting.',
  },
];

export const INDUSTRIES = [
  { id: 'egovernance', title: 'eGovernance', icon: 'landmark', img: 'ind-egovernance',
    line: 'Custom software for the smooth, transparent delivery of public services.' },
  { id: 'automobiles', title: 'Automobiles', icon: 'car', img: 'ind-automobiles',
    line: 'ERP, CRM and supply-chain applications that are simple to set up and integrate.' },
  { id: 'healthcare', title: 'Healthcare', icon: 'heart-pulse', img: 'ind-healthcare',
    line: 'Practice management, health records, imaging and order-entry applications.' },
  { id: 'infrastructure', title: 'Infrastructure', icon: 'building', img: 'ind-infrastructure',
    line: 'Technology infrastructure management aligned to business objectives.' },
  { id: 'mining', title: 'Mining', icon: 'mountain', img: 'ind-mining',
    line: 'Planning, engineering and data applications for the mine and its infrastructure.' },
  { id: 'power-generation-transmission', title: 'Power Generation & Transmission', icon: 'zap', img: 'ind-power',
    line: 'Lifecycle applications from design and conception to everyday operations.' },
];

// Clients exactly as listed on the live /clients.html page.
export const CLIENTS = [
  { name: 'APTS', full: 'Andhra Pradesh Technology Services', url: 'http://www.apts.gov.in/', label: 'apts.gov.in', sector: 'State technology services' },
  { name: 'eSeva', full: 'eSeva', url: 'http://esevaonline.ap.gov.in/', label: 'esevaonline.ap.gov.in', sector: 'Citizen services' },
  { name: 'MeeSeva', full: 'MeeSeva – Andhra Pradesh', url: 'http://www.eseva.ap.gov.in/', label: 'eseva.ap.gov.in', sector: 'Citizen services' },
  { name: 'MeeSeva', full: 'MeeSeva – Telangana', url: 'http://164.100.132.157/', label: '164.100.132.157', sector: 'Citizen services' },
  { name: 'NISG', full: 'NISG', url: 'http://www.nisg.org/', label: 'nisg.org', sector: 'e-Government' },
];

// Partners exactly as listed on the live /partners.html page.
export const PARTNERS = [
  { name: 'Ceragon Networks', focus: 'Wireless backhaul',
    text: 'A global player in the design and manufacture of high-capacity communication systems for wireless backhaul, providing High Capacity Microwave Ethernet and TDM Wireless to service providers and private businesses under the FibeAir and Evolution brands.' },
  { name: 'Cambridge Technology Enterprises', focus: 'Cloud solutions',
    text: 'A front runner in the design, development and management of cloud-based solutions for ISVs.' },
  { name: 'eCentric Solutions Pvt Ltd', focus: 'Government IT',
    text: 'Grew from a specialist in software development and support into an end-to-end IT solutions provider for the Government of India.' },
  { name: 'Vupadhi Techno Services', focus: 'eProcurement & eGovernance',
    text: 'A tech start-up building products in the area of eProcurement and eGovernance.' },
  { name: 'Nokia Siemens Networks', focus: 'Telecom infrastructure',
    text: 'The Finnish telecom major that moved away from handset manufacturing, bought Motorola’s wireless network equipment division and focused on mobile broadband equipment and infrastructure, competing worldwide in telecom infrastructure.' },
  { name: 'Raminfo', focus: 'eSeva architecture',
    text: 'The technology partner behind the design and maintenance of the centralised architecture of the eSeva services.' },
];

export const COMPANY_LINKS = [
  { href: 'about-us.html', title: 'About ITSG', icon: 'compass', text: 'Who we are and what we stand for' },
  { href: 'teamITSG.html', title: 'Team ITSG', icon: 'users', text: 'The closely knit core team' },
  { href: 'clients.html', title: 'Clients', icon: 'landmark', text: 'Public-sector programmes we serve' },
  { href: 'partners.html', title: 'Partners', icon: 'handshake', text: 'Technology and business partners' },
  { href: 'careers.html', title: 'Careers', icon: 'briefcase', text: 'Build your career with us' },
];

export const NAV = [
  { label: 'Services', key: 'services', mega: 'services' },
  { label: 'Industries', key: 'industries', mega: 'industries' },
  { label: 'Company', key: 'company', mega: 'company' },
  { label: 'Clients', key: 'clients', href: 'clients.html' },
];

export const GROUP = {
  services: new Set(['services.html', ...SERVICES.map((s) => s.href)]),
  industries: new Set(['industry.html']),
  company: new Set(['about-us.html', 'teamITSG.html', 'careers.html', 'partners.html']),
  clients: new Set(['clients.html']),
};
