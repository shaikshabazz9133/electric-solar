import { createElement, type ComponentProps } from "react";
import {
  Activity,
  Award,
  BadgeCheck,
  BatteryCharging,
  Building2,
  CalendarCheck,
  CarFront,
  CheckCircle2,
  CircuitBoard,
  ClipboardCheck,
  Cpu,
  Factory,
  Flame,
  Fuel,
  Gauge,
  Handshake,
  HardHat,
  Headset,
  Home,
  Leaf,
  Lightbulb,
  LineChart,
  PanelsTopLeft,
  Percent,
  PiggyBank,
  Plug,
  PlugZap,
  Power,
  Receipt,
  Ruler,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Sun,
  Thermometer,
  Timer,
  TrendingDown,
  Truck,
  Users,
  Wind,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

/**
 * Content files store icon *names* (plain strings) rather than components so
 * that data can cross the server/client boundary as serialisable props.
 * Only the icons listed here are bundled.
 */
export const iconRegistry = {
  activity: Activity,
  award: Award,
  badge: BadgeCheck,
  battery: BatteryCharging,
  building: Building2,
  calendar: CalendarCheck,
  check: CheckCircle2,
  circuit: CircuitBoard,
  clipboard: ClipboardCheck,
  cpu: Cpu,
  ev: CarFront,
  factory: Factory,
  flame: Flame,
  fuel: Fuel,
  gauge: Gauge,
  handshake: Handshake,
  hardhat: HardHat,
  headset: Headset,
  home: Home,
  leaf: Leaf,
  lightbulb: Lightbulb,
  linechart: LineChart,
  panels: PanelsTopLeft,
  percent: Percent,
  piggybank: PiggyBank,
  plug: Plug,
  plugzap: PlugZap,
  power: Power,
  receipt: Receipt,
  ruler: Ruler,
  shield: ShieldCheck,
  snowflake: Snowflake,
  sparkles: Sparkles,
  sun: Sun,
  thermometer: Thermometer,
  timer: Timer,
  trendingdown: TrendingDown,
  truck: Truck,
  users: Users,
  wind: Wind,
  wrench: Wrench,
  zap: Zap,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconRegistry;

export function getIcon(name: string): LucideIcon {
  return iconRegistry[name as IconName] ?? Zap;
}

/**
 * Renders a registry icon by name. Resolving through `createElement` keeps the
 * component out of the render scope, so icons can be driven by serialisable
 * data without React re-mounting them on every render.
 */
export function Icon({
  name,
  ...props
}: { name: string } & ComponentProps<LucideIcon>) {
  return createElement(getIcon(name), props);
}
