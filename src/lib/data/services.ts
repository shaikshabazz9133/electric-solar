export type Service = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  icon: string;
  category: "Electrical" | "Solar & Storage" | "Commercial";
  heroStat: { value: string; label: string };
  highlights: string[];
  scope: { title: string; body: string; icon: string }[];
  process: { title: string; body: string }[];
  faqs: { question: string; answer: string }[];
  priceFrom: string;
  turnaround: string;
  image: string;
};

export const services: Service[] = [
  {
    slug: "residential-electrical",
    title: "Residential Electrical",
    short: "Rewiring, lighting, circuits and safe modern power for your home.",
    summary:
      "From a single stubborn outlet to a whole-home rewire, our licensed electricians bring older houses up to current NEC code and make new builds effortless to live in.",
    icon: "plug",
    category: "Electrical",
    heroStat: { value: "4,100+", label: "homes serviced" },
    highlights: [
      "Whole-home rewiring and knob-and-tube replacement",
      "Recessed, accent and landscape lighting design",
      "Dedicated circuits for kitchens, offices and workshops",
      "Smart switches, dimmers and home automation wiring",
      "GFCI / AFCI protection and surge suppression",
    ],
    scope: [
      {
        title: "Diagnostics that actually find the fault",
        body: "Thermal imaging and circuit tracing locate the real problem instead of replacing parts until something works.",
        icon: "activity",
      },
      {
        title: "Code-correct, inspection-ready work",
        body: "Every circuit is labelled, torqued to spec and documented so your next inspection or appraisal is painless.",
        icon: "clipboard",
      },
      {
        title: "Clean, respectful installs",
        body: "Drop cloths, boot covers and a tidy jobsite. We patch what we cut and haul away what we remove.",
        icon: "sparkles",
      },
    ],
    process: [
      { title: "Walkthrough", body: "We map your existing circuits and listen to what is actually frustrating you." },
      { title: "Fixed-price scope", body: "A written quote with line items — no allowances, no surprise change orders." },
      { title: "Install", body: "Licensed electricians, permits pulled, and daily updates while we are on site." },
      { title: "Sign-off", body: "Photo documentation, panel schedule and a 25-year workmanship warranty." },
    ],
    faqs: [
      {
        question: "How do I know if my home needs rewiring?",
        answer:
          "Recurring breaker trips, warm faceplates, two-prong outlets, cloth or aluminium conductors, and any panel older than 40 years are all strong signals. Our safety inspection gives you a circuit-by-circuit report so you can plan the work in stages if you prefer.",
      },
      {
        question: "Do you pull permits?",
        answer:
          "Always. Permits and inspections are included in the quoted price for every job that requires them, and we schedule the inspection on your behalf.",
      },
      {
        question: "Can you work around my family's schedule?",
        answer:
          "Yes. We stage rewires room by room so you keep power where you need it, and we can work evenings or weekends at no premium for planned projects.",
      },
    ],
    priceFrom: "$189 service call",
    turnaround: "Next-day booking",
    image: "/images/service-residential.svg",
  },
  {
    slug: "solar-panel-systems",
    title: "Solar Panel Systems",
    short: "Roof and ground-mount arrays engineered around your real usage.",
    summary:
      "We design solar around twelve months of your actual consumption data, not a sales average — then install it with the same crew that engineered it.",
    icon: "sun",
    category: "Solar & Storage",
    heroStat: { value: "38 MW", label: "installed to date" },
    highlights: [
      "Shade analysis and production modelling before you sign",
      "Tier-1 modules with 25-year product and performance warranties",
      "Rail-less mounting with flashed, watertight roof penetrations",
      "Utility interconnection and net-metering paperwork handled",
      "Monitoring app with per-panel production data",
    ],
    scope: [
      {
        title: "Engineered, not estimated",
        body: "Satellite modelling plus an on-roof survey produces a kWh forecast we put in writing and guarantee.",
        icon: "ruler",
      },
      {
        title: "Roof-first installation",
        body: "Our installers are roofers too. Every penetration is flashed and sealed, and your roof warranty stays intact.",
        icon: "shield",
      },
      {
        title: "Incentives, filed for you",
        body: "Federal tax credit documentation, utility rebates and interconnection applications are all handled in-house.",
        icon: "receipt",
      },
    ],
    process: [
      { title: "Energy audit", body: "We pull 12 months of interval data from your utility to size the array honestly." },
      { title: "Design review", body: "You see the layout, the production model and the payback before anything is ordered." },
      { title: "Permit & install", body: "Most residential systems are installed in one to two days once permits clear." },
      { title: "Commissioning", body: "Utility sign-off, monitoring set-up and a walkthrough of your new production data." },
    ],
    faqs: [
      {
        question: "How long until the system pays for itself?",
        answer:
          "Most Central Texas homes we install reach break-even in six to nine years, and the equipment is warranted for twenty-five. Your design proposal shows the payback maths with conservative rate-escalation assumptions.",
      },
      {
        question: "What happens on cloudy days?",
        answer:
          "Production drops but rarely stops — modern modules still generate meaningful power in diffuse light. Your system stays grid-connected, so any shortfall is drawn from the utility automatically.",
      },
      {
        question: "Will solar work with my roof?",
        answer:
          "Composition shingle, standing-seam metal, tile and flat commercial roofs are all supported. If your roof has fewer than five years left, we will tell you before you spend money on solar.",
      },
    ],
    priceFrom: "Free design & quote",
    turnaround: "3–5 weeks to power-on",
    image: "/images/service-solar.svg",
  },
  {
    slug: "battery-storage",
    title: "Battery Storage",
    short: "Keep the lights, fridge and Wi-Fi on when the grid goes down.",
    summary:
      "Stackable home batteries that carry your essential loads through an outage, shave peak-rate consumption, and pair with any solar array — new or existing.",
    icon: "battery",
    category: "Solar & Storage",
    heroStat: { value: "12 hrs", label: "typical backup" },
    highlights: [
      "Whole-home or essential-loads backup configurations",
      "Automatic transfer in under 20 milliseconds",
      "Time-of-use arbitrage to cut peak-rate charges",
      "Stackable 10–40 kWh capacity you can grow later",
      "Retrofits onto existing solar from any installer",
    ],
    scope: [
      {
        title: "Load study first",
        body: "We measure what you actually run during an outage so you buy the capacity you need — not a shelf-stock package.",
        icon: "linechart",
      },
      {
        title: "Seamless changeover",
        body: "Automatic transfer switching means your router never reboots and your fridge never warms up.",
        icon: "power",
      },
      {
        title: "Smarter every month",
        body: "Rate-aware charging schedules keep the battery full before storms and discharge it during peak pricing.",
        icon: "timer",
      },
    ],
    process: [
      { title: "Load study", body: "A week of circuit-level monitoring shows exactly what needs to stay alive." },
      { title: "Sizing", body: "We model outage duration against capacity so the trade-offs are explicit." },
      { title: "Install", body: "Battery, gateway and backup sub-panel installed in a single day on most homes." },
      { title: "Outage drill", body: "We simulate a grid failure with you present so you know exactly what happens." },
    ],
    faqs: [
      {
        question: "Can I add a battery to solar I already own?",
        answer:
          "In most cases, yes. AC-coupled batteries retrofit alongside almost any existing inverter. We verify compatibility during the site survey before you commit.",
      },
      {
        question: "How long will a battery run my house?",
        answer:
          "A 13.5 kWh battery typically carries essential loads — fridge, lighting, internet, a few outlets — for around 12 hours, or two to three days when paired with solar recharging each day.",
      },
      {
        question: "Do batteries qualify for the federal tax credit?",
        answer:
          "Standalone storage of 3 kWh or larger currently qualifies. We include the documentation you need with your final invoice.",
      },
    ],
    priceFrom: "From $11,400 installed",
    turnaround: "2–4 weeks",
    image: "/images/service-battery.svg",
  },
  {
    slug: "ev-charger-installation",
    title: "EV Charger Installation",
    short: "Level 2 home charging and multi-bay commercial charging.",
    summary:
      "A properly sized circuit, a clean cable run and a charger that actually delivers its rated amps — installed by electricians who understand load calculations.",
    icon: "ev",
    category: "Electrical",
    heroStat: { value: "9 hrs", label: "faster than Level 1" },
    highlights: [
      "40A and 60A hardwired circuits sized to your panel",
      "Load-management devices when panel capacity is tight",
      "Weather-rated outdoor and garage installations",
      "Fleet and multi-family charging bays with metering",
      "Rebate paperwork for utility EV programs",
    ],
    scope: [
      {
        title: "Load calculation, always",
        body: "We run a full NEC load calc before quoting so your charger never trips the main during a Texas summer.",
        icon: "gauge",
      },
      {
        title: "Cable runs that disappear",
        body: "Conduit is routed along framing lines and painted to match. No loops of orange cable across the garage.",
        icon: "circuit",
      },
      {
        title: "Any brand, any vehicle",
        body: "Tesla, ChargePoint, Wallbox, Emporia and Autel — installed and commissioned, app set-up included.",
        icon: "ev",
      },
    ],
    process: [
      { title: "Panel check", body: "Photo of your panel and meter gets you a firm quote, often the same day." },
      { title: "Route plan", body: "We agree the charger position and conduit route before drilling anything." },
      { title: "Install", body: "Most home installs are complete in three to four hours, permit included." },
      { title: "Handover", body: "We charge your vehicle on site and set up scheduling in the manufacturer's app." },
    ],
    faqs: [
      {
        question: "Do I need a panel upgrade for an EV charger?",
        answer:
          "Often not. A load calculation frequently shows existing capacity is sufficient, and where it is tight a load-management device is far cheaper than a service upgrade. We tell you which applies before you buy hardware.",
      },
      {
        question: "How fast will my car charge?",
        answer:
          "A 48A Level 2 charger adds roughly 35–44 miles of range per hour on most EVs — a full overnight charge for nearly any battery.",
      },
      {
        question: "Can you install a charger I already bought?",
        answer:
          "Yes. We install customer-supplied hardware at the same labour rate and still warranty our own workmanship for 25 years.",
      },
    ],
    priceFrom: "From $749 installed",
    turnaround: "Often same week",
    image: "/images/service-ev.svg",
  },
  {
    slug: "panel-upgrades",
    title: "Panel & Service Upgrades",
    short: "200A and 400A upgrades built for fully electrified homes.",
    summary:
      "Heat pumps, induction ranges, EVs and batteries all land on the same panel. We replace tired service equipment with capacity you will not outgrow.",
    icon: "gauge",
    category: "Electrical",
    heroStat: { value: "1 day", label: "typical changeover" },
    highlights: [
      "100A to 200A and 400A service upgrades",
      "Federal Pacific and Zinsco panel replacement",
      "Whole-home surge protection included",
      "Smart panels with circuit-level monitoring",
      "Utility coordination and meter-can replacement",
    ],
    scope: [
      {
        title: "Utility work coordinated",
        body: "We schedule the disconnect and reconnect with your utility so the outage is measured in hours, not days.",
        icon: "handshake",
      },
      {
        title: "Future-proof capacity",
        body: "Panels are specified for the loads you will add in the next decade, with spare breaker spaces to match.",
        icon: "trendingdown",
      },
      {
        title: "Labelled and documented",
        body: "You get a typed panel schedule, torque records and photos of every termination.",
        icon: "clipboard",
      },
    ],
    process: [
      { title: "Load calc", body: "Existing and planned loads are calculated to specify the right service size." },
      { title: "Permit & utility", body: "We file the permit and book the utility disconnect window." },
      { title: "Changeover", body: "Old panel out, new gear in, power restored the same day in most cases." },
      { title: "Inspection", body: "We meet the inspector on site and handle any corrections at our cost." },
    ],
    faqs: [
      {
        question: "How long will my power be off?",
        answer:
          "Typically six to eight hours on a standard residential changeover. We schedule early starts and can supply a generator for medical or work-from-home needs.",
      },
      {
        question: "Do I need 400A service?",
        answer:
          "Most homes do not. A 200A panel handles a heat pump, EV charger and induction range comfortably. We only recommend 400A when the load calculation genuinely demands it.",
      },
      {
        question: "Is my Federal Pacific panel really dangerous?",
        answer:
          "FPE Stab-Lok and Zinsco panels have documented breaker failure-to-trip rates and are widely flagged by insurers. Replacement is one of the highest-value safety upgrades a home can make.",
      },
    ],
    priceFrom: "From $2,850",
    turnaround: "1–2 weeks",
    image: "/images/service-panel.svg",
  },
  {
    slug: "generators-backup-power",
    title: "Generators & Backup Power",
    short: "Standby generators sized, installed, permitted and serviced.",
    summary:
      "Natural gas and propane standby systems that start themselves within seconds of an outage and self-test every week without you thinking about it.",
    icon: "fuel",
    category: "Electrical",
    heroStat: { value: "10 sec", label: "to full transfer" },
    highlights: [
      "10 kW to 48 kW air- and liquid-cooled standby units",
      "Automatic transfer switches, whole-home or essential",
      "Gas line sizing and permitting coordinated in-house",
      "Concrete or composite pads and vibration isolation",
      "Annual maintenance plans with priority storm response",
    ],
    scope: [
      {
        title: "Sized on real load",
        body: "We measure starting loads on your HVAC compressors so the generator does not stall on the first hot day.",
        icon: "activity",
      },
      {
        title: "Fuel handled properly",
        body: "Gas line sizing, pressure testing and permits are part of the scope, not a subcontractor surprise.",
        icon: "flame",
      },
      {
        title: "Maintained for life",
        body: "Annual service plans include oil, filters, load-bank testing and priority dispatch during storm events.",
        icon: "wrench",
      },
    ],
    process: [
      { title: "Site survey", body: "Placement, setbacks, fuel supply and transfer switch location are all confirmed." },
      { title: "Proposal", body: "Fixed price covering unit, pad, gas, electrical, permits and commissioning." },
      { title: "Installation", body: "Two to three days on site including gas and electrical rough-in." },
      { title: "Commissioning", body: "Load-bank test, transfer drill and a walkthrough of the weekly self-test." },
    ],
    faqs: [
      {
        question: "Generator or battery — which should I buy?",
        answer:
          "Batteries are silent, maintenance-free and pair with solar, but capacity is finite. Generators run indefinitely on gas and handle heavy loads, but need fuel and servicing. Many clients pair both; we will model the trade-off for your outage history.",
      },
      {
        question: "How loud is a standby generator?",
        answer:
          "Modern air-cooled units run around 60–67 dB at 23 feet — comparable to a central air condenser. Liquid-cooled units in acoustic enclosures are quieter still.",
      },
      {
        question: "Does it need servicing?",
        answer:
          "Yes — annually, or every 100–200 run hours. Our maintenance plan covers it and includes a storm-season readiness check.",
      },
    ],
    priceFrom: "From $8,900 installed",
    turnaround: "4–6 weeks",
    image: "/images/service-generator.svg",
  },
  {
    slug: "commercial-industrial",
    title: "Commercial & Industrial",
    short: "Fit-outs, three-phase distribution and planned maintenance.",
    summary:
      "Tenant improvements, warehouse lighting retrofits, three-phase distribution and switchgear maintenance — delivered around your operating hours, not ours.",
    icon: "building",
    category: "Commercial",
    heroStat: { value: "0 hrs", label: "unplanned downtime in 2025" },
    highlights: [
      "Tenant fit-outs and white-box electrical packages",
      "Three-phase distribution, transformers and switchgear",
      "LED retrofits with utility rebate administration",
      "Data, security and low-voltage rough-in",
      "Planned preventive maintenance and thermal surveys",
    ],
    scope: [
      {
        title: "Work when you're closed",
        body: "Night and weekend crews at standard rates for scheduled work — your operation never stops.",
        icon: "timer",
      },
      {
        title: "One accountable contractor",
        body: "Design assist, procurement, install and commissioning under a single contract and a single project manager.",
        icon: "hardhat",
      },
      {
        title: "Documented for facilities",
        body: "As-builts, panel schedules, arc-flash labelling and O&M manuals delivered at handover.",
        icon: "clipboard",
      },
    ],
    process: [
      { title: "Scope & design assist", body: "We review drawings early and flag constructability issues before they cost money." },
      { title: "Programme", body: "A sequenced schedule tied to your other trades and your trading hours." },
      { title: "Delivery", body: "Dedicated PM, weekly reporting and a fixed change-order process." },
      { title: "Handover", body: "Commissioning records, as-builts and an optional maintenance agreement." },
    ],
    faqs: [
      {
        question: "Do you carry commercial insurance and bonding?",
        answer:
          "Yes — $5M general liability, full workers' compensation and bonding capacity to $2M per project. Certificates are issued on request within one business day.",
      },
      {
        question: "Can you handle multi-site rollouts?",
        answer:
          "We deliver standardised scopes across multi-site portfolios with consistent documentation and a single point of contact for the whole program.",
      },
      {
        question: "What does a maintenance agreement cover?",
        answer:
          "Scheduled thermal imaging of distribution equipment, torque verification, emergency lighting testing, and priority response with agreed SLAs.",
      },
    ],
    priceFrom: "Tendered per project",
    turnaround: "Programme-driven",
    image: "/images/service-commercial.svg",
  },
  {
    slug: "safety-inspections",
    title: "Safety Inspections & Testing",
    short: "Thermal scans, compliance reports and prioritised remediation.",
    summary:
      "A clear, photographed report on the true condition of your electrical system — with findings ranked by risk so you can spend on what actually matters.",
    icon: "shield",
    category: "Electrical",
    heroStat: { value: "62 pt", label: "inspection checklist" },
    highlights: [
      "Infrared thermal imaging of panels and distribution",
      "Insulation resistance and earth continuity testing",
      "Pre-purchase and pre-listing property reports",
      "Landlord and short-term-rental compliance checks",
      "Risk-ranked remediation plan with fixed pricing",
    ],
    scope: [
      {
        title: "Findings you can act on",
        body: "Every issue is photographed, graded critical / important / monitor, and priced so nothing is ambiguous.",
        icon: "clipboard",
      },
      {
        title: "Infrared, not guesswork",
        body: "Thermal scanning under load reveals loose terminations and overloaded circuits before they start a fire.",
        icon: "activity",
      },
      {
        title: "Insurance-ready documentation",
        body: "Reports are formatted for insurers, lenders and property managers, with test results attached.",
        icon: "badge",
      },
    ],
    process: [
      { title: "Book", body: "Two-hour appointment windows, including evenings for tenanted properties." },
      { title: "Inspect", body: "A 62-point checklist covering service, panels, circuits, bonding and devices." },
      { title: "Report", body: "PDF report with photos, thermal images and risk grading within 24 hours." },
      { title: "Remediate", body: "Fixed-price options for each finding — you choose what proceeds and when." },
    ],
    faqs: [
      {
        question: "How often should a home be inspected?",
        answer:
          "Every ten years for a modern home, every five for anything built before 1990, and always before purchase or after a major renovation.",
      },
      {
        question: "Do you fix what you find?",
        answer:
          "We can, but there is no obligation. The report is yours to take to any contractor — findings are priced so you can compare fairly.",
      },
      {
        question: "How long does an inspection take?",
        answer:
          "Around two hours for a typical single-family home. Larger properties and small commercial sites take half a day.",
      },
    ],
    priceFrom: "From $349",
    turnaround: "Report in 24 hrs",
    image: "/images/service-inspection.svg",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export const serviceCategories = [
  "All",
  "Electrical",
  "Solar & Storage",
  "Commercial",
] as const;
