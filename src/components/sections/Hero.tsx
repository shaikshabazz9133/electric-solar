"use client";

import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Phone,
  Play,
} from "lucide-react";
import { useCallback, useEffect, useId, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { SplitWords, Word } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { heroSlides } from "@/lib/data/hero";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { Icon } from "@/lib/icons";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const COUNT = heroSlides.length;

/** Must match `--animate-autoplay` in globals.css — that fill *is* the timer UI. */
const AUTOPLAY_MS = 7000;
/** Pointer travel (offset plus projected flick) needed to change slide. */
const SWIPE_THRESHOLD = 70;

const controlClass =
  "grid size-11 shrink-0 place-items-center rounded-full border border-white/20 bg-white/8 text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/16 active:translate-y-0";

/**
 * Homepage banner carousel.
 *
 * Four slides that each pitch one side of the business. The artwork layer holds
 * every scene at once and cross-dissolves between them under a slow push-in, so
 * a slide change never shows an unloaded frame; the copy column, which is the
 * part that has to be read, swaps out entirely and re-runs the word-by-word
 * entrance so each slide arrives rather than merely appears.
 *
 * It advances itself every seven seconds and stops on hover, on focus, while a
 * background tab, on the reduced-motion preference, and whenever the reader
 * takes over with the arrows, the dots, arrow keys or a swipe.
 */
export function Hero() {
  const reduce = usePrefersReducedMotion();
  const baseId = useId();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [engaged, setEngaged] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [backgrounded, setBackgrounded] = useState(false);

  const slide = heroSlides[index];
  const running = playing && !engaged && !backgrounded && !reduce;

  const go = useCallback((next: number, dir: number) => {
    setDirection(dir);
    setIndex((next + COUNT) % COUNT);
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => go(index + 1, 1), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [running, index, go]);

  // A carousel that has silently cycled through every slide while the tab was
  // hidden is disorienting to come back to.
  useEffect(() => {
    const sync = () => setBackgrounded(document.hidden);
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  const handleKeys = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(index + 1, 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(index - 1, -1);
    }
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    // Projecting the flick means a short, fast swipe counts as much as a long,
    // slow drag — which is how a native pager feels.
    const travel = info.offset.x + info.velocity.x * 0.2;
    if (travel <= -SWIPE_THRESHOLD) go(index + 1, 1);
    else if (travel >= SWIPE_THRESHOLD) go(index - 1, -1);
  };

  const rise = (delay: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.4 } }
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease },
        };

  /** The countdown fill shared by the desktop tabs and the mobile dots. */
  const progress = (active: boolean) => {
    if (!active) return null;
    if (reduce) return <span className="block size-full rounded-full bg-brand-300" />;
    return (
      <span
        key={index}
        aria-hidden
        className={cn(
          "animate-autoplay block size-full origin-left rounded-full bg-brand-300",
          !running && "[animation-play-state:paused]",
        )}
      />
    );
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label={`${siteConfig.shortName} highlights`}
      onMouseEnter={() => setEngaged(true)}
      onMouseLeave={() => setEngaged(false)}
      onFocusCapture={() => setEngaged(true)}
      onBlurCapture={() => setEngaged(false)}
      onKeyDown={handleKeys}
      className="relative isolate flex min-h-144 flex-col overflow-hidden bg-brand-950 pb-12 pt-28 sm:pb-14 sm:pt-36 lg:min-h-176 lg:pb-16 lg:pt-44"
    >
      {/* Photography. Every frame stays mounted so the cross-dissolve always
          has a decoded image to reach for; the active one drifts in slowly
          behind the copy. Each slide carries its own `object-position` so the
          crew survive the crop as the viewport narrows, and a light desaturate
          pulls four different shoots into one set. */}
      {heroSlides.map((item, slideIndex) => {
        const active = slideIndex === index;
        return (
          <motion.div
            key={item.id}
            aria-hidden
            initial={false}
            animate={{
              opacity: active ? 1 : 0,
              scale: active && !reduce ? 1.07 : 1,
            }}
            transition={{
              opacity: { duration: 1, ease },
              scale: { duration: 10, ease: "linear" },
            }}
            className="absolute inset-0 -z-20"
          >
            <Image
              src={item.image}
              alt=""
              fill
              sizes="100vw"
              loading="eager"
              // Only the first frame is worth contending for. The rest load at
              // the browser's own pace — but NOT at `low`, which deprioritises
              // them so far that an early slide change lands on an empty frame.
              fetchPriority={slideIndex === 0 ? "high" : undefined}
              style={{ objectPosition: item.position }}
              className="object-cover saturate-[0.82]"
            />
          </motion.div>
        );
      })}

      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {/* Legibility scrims. Photographs need a heavier hand than the vector
            artwork did: the flat navy wash both buys contrast and casts four
            unrelated shoots in the same light. Narrow screens get an even wash
            because the copy runs full width there; from `lg` the copy is
            left-half only, so the darkening is biased left — but it never
            reaches full transparency, or the right of the frame drifts out of
            the brand palette. */}
        <div className="absolute inset-0 bg-brand-950/70 lg:hidden" />
        <div className="absolute inset-0 hidden bg-brand-950/35 lg:block" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-brand-950 via-brand-950/80 via-38% to-brand-950/10 to-78% lg:block" />
        <div className="absolute inset-0 bg-linear-to-t from-brand-950 via-brand-950/25 via-32% to-transparent to-70%" />
      </div>

      <Container className="relative flex flex-1 flex-col">
        {/* Swipe surface. Framer sets `touch-action: pan-y` while dragging, so
            vertical scrolling off the banner still works on touch. */}
        <motion.div
          drag={reduce ? false : "x"}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.14}
          dragMomentum={false}
          onDragEnd={handleDragEnd}
          className="flex flex-1 items-start"
        >
          {/* The reserved height keeps the controls below from moving as the
              slides swap; `flex-1` lets them sit at the foot of a taller
              viewport rather than floating mid-air. */}
          <div
            id={`${baseId}-slides`}
            aria-live={running ? "off" : "polite"}
            className="min-h-176 w-full sm:min-h-144 lg:min-h-128"
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${COUNT}: ${slide.label}`}
                custom={direction}
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: direction * 56 }}
                animate={{ opacity: 1, x: 0 }}
                exit={
                  reduce
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * -56, transition: { duration: 0.28, ease } }
                }
                transition={{ duration: 0.45, ease }}
                className="max-w-2xl lg:max-w-3xl"
              >
                <motion.div {...rise(0)}>
                  <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-[0.75rem] font-semibold text-brand-100 backdrop-blur-sm sm:text-[0.8125rem]">
                    <span className="relative flex size-2">
                      <span className="absolute inline-flex size-full animate-pulse-ring rounded-full bg-emerald-400" />
                      <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                    </span>
                    {slide.badge}
                  </span>
                </motion.div>

                <SplitWords
                  as="h1"
                  play="mount"
                  delay={0.12}
                  className="mt-6 text-display-2xl text-white"
                >
                  {`${slide.headline.lead} `}
                  <Word>
                    <span className="relative inline-block">
                      <span className="text-gradient-light text-gradient-animate">
                        {slide.headline.accent}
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
                  {slide.headline.tail}
                </SplitWords>

                <motion.p
                  {...rise(0.5)}
                  className="mt-7 max-w-xl text-base leading-relaxed text-brand-100/80 sm:text-lg"
                >
                  {slide.body}
                </motion.p>

                <motion.ul
                  {...rise(0.58)}
                  className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6"
                >
                  {slide.points.map((point, pointIndex) => (
                    <motion.li
                      key={point}
                      initial={reduce ? false : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.66 + pointIndex * 0.09, ease }}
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
                    <Button href={slide.cta.href} size="lg">
                      {slide.cta.label}
                      <ArrowRight
                        aria-hidden
                        className="size-[1.15rem] transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Button>
                  </Magnetic>
                  <Magnetic strength={0.2}>
                    <Button href={siteConfig.phoneHref} size="lg" variant="outline-light">
                      <Phone
                        aria-hidden
                        className="size-[1.15rem] transition-transform duration-300 group-hover:-rotate-12"
                      />
                      {siteConfig.phone}
                    </Button>
                  </Magnetic>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1, ease }}
          className="mt-10 flex items-center gap-5 border-t border-white/10 pt-5 sm:gap-8"
        >
          {/* Slide picker — labelled tabs where there is room, dots where there
              is not. Both carry the same countdown fill. */}
          <div
            role="tablist"
            aria-label="Choose slide"
            className="hidden min-w-0 flex-1 gap-4 sm:flex lg:gap-6"
          >
            {heroSlides.map((item, tabIndex) => {
              const active = tabIndex === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`${baseId}-slides`}
                  onClick={() => go(tabIndex, tabIndex > index ? 1 : -1)}
                  className={cn(
                    "group/tab relative min-w-0 flex-1 pt-4 text-left transition-opacity duration-300",
                    active ? "opacity-100" : "opacity-55 hover:opacity-90",
                  )}
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-0.75 overflow-hidden rounded-full bg-white/15"
                  >
                    {progress(active)}
                  </span>
                  <span className="block text-[0.625rem] font-bold uppercase tracking-[0.2em] text-brand-200/50">
                    {String(tabIndex + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-1 flex items-center gap-2">
                    {/* Below `lg` the label needs every pixel of the tab to
                        avoid truncating, so the icon steps aside. */}
                    <Icon
                      name={item.icon}
                      aria-hidden
                      className={cn(
                        "hidden size-4 shrink-0 transition-colors duration-300 lg:block",
                        active ? "text-brand-300" : "text-brand-200/60",
                      )}
                    />
                    <span className="truncate text-[0.8125rem] font-semibold text-white">
                      {item.label}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tablist"
            aria-label="Choose slide"
            className="flex flex-1 items-center gap-2 sm:hidden"
          >
            {heroSlides.map((item, dotIndex) => {
              const active = dotIndex === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`${baseId}-slides`}
                  aria-label={`${dotIndex + 1} of ${COUNT}: ${item.label}`}
                  onClick={() => go(dotIndex, dotIndex > index ? 1 : -1)}
                  className={cn(
                    "h-1.5 overflow-hidden rounded-full transition-all duration-300",
                    active ? "w-10 bg-white/25" : "w-2.5 bg-white/30 hover:bg-white/50",
                  )}
                >
                  {progress(active)}
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="mr-1 hidden font-display text-[0.8125rem] font-bold tabular-nums text-brand-100/70 lg:block">
              {String(index + 1).padStart(2, "0")}
              <span className="text-brand-200/40"> / {String(COUNT).padStart(2, "0")}</span>
            </span>
            <button
              type="button"
              onClick={() => go(index - 1, -1)}
              aria-label="Previous slide"
              className={controlClass}
            >
              <ChevronLeft aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => setPlaying((value) => !value)}
              aria-label={playing ? "Pause the carousel" : "Play the carousel"}
              className={cn(controlClass, "hidden sm:grid")}
            >
              {playing ? (
                <Pause aria-hidden className="size-4" />
              ) : (
                <Play aria-hidden className="size-4 translate-x-px" />
              )}
            </button>
            <button
              type="button"
              onClick={() => go(index + 1, 1)}
              aria-label="Next slide"
              className={controlClass}
            >
              <ChevronRight aria-hidden className="size-5" />
            </button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
