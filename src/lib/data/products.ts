export type ProductCategory = {
  slug: string;
  label: string;
  icon: string;
  blurb: string;
};

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  tagline: string;
  specs: { label: string; value: string }[];
  warranty: string;
  badge?: "Best seller" | "New" | "Premium" | "Best value";
  accent: "blue" | "deep" | "red" | "slate";
  icon: string;
};

export const productCategories: ProductCategory[] = [
  {
    slug: "solar-panels",
    label: "Solar Panels",
    icon: "sun",
    blurb: "Tier-1 modules with 25-year performance guarantees.",
  },
  {
    slug: "inverters",
    label: "Inverters",
    icon: "cpu",
    blurb: "String, hybrid and microinverter platforms.",
  },
  {
    slug: "batteries",
    label: "Batteries",
    icon: "battery",
    blurb: "Stackable storage from 10 kWh to 40 kWh.",
  },
  {
    slug: "ev-chargers",
    label: "EV Chargers",
    icon: "ev",
    blurb: "Level 2 charging for homes and fleets.",
  },
  {
    slug: "heat-pumps",
    label: "Heat Pumps & HVAC",
    icon: "thermometer",
    blurb: "High-efficiency systems that pair with solar.",
  },
  {
    slug: "switchgear",
    label: "Panels & Switchgear",
    icon: "gauge",
    blurb: "Smart load centres, surge and metering.",
  },
];

export const products: Product[] = [
  // ---- Solar panels ----
  {
    id: "np-440",
    name: "NorthPeak 440 Bifacial",
    brand: "NorthPeak",
    category: "solar-panels",
    tagline: "Bifacial N-type module with class-leading low-light yield.",
    specs: [
      { label: "Output", value: "440 W" },
      { label: "Efficiency", value: "22.6%" },
      { label: "Temp. coefficient", value: "-0.29%/°C" },
      { label: "Cell type", value: "N-type TOPCon" },
    ],
    warranty: "25-year product · 30-year performance",
    badge: "Best seller",
    accent: "blue",
    icon: "sun",
  },
  {
    id: "np-410",
    name: "NorthPeak 410 All-Black",
    brand: "NorthPeak",
    category: "solar-panels",
    tagline: "Full-black aesthetic for street-facing roof planes.",
    specs: [
      { label: "Output", value: "410 W" },
      { label: "Efficiency", value: "21.3%" },
      { label: "Temp. coefficient", value: "-0.30%/°C" },
      { label: "Cell type", value: "Mono PERC" },
    ],
    warranty: "25-year product · 25-year performance",
    accent: "slate",
    icon: "sun",
  },
  {
    id: "sv-460",
    name: "SolVista 460 HJT",
    brand: "SolVista",
    category: "solar-panels",
    tagline: "Heterojunction cells for the highest yield per square foot.",
    specs: [
      { label: "Output", value: "460 W" },
      { label: "Efficiency", value: "23.4%" },
      { label: "Temp. coefficient", value: "-0.24%/°C" },
      { label: "Cell type", value: "HJT" },
    ],
    warranty: "30-year product · 30-year performance",
    badge: "Premium",
    accent: "deep",
    icon: "sun",
  },

  // ---- Inverters ----
  {
    id: "hx-7-6",
    name: "Helix Hybrid 7.6",
    brand: "Helix",
    category: "inverters",
    tagline: "Storage-ready hybrid inverter with integrated backup gateway.",
    specs: [
      { label: "AC output", value: "7.6 kW" },
      { label: "Efficiency", value: "97.8%" },
      { label: "MPPT trackers", value: "2" },
      { label: "Battery ready", value: "Yes" },
    ],
    warranty: "12-year standard, extendable to 20",
    badge: "Best value",
    accent: "blue",
    icon: "cpu",
  },
  {
    id: "mi-q8",
    name: "Meridian Q8 Microinverter",
    brand: "Meridian",
    category: "inverters",
    tagline: "Per-panel conversion for complex or shaded roofs.",
    specs: [
      { label: "AC output", value: "384 VA" },
      { label: "Efficiency", value: "97.5%" },
      { label: "Panel pairing", value: "Up to 540 W" },
      { label: "Rapid shutdown", value: "Built in" },
    ],
    warranty: "25-year limited",
    accent: "deep",
    icon: "cpu",
  },
  {
    id: "hx-11-4",
    name: "Helix Commercial 11.4",
    brand: "Helix",
    category: "inverters",
    tagline: "Three-phase string inverter for light commercial arrays.",
    specs: [
      { label: "AC output", value: "11.4 kW" },
      { label: "Efficiency", value: "98.2%" },
      { label: "MPPT trackers", value: "3" },
      { label: "Phases", value: "Three-phase" },
    ],
    warranty: "10-year standard",
    accent: "slate",
    icon: "cpu",
  },

  // ---- Batteries ----
  {
    id: "vault-13",
    name: "NorthStar Vault 13.5",
    brand: "NorthStar",
    category: "batteries",
    tagline: "Whole-home backup in a single wall-mounted unit.",
    specs: [
      { label: "Usable capacity", value: "13.5 kWh" },
      { label: "Continuous output", value: "7.6 kW" },
      { label: "Transfer time", value: "< 20 ms" },
      { label: "Chemistry", value: "LFP" },
    ],
    warranty: "10-year, 70% capacity retained",
    badge: "Best seller",
    accent: "blue",
    icon: "battery",
  },
  {
    id: "vault-stack",
    name: "NorthStar Vault Stack 40",
    brand: "NorthStar",
    category: "batteries",
    tagline: "Modular stack that grows from 10 kWh to 40 kWh.",
    specs: [
      { label: "Usable capacity", value: "10–40 kWh" },
      { label: "Continuous output", value: "12 kW" },
      { label: "Modules", value: "2–8" },
      { label: "Chemistry", value: "LFP" },
    ],
    warranty: "12-year, 70% capacity retained",
    badge: "New",
    accent: "deep",
    icon: "battery",
  },
  {
    id: "aegis-16",
    name: "Aegis Reserve 16",
    brand: "Aegis",
    category: "batteries",
    tagline: "High-output storage for homes with large HVAC loads.",
    specs: [
      { label: "Usable capacity", value: "16 kWh" },
      { label: "Continuous output", value: "11.5 kW" },
      { label: "Surge", value: "22 kW / 10 s" },
      { label: "Chemistry", value: "LFP" },
    ],
    warranty: "10-year limited",
    accent: "slate",
    icon: "battery",
  },

  // ---- EV chargers ----
  {
    id: "amp-48",
    name: "AmpLine 48A Hardwired",
    brand: "AmpLine",
    category: "ev-chargers",
    tagline: "Fastest Level 2 charging for any modern EV.",
    specs: [
      { label: "Output", value: "11.5 kW / 48 A" },
      { label: "Range added", value: "~44 mi per hour" },
      { label: "Cable", value: "25 ft, cold-weather" },
      { label: "Rating", value: "NEMA 4 outdoor" },
    ],
    warranty: "5-year manufacturer",
    badge: "Best seller",
    accent: "blue",
    icon: "ev",
  },
  {
    id: "amp-flex",
    name: "AmpLine Flex 40A",
    brand: "AmpLine",
    category: "ev-chargers",
    tagline: "Plug-in charger you can take with you when you move.",
    specs: [
      { label: "Output", value: "9.6 kW / 40 A" },
      { label: "Range added", value: "~36 mi per hour" },
      { label: "Connection", value: "NEMA 14-50" },
      { label: "Load sharing", value: "Up to 4 units" },
    ],
    warranty: "3-year manufacturer",
    badge: "Best value",
    accent: "slate",
    icon: "ev",
  },
  {
    id: "amp-fleet",
    name: "AmpLine Fleet Duo",
    brand: "AmpLine",
    category: "ev-chargers",
    tagline: "Dual-port commercial pedestal with usage metering.",
    specs: [
      { label: "Output", value: "2 × 48 A" },
      { label: "Access control", value: "RFID + app" },
      { label: "Metering", value: "Revenue grade" },
      { label: "Mounting", value: "Pedestal or wall" },
    ],
    warranty: "5-year commercial",
    accent: "deep",
    icon: "ev",
  },

  // ---- Heat pumps ----
  {
    id: "aur-20",
    name: "Aurora 20 SEER2 Ducted",
    brand: "Aurora",
    category: "heat-pumps",
    tagline: "Variable-speed ducted system that runs beautifully on solar.",
    specs: [
      { label: "Efficiency", value: "20 SEER2" },
      { label: "Capacity", value: "2–5 tons" },
      { label: "Compressor", value: "Inverter-driven" },
      { label: "Sound", value: "55 dB" },
    ],
    warranty: "10-year parts, 12-year compressor",
    accent: "blue",
    icon: "thermometer",
  },
  {
    id: "aur-mini",
    name: "Aurora Multi-Zone Mini Split",
    brand: "Aurora",
    category: "heat-pumps",
    tagline: "Room-by-room comfort for additions, garages and offices.",
    specs: [
      { label: "Efficiency", value: "23 SEER2" },
      { label: "Zones", value: "Up to 5" },
      { label: "Heating to", value: "-4°F" },
      { label: "Sound", value: "19 dB indoor" },
    ],
    warranty: "10-year parts",
    badge: "New",
    accent: "slate",
    icon: "snowflake",
  },
  {
    id: "aur-hpwh",
    name: "Aurora Heat Pump Water Heater",
    brand: "Aurora",
    category: "heat-pumps",
    tagline: "Cuts water-heating energy by up to 70% versus resistance.",
    specs: [
      { label: "Capacity", value: "65 gal" },
      { label: "UEF", value: "4.05" },
      { label: "Modes", value: "5 incl. vacation" },
      { label: "Control", value: "App + schedule" },
    ],
    warranty: "10-year tank",
    accent: "deep",
    icon: "flame",
  },

  // ---- Switchgear ----
  {
    id: "sp-200",
    name: "NorthStar SmartPanel 200A",
    brand: "NorthStar",
    category: "switchgear",
    tagline: "Circuit-level monitoring and remote control, built in.",
    specs: [
      { label: "Service size", value: "200 A" },
      { label: "Circuits", value: "20 monitored" },
      { label: "Backup ready", value: "Yes" },
      { label: "Monitoring", value: "Per-circuit, 1 s" },
    ],
    warranty: "12-year limited",
    badge: "Premium",
    accent: "deep",
    icon: "gauge",
  },
  {
    id: "sp-400",
    name: "NorthStar SmartPanel 400A",
    brand: "NorthStar",
    category: "switchgear",
    tagline: "For fully electrified homes with EVs, storage and heat pumps.",
    specs: [
      { label: "Service size", value: "400 A" },
      { label: "Circuits", value: "42 spaces" },
      { label: "Load management", value: "Automatic" },
      { label: "Surge", value: "Type 2 integrated" },
    ],
    warranty: "12-year limited",
    accent: "blue",
    icon: "gauge",
  },
  {
    id: "surge-pro",
    name: "SurgeGuard Pro Type 2",
    brand: "SurgeGuard",
    category: "switchgear",
    tagline: "Whole-home surge protection with end-of-life indication.",
    specs: [
      { label: "Surge current", value: "80 kA per phase" },
      { label: "Response", value: "< 1 ns" },
      { label: "Indication", value: "LED + audible" },
      { label: "Connected equip.", value: "$75k guarantee" },
    ],
    warranty: "10-year with equipment cover",
    badge: "Best value",
    accent: "red",
    icon: "shield",
  },
];

export function getProductsByCategory(category?: string | null) {
  if (!category || category === "all") return products;
  return products.filter((product) => product.category === category);
}

/**
 * Async accessor so the catalogue can be swapped for a CMS or PIM call without
 * touching any consumer. The products route streams this behind a Suspense
 * boundary, which is what makes the skeleton grid meaningful.
 */
export async function getProductCatalogue(): Promise<Product[]> {
  return products;
}
