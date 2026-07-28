"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/hooks";
import {
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  ChevronDown,
  Phone,
  ShieldCheck,
  Sun,
  TrendingDown,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { Rating } from "@/components/ui/Rating";
import { Counter } from "@/components/ui/Counter";
import { SplitWords, Word } from "@/components/ui/Reveal";
import { Aurora, CircuitField } from "@/components/ui/CircuitField";
import { Magnetic } from "@/components/ui/Magnetic";
import { Parallax } from "@/components/ui/Parallax";
import { siteConfig } from "@/lib/site";

const proofPoints = [
  "Licensed, bonded & $5M insured",
  "Fixed-price quotes — no change-order games",
  "25-year workmanship warranty",
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = usePrefersReducedMotion();

  const rise = (delay: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.4 } }
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease },
        };

  return (
    <section className="relative isolate overflow-hidden bg-brand-950 pb-20 pt-28 sm:pb-24 sm:pt-36 lg:pb-28 lg:pt-44">
      {/* Ambient field — drifting light, a slowly panning grid and live
          circuit traces carrying current across the whole hero. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid-drift absolute inset-0 opacity-70" />
        <Aurora tone="mixed" />
        <CircuitField className="text-brand-400/70" opacity={0.55} />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-brand-950 via-brand-950/70 to-transparent" />
      </div>

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 xl:gap-16">
          {/* ---- Copy ---- */}
          <div>
            <motion.div {...rise(0)}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-[0.75rem] font-semibold text-brand-100 backdrop-blur-sm sm:text-[0.8125rem]">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-pulse-ring rounded-full bg-emerald-400" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                Booking next week · Austin &amp; Central Texas
              </span>
            </motion.div>

            <SplitWords
              as="h1"
              play="mount"
              delay={0.12}
              className="mt-6 text-display-2xl text-white"
            >
              {"Power you can "}
              <Word>
                <span className="relative inline-block">
                  <span className="text-gradient-light text-gradient-animate">
                    trust.
                  </span>
                  {/* Hand-drawn underline that draws itself once the word lands */}
                  <svg
                    aria-hidden
                    viewBox="0 0 260 12"
                    className="absolute -bottom-1 left-0 w-full text-brand-400/70"
                    preserveAspectRatio="none"
                  >
                    <motion.path
                      d="M2 8c60-6 130-7 256-3"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      fill="none"
                      initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, delay: 0.85, ease }}
                    />
                  </svg>
                </span>
              </Word>
              <br />
              {"Energy you own."}
            </SplitWords>

            <motion.p
              {...rise(0.5)}
              className="mt-7 max-w-xl text-base leading-relaxed text-brand-100/80 sm:text-lg"
            >
              Master electricians and NABCEP-certified solar installers under one
              roof. We wire, power, store and back up Central Texas homes and
              businesses — and we put every number in writing before you sign.
            </motion.p>

            <motion.ul
              {...rise(0.58)}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6"
            >
              {proofPoints.map((point, index) => (
                <motion.li
                  key={point}
                  initial={reduce ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.66 + index * 0.09, ease }}
                  className="group flex items-center gap-2.5 text-[0.9375rem] text-brand-100/85"
                >
                  <CheckCircle2
                    aria-hidden
                    className="size-[1.15rem] shrink-0 text-brand-300 transition-transform duration-300 group-hover:scale-125"
                  />
                  {point}
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              {...rise(0.9)}
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Magnetic>
                <Button href="/contact" size="lg">
                  Get your free quote
                  <ArrowRight
                    aria-hidden
                    className="size-[1.15rem] transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Button>
              </Magnetic>
              <Magnetic strength={0.2}>
                <Button href={siteConfig.phoneHref} size="lg" variant="outline-light">
                  <Phone aria-hidden className="size-[1.15rem] transition-transform duration-300 group-hover:-rotate-12" />
                  {siteConfig.phone}
                </Button>
              </Magnetic>
            </motion.div>

            <motion.div
              {...rise(1)}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-8"
            >
              <div className="flex items-center gap-3">
                <Rating value={5} />
                <span className="text-sm text-brand-100/80">
                  <strong className="font-semibold text-white">4.9/5</strong> from
                  687 reviews
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-brand-100/80">
                <ShieldCheck aria-hidden className="size-5 text-brand-300" />
                TECL&nbsp;#31102 · NABCEP Certified
              </div>
            </motion.div>
          </div>

          {/* ---- Visual ---- */}
          <Parallax distance={reduce ? 0 : 54} className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <motion.div
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease }}
            >
              <SystemPanel reduce={Boolean(reduce)} />
            </motion.div>
          </Parallax>
        </div>

        {/* Scroll cue */}
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="mt-16 hidden justify-center lg:flex"
        >
          <motion.span
            animate={reduce ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex flex-col items-center gap-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-brand-200/60"
          >
            Scroll
            <ChevronDown className="size-4" />
          </motion.span>
        </motion.div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

const production = [
  { hour: "6a", value: 8 },
  { hour: "8a", value: 26 },
  { hour: "10a", value: 58 },
  { hour: "12p", value: 88 },
  { hour: "2p", value: 100 },
  { hour: "4p", value: 74 },
  { hour: "6p", value: 38 },
  { hour: "8p", value: 12 },
];

/**
 * A stylised monitoring dashboard. It communicates the product (solar +
 * storage + electrical) far better than stock photography, loads instantly,
 * and scales perfectly on every screen because it is pure markup.
 *
 * The motion here is doing a job: a sweeping scan line and a breathing status
 * dot make it read as *live telemetry* rather than a screenshot.
 */
function SystemPanel({ reduce }: { reduce: boolean }) {
  return (
    // The bottom padding reserves room for the floating warranty chip — enough
    // for the chip itself plus the few pixels its idle bob travels.
    <div className="relative pb-0 sm:pb-20">
      {/* Soft halo behind the panel */}
      <div
        aria-hidden
        className="animate-glow-soft absolute -inset-6 -z-10 rounded-[3rem] bg-linear-to-br from-brand-500/25 via-brand-400/10 to-transparent blur-2xl"
      />

      <div className="glass-dark relative overflow-hidden rounded-4xl p-5 shadow-glow sm:p-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <motion.span
              animate={reduce ? undefined : { boxShadow: ["0 0 0 0 rgba(53,102,244,0.5)", "0 0 0 12px rgba(53,102,244,0)"] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
              className="grid size-10 place-items-center rounded-xl bg-brand-600 text-white"
            >
              <Zap aria-hidden className="size-5" />
            </motion.span>
            <div>
              <p className="font-display text-sm font-bold text-white">
                Vega residence · 18.4 kW
              </p>
              <p className="text-[0.75rem] text-brand-200/70">
                Dripping Springs, TX · live
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-wider text-emerald-300 ring-1 ring-emerald-400/30">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-pulse-ring rounded-full bg-emerald-400" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
            </span>
            Online
          </span>
        </div>

        {/* Chart */}
        <div className="relative mt-6 overflow-hidden rounded-2xl border border-white/10 bg-brand-950/50 p-4 sm:p-5">
          {/* Telemetry scan line */}
          {reduce ? null : (
            <motion.span
              aria-hidden
              initial={{ x: "-20%" }}
              animate={{ x: "120%" }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "linear", delay: 1.6 }}
              className="pointer-events-none absolute inset-y-0 z-10 w-24 bg-linear-to-r from-transparent via-brand-300/12 to-transparent"
            />
          )}

          <div className="flex items-baseline justify-between">
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-brand-200/80">
              Today&apos;s production
            </p>
            <p className="font-display text-lg font-bold text-white">
              <Counter value={41.8} decimals={1} suffix=" kWh" />
            </p>
          </div>

          {/* Bars are direct children of a fixed-height row so their
              percentage heights resolve against a definite container. */}
          <div className="mt-5 flex h-32 items-end gap-1.5 sm:gap-2">
            {production.map((point, index) => (
              <motion.div
                key={point.hour}
                initial={reduce ? { height: `${point.value}%` } : { height: 0 }}
                animate={{ height: `${point.value}%` }}
                transition={{ duration: 0.8, delay: 0.5 + index * 0.07, ease }}
                whileHover={reduce ? undefined : { scaleY: 1.07 }}
                style={{ transformOrigin: "bottom" }}
                className="min-h-1 flex-1 rounded-t-md bg-linear-to-t from-brand-600 via-brand-400 to-brand-200"
              />
            ))}
          </div>
          <div className="mt-2 flex gap-1.5 sm:gap-2">
            {production.map((point) => (
              <span
                key={point.hour}
                className="flex-1 text-center text-[0.625rem] font-medium text-brand-200/75"
              >
                {point.hour}
              </span>
            ))}
          </div>
        </div>

        {/* Tiles */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          <StatTile
            icon={<Sun aria-hidden className="size-4 animate-spin-slow" />}
            label="Solar"
            value="6.2 kW"
            hint="producing"
            delay={reduce ? 0 : 1.1}
            reduce={reduce}
          />
          <StatTile
            icon={<BatteryCharging aria-hidden className="size-4 animate-glow-soft" />}
            label="Battery"
            value="94%"
            hint="charging"
            delay={reduce ? 0 : 1.2}
            reduce={reduce}
          />
          <StatTile
            icon={<TrendingDown aria-hidden className="size-4" />}
            label="Grid"
            value="-96%"
            hint="vs. last year"
            delay={reduce ? 0 : 1.3}
            reduce={reduce}
          />
        </div>
      </div>

      {/* Floating warranty chip — settles in, then breathes */}
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, x: -20, y: 10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.7, delay: reduce ? 0 : 0.9, ease }}
        className="absolute bottom-0 left-0 hidden sm:block lg:-left-8"
      >
        <div className="animate-bob-slow flex items-center gap-3 rounded-2xl bg-white p-3.5 pr-5 shadow-float">
          <span className="grid size-11 place-items-center rounded-xl bg-flag-50 text-flag-700 ring-1 ring-flag-100">
            <ShieldCheck aria-hidden className="size-5" />
          </span>
          <span>
            <span className="block font-display text-sm font-bold text-ink-950">
              25-year warranty
            </span>
            <span className="block text-[0.75rem] text-ink-500">
              On every install we make
            </span>
          </span>
        </div>
      </motion.div>
    </div>
  );
}

function StatTile({
  icon,
  label,
  value,
  hint,
  delay,
  reduce,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint: string;
  delay: number;
  reduce: boolean;
}) {
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease }}
      whileHover={reduce ? undefined : { y: -4 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-3.5 transition-colors duration-300 hover:border-white/20 hover:bg-white/10"
    >
      <span className="flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-brand-200/80">
        <span className="text-brand-300">{icon}</span>
        {label}
      </span>
      <p className="mt-2 font-display text-lg font-bold leading-none text-white">
        {value}
      </p>
      <p className="mt-1.5 text-[0.6875rem] text-brand-200/75">{hint}</p>
    </motion.div>
  );
}
