/**
 * Single source of truth for brand, contact and navigation data.
 * Swap these values to re-skin the site for a different business.
 */

export const siteConfig = {
  name: "NorthStar Electric & Solar",
  shortName: "NorthStar",
  legalName: "NorthStar Electric & Solar, LLC",
  tagline: "Licensed electricians. Certified solar installers.",
  description:
    "NorthStar Electric & Solar designs, installs and services electrical systems, solar arrays, battery storage and EV charging for homes and businesses. Licensed, bonded, insured — and backed by a 25-year workmanship warranty.",
  url: "https://www.northstarelectric.com",
  locale: "en-US",
  phone: "(888) 555-0142",
  phoneHref: "tel:+18885550142",
  emergencyPhone: "(888) 555-0199",
  emergencyPhoneHref: "tel:+18885550199",
  email: "hello@northstarelectric.com",
  emailHref: "mailto:hello@northstarelectric.com",
  address: {
    street: "1420 Liberty Avenue, Suite 300",
    city: "Austin",
    state: "TX",
    zip: "78701",
    country: "US",
  },
  geo: { latitude: 30.2672, longitude: -97.7431 },
  hours: [
    { days: "Monday – Friday", time: "7:00 AM – 7:00 PM" },
    { days: "Saturday", time: "8:00 AM – 4:00 PM" },
    { days: "Sunday", time: "Emergency service only" },
  ],
  openingHoursSpec: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "19:00" },
    { days: ["Saturday"], opens: "08:00", closes: "16:00" },
  ],
  licenses: [
    "TX Master Electrician #MEL-38241",
    "TECL #31102",
    "NABCEP PV Installation Professional",
  ],
  socials: [
    { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
    { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
    { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
    { label: "YouTube", href: "https://youtube.com", icon: "youtube" },
  ],
  serviceAreas: [
    "Austin",
    "Round Rock",
    "Cedar Park",
    "Georgetown",
    "San Marcos",
    "Pflugerville",
    "Leander",
    "Kyle",
    "Buda",
    "Lakeway",
  ],
} as const;

export const fullAddress = `${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.state} ${siteConfig.address.zip}`;

export type NavChild = {
  label: string;
  href: string;
  description: string;
  icon: string;
};

export type NavItem = {
  label: string;
  href: string;
  /** Mega-menu columns, rendered on desktop and as an accordion on mobile. */
  children?: NavChild[];
  featured?: {
    eyebrow: string;
    title: string;
    body: string;
    href: string;
    cta: string;
  };
};

export const mainNav: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Residential Electrical",
        href: "/services/residential-electrical",
        description: "Rewiring, panels, lighting and safe modern circuits.",
        icon: "plug",
      },
      {
        label: "Solar Panel Systems",
        href: "/services/solar-panel-systems",
        description: "Roof and ground arrays engineered for your usage.",
        icon: "sun",
      },
      {
        label: "Battery Storage",
        href: "/services/battery-storage",
        description: "Keep the lights on when the grid goes down.",
        icon: "battery",
      },
      {
        label: "EV Charger Installation",
        href: "/services/ev-charger-installation",
        description: "Level 2 home chargers and commercial charging bays.",
        icon: "ev",
      },
      {
        label: "Panel & Service Upgrades",
        href: "/services/panel-upgrades",
        description: "200A and 400A upgrades for electrified homes.",
        icon: "gauge",
      },
      {
        label: "Generators & Backup Power",
        href: "/services/generators-backup-power",
        description: "Standby generators sized, installed and serviced.",
        icon: "zap",
      },
      {
        label: "Commercial & Industrial",
        href: "/services/commercial-industrial",
        description: "Fit-outs, three-phase distribution and maintenance.",
        icon: "building",
      },
      {
        label: "Safety Inspections & Testing",
        href: "/services/safety-inspections",
        description: "Thermal scans, compliance reports and remediation.",
        icon: "shield",
      },
    ],
    featured: {
      eyebrow: "24/7 Emergency",
      title: "Power out? We answer in under 60 seconds.",
      body: "A licensed electrician is dispatched to most Central Texas addresses within two hours — nights, weekends and holidays included.",
      href: "/contact",
      cta: "Call the emergency line",
    },
  },
  {
    label: "Products",
    href: "/products",
    children: [
      {
        label: "Solar Panels",
        href: "/products?category=solar-panels",
        description: "Tier-1 modules from 400W to 460W.",
        icon: "sun",
      },
      {
        label: "Inverters",
        href: "/products?category=inverters",
        description: "String, hybrid and microinverter platforms.",
        icon: "cpu",
      },
      {
        label: "Batteries",
        href: "/products?category=batteries",
        description: "10–40 kWh stackable home storage.",
        icon: "battery",
      },
      {
        label: "EV Chargers",
        href: "/products?category=ev-chargers",
        description: "Level 2 hardwired and plug-in units.",
        icon: "ev",
      },
      {
        label: "Heat Pumps & HVAC",
        href: "/products?category=heat-pumps",
        description: "High-SEER systems that pair with solar.",
        icon: "thermometer",
      },
      {
        label: "Panels & Switchgear",
        href: "/products?category=switchgear",
        description: "Smart load centers and surge protection.",
        icon: "gauge",
      },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = [
  {
    title: "Services",
    links: [
      { label: "Residential Electrical", href: "/services/residential-electrical" },
      { label: "Solar Panel Systems", href: "/services/solar-panel-systems" },
      { label: "Battery Storage", href: "/services/battery-storage" },
      { label: "EV Charger Installation", href: "/services/ev-charger-installation" },
      { label: "Panel & Service Upgrades", href: "/services/panel-upgrades" },
      { label: "Commercial & Industrial", href: "/services/commercial-industrial" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Our projects", href: "/projects" },
      { label: "Equipment we install", href: "/products" },
      { label: "Frequently asked questions", href: "/faq" },
      { label: "Request a quote", href: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "24/7 emergency line", href: siteConfig.emergencyPhoneHref },
      { label: "Warranty & service claims", href: "/contact?topic=warranty" },
      { label: "Financing options", href: "/faq#financing" },
      { label: "Service areas", href: "/about#service-areas" },
    ],
  },
];
