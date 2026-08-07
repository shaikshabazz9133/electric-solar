"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { ArrowRight, CheckCircle2, ChevronDown, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { SplitWords, Word } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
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
    <section className="relative isolate flex min-h-144 items-center overflow-hidden bg-brand-950 pb-20 pt-28 sm:pb-24 sm:pt-36 lg:min-h-176 lg:pb-28 lg:pt-44">
      {/* Banner artwork. `object-right` keeps the array in frame as the
          viewport narrows, which is also what clears the left for the copy. */}
      <Image
        src="/images/hero-home.svg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-right"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {/* Legibility scrims. Narrow screens get an even wash because the copy
            runs full width there; from `lg` the copy is left-half only, so the
            darkening can be biased left and leave the artwork clean. */}
        <div className="absolute inset-0 bg-brand-950/72 lg:hidden" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-brand-950 via-brand-950/70 via-40% to-transparent to-70% lg:block" />
        <div className="absolute inset-0 bg-linear-to-t from-brand-950/85 via-transparent via-40% to-transparent" />
      </div>

      <Container>
        <div className="max-w-2xl lg:max-w-3xl">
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
