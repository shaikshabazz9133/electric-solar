"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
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
import { siteConfig } from "@/lib/site";

const proofPoints = [
  "Licensed, bonded & $5M insured",
  "Fixed-price quotes — no change-order games",
  "25-year workmanship warranty",
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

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
      {/* Ambient field */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-70" />
        <div className="absolute -left-40 -top-32 size-168 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="absolute right-[-12rem] top-24 size-152 rounded-full bg-brand-500/25 blur-3xl" />
        <div className="absolute bottom-[-16rem] left-1/3 size-136 rounded-full bg-flag-700/12 blur-3xl" />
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

            <motion.h1
              {...rise(0.08)}
              className="mt-6 text-display-2xl text-white"
            >
              Power you can{" "}
              <span className="relative inline-block">
                <span className="text-gradient-light">trust.</span>
                <svg
                  aria-hidden
                  viewBox="0 0 260 12"
                  className="absolute -bottom-1 left-0 w-full text-brand-400/70"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 8c60-6 130-7 256-3"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
              <br />
              Energy you own.
            </motion.h1>

            <motion.p
              {...rise(0.16)}
              className="mt-7 max-w-xl text-base leading-relaxed text-brand-100/80 sm:text-lg"
            >
              Master electricians and NABCEP-certified solar installers under one
              roof. We wire, power, store and back up Central Texas homes and
              businesses — and we put every number in writing before you sign.
            </motion.p>

            <motion.ul
              {...rise(0.24)}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6"
            >
              {proofPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2.5 text-[0.9375rem] text-brand-100/85"
                >
                  <CheckCircle2
                    aria-hidden
                    className="size-[1.15rem] shrink-0 text-brand-300"
                  />
                  {point}
                </li>
              ))}
            </motion.ul>

            <motion.div
              {...rise(0.32)}
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button href="/contact" size="lg">
                Get your free quote
                <ArrowRight
                  aria-hidden
                  className="size-[1.15rem] transition-transform duration-300 group-hover:translate-x-1"
                />
              </Button>
              <Button href={siteConfig.phoneHref} size="lg" variant="outline-light">
                <Phone aria-hidden className="size-[1.15rem]" />
                {siteConfig.phone}
              </Button>
            </motion.div>

            <motion.div
              {...rise(0.4)}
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
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="relative mx-auto w-full max-w-lg lg:max-w-none"
          >
            <SystemPanel reduce={Boolean(reduce)} />
          </motion.div>
        </div>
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
 */
function SystemPanel({ reduce }: { reduce: boolean }) {
  return (
    // The bottom padding reserves room for the floating warranty chip so it
    // never lands on top of the stat tiles.
    <div className="relative pb-0 sm:pb-14">
      {/* Soft halo behind the panel */}
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-[3rem] bg-linear-to-br from-brand-500/25 via-brand-400/10 to-transparent blur-2xl"
      />

      <div className="glass-dark overflow-hidden rounded-4xl p-5 shadow-glow sm:p-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-brand-600 text-white">
              <Zap aria-hidden className="size-5" />
            </span>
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
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Online
          </span>
        </div>

        {/* Chart */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-brand-950/50 p-4 sm:p-5">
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
            icon={<Sun aria-hidden className="size-4" />}
            label="Solar"
            value="6.2 kW"
            hint="producing"
          />
          <StatTile
            icon={<BatteryCharging aria-hidden className="size-4" />}
            label="Battery"
            value="94%"
            hint="charging"
          />
          <StatTile
            icon={<TrendingDown aria-hidden className="size-4" />}
            label="Grid"
            value="-96%"
            hint="vs. last year"
          />
        </div>
      </div>

      {/* Floating warranty chip */}
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, x: -20, y: 10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.7, delay: 0.9, ease }}
        className="absolute bottom-0 left-0 hidden items-center gap-3 rounded-2xl bg-white p-3.5 pr-5 shadow-float sm:flex lg:-left-8"
      >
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
      </motion.div>
    </div>
  );
}

function StatTile({
  icon,
  label,
  value,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 transition-colors duration-300 hover:border-white/20 hover:bg-white/10">
      <span className="flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-brand-200/80">
        <span className="text-brand-300">{icon}</span>
        {label}
      </span>
      <p className="mt-2 font-display text-lg font-bold leading-none text-white">
        {value}
      </p>
      <p className="mt-1.5 text-[0.6875rem] text-brand-200/75">{hint}</p>
    </div>
  );
}
