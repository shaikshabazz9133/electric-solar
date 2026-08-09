export type HeroSlide = {
  id: string;
  /** Short name for the slide picker under the banner. */
  label: string;
  /** Icon registry key, shown beside the label in the picker. */
  icon: string;
  /** Pill above the headline. */
  badge: string;
  /**
   * Split so the component can style and underline the accent word. Rendered
   * as `lead <accent>` on the first line, `tail` on the second.
   */
  headline: { lead: string; accent: string; tail: string };
  body: string;
  points: string[];
  cta: { label: string; href: string };
  /** Wide banner photograph. */
  image: string;
  /**
   * `object-position` for the banner, as a plain CSS value — it is applied as
   * an inline style, not a class, because Tailwind only generates utilities it
   * can find as literal strings in the source it scans.
   *
   * The copy occupies the left of the frame, so most of these bias right to
   * keep the crew in shot once a narrow viewport starts cropping the sides.
   */
  position: string;
};

/**
 * Homepage banner slides.
 *
 * Copy lengths are deliberately kept close to each other: the carousel reserves
 * a fixed height for the copy column so the controls underneath never jump as
 * slides change, and a much longer slide would either overflow it or leave the
 * shorter ones sitting in dead space.
 *
 * The photographs are placeholders under the Unsplash License (free for
 * commercial use, no attribution required) — swap them for your own job
 * photography at the same paths and nothing else has to change. Sources:
 *   hero-solar.jpg    unsplash.com/photos/men-on-top-of-a-roof-pIcseKMisrs
 *   hero-storage.jpg  unsplash.com/photos/electrician-testing-electrical-panel-with-multimeter-PkHf7BUWbtk
 *   hero-ev.jpg       unsplash.com/photos/photo-1745392842741-10dd83fa4dca
 *   hero-panel.jpg    unsplash.com/photos/electrician-installing-wiring-with-yellow-hardhat-_2AlIm-F6pw
 * `hero-storage.jpg` and `hero-panel.jpg` are mirrored from the originals so
 * the subject sits on the right, clear of the headline.
 */
export const heroSlides: HeroSlide[] = [
  {
    id: "promise",
    label: "Why NorthStar",
    icon: "shield",
    badge: "Booking next week · Austin & Central Texas",
    headline: {
      lead: "Power you can",
      accent: "trust.",
      tail: "Energy you own.",
    },
    body: "Master electricians and NABCEP-certified solar installers under one roof. We wire, power, store and back up Central Texas homes and businesses — and we put every number in writing before you sign.",
    points: [
      "Licensed, bonded & $5M insured",
      "Fixed-price quotes — no change-order games",
      "25-year workmanship warranty",
    ],
    cta: { label: "Get your free quote", href: "/contact" },
    image: "/images/hero-solar.jpg",
    position: "center",
  },
  {
    id: "battery",
    label: "Battery backup",
    icon: "battery",
    badge: "Backup sized on a real load study",
    headline: {
      lead: "Keep the lights",
      accent: "on.",
      tail: "Even when the grid isn't.",
    },
    body: "One week of circuit-level monitoring tells us what has to stay alive. Then the battery, gateway and backup sub-panel go in — usually in a single day.",
    points: [
      "Circuit-level load study first",
      "Whole-home or essentials-only",
      "Outage drill before we leave",
    ],
    cta: { label: "Size my battery", href: "/services/battery" },
    image: "/images/hero-storage.jpg",
    position: "68% center",
  },
  {
    id: "ev",
    label: "EV charging",
    icon: "ev",
    badge: "Most home chargers in under four hours",
    headline: {
      lead: "Charge for",
      accent: "pennies.",
      tail: "Wake up full.",
    },
    body: "Send a photo of your panel and you'll have a firm quote, often the same day. Load calculation, permit, conduit route and hand-over are all included.",
    points: [
      "Load calculation on every quote",
      "Any charger, any vehicle",
      "Permit and inspection included",
    ],
    cta: { label: "Quote my charger", href: "/services/ev-charger" },
    image: "/images/hero-ev.jpg",
    position: "58% center",
  },
  {
    id: "electrical",
    label: "Electrical work",
    icon: "circuit",
    badge: "24/7 emergency call-outs · Central Texas",
    headline: {
      lead: "Old wiring,",
      accent: "made safe.",
      tail: "Often in a single day.",
    },
    body: "Panel upgrades, rewires, meter boxes and fault-finding, handled by master electricians — then tested, tagged and certified before we leave your site.",
    points: [
      "TX master electricians on site",
      "Fixed-price, no change-orders",
      "Certified on hand-over",
    ],
    cta: { label: "Book an electrician", href: "/services/residential" },
    image: "/images/hero-panel.jpg",
    position: "62% center",
  },
];
