"use client";

import Image from "next/image";
import { motion, type PanInfo, type Variants } from "framer-motion";
import { ArrowRight, CheckCircle2, Pause, Phone, Play } from "lucide-react";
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
/**
 * How far the photograph drifts, as a percentage of its own frame. The frame is
 * 120% of the banner and hangs 10% off each edge, so the drift can never expose
 * the background — and because it is a fraction of the distance the copy
 * travels, the picture reads as sitting behind the words rather than on them.
 */
const PARALLAX = 8;
/** How far the copy column travels, in pixels. */
const COPY_TRAVEL = 64;

const controlClass =
  "grid size-11 shrink-0 place-items-center rounded-full border border-white/20 bg-white/8 text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/16 active:translate-y-0";

/**
 * Where a slide sits relative to the active one, as a signed number of steps
 * along the shortest way round. Going from the last slide to the first is one
 * step forwards, not three steps back, so every change — including the wrap —
 * scrolls by a single screen in the direction the reader expects.
 */
function stepsFromActive(slideIndex: number, index: number) {
  const forward = (slideIndex - index + COUNT) % COUNT;
  return forward > COUNT / 2 ? forward - COUNT : forward;
}

/** The copy column deals itself back in each time its slide arrives. */
const copyGroup: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.075, delayChildren: 0.12 } },
};

const copyItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};

const copyItemStill: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: 0.4 } },
};

/**
 * Homepage banner carousel.
 *
 * Four slides that each pitch one side of the business, scrolling sideways on a
 * seven-second timer. Every slide is mounted at once and positioned by how many
 * steps it sits from the active one, so a change moves the outgoing and
 * incoming slides together — the banner scrolls rather than blinks — and the
 * photograph trails the copy for depth.
 *
 * Only the active slide is exposed: the rest are `inert`, hidden from assistive
 * technology, and their headline is a plain element, which keeps exactly one
 * `<h1>` on the page at any moment.
 *
 * The timer stops on hover, on focus, while a background tab, on the
 * reduced-motion preference, and whenever the reader takes over with the slide
 * picker, the arrow keys or a swipe.
 */
export function Hero() {
  const reduce = usePrefersReducedMotion();
  const baseId = useId();
  const [index, setIndex] = useState(0);
  const [engaged, setEngaged] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [backgrounded, setBackgrounded] = useState(false);

  const running = playing && !engaged && !backgrounded && !reduce;

  const go = useCallback((next: number) => {
    setIndex((next + COUNT) % COUNT);
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => go(index + 1), AUTOPLAY_MS);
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
      go(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(index - 1);
    }
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    // Projecting the flick means a short, fast swipe counts as much as a long,
    // slow drag — which is how a native pager feels.
    const travel = info.offset.x + info.velocity.x * 0.2;
    if (travel <= -SWIPE_THRESHOLD) go(index + 1);
    else if (travel >= SWIPE_THRESHOLD) go(index - 1);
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
      {/* Photography. Every frame stays mounted, so a scroll never waits on a
          download, and each one is parked a step to the left or right of the
          active slide — that offset is the whole scroll effect. Each slide
          carries its own `object-position` so the crew survive the crop as the
          viewport narrows, and a light desaturate pulls four different shoots
          into one set. */}
      {heroSlides.map((item, slideIndex) => {
        const steps = stepsFromActive(slideIndex, index);
        const active = steps === 0;
        return (
          <motion.div
            key={item.id}
            aria-hidden
            initial={false}
            animate={{
              opacity: active ? 1 : 0,
              x: `${Math.sign(steps) * PARALLAX}%`,
              scale: active && !reduce ? 1.06 : 1,
            }}
            transition={{
              opacity: { duration: 0.75, ease },
              x: { duration: 0.9, ease },
              scale: { duration: 10, ease: "linear" },
            }}
            className="absolute inset-y-0 -left-[10%] -z-20 w-[120%]"
          >
            <Image
              src={item.image}
              alt=""
              fill
              sizes="120vw"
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
        {/* Legibility scrims. Photographs need a heavier hand than vector
            artwork would: the flat navy wash both buys contrast and casts four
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
          {/* All four copy blocks share one grid cell, so the row is as tall as
              the longest slide and the controls below it never move. */}
          <div
            id={`${baseId}-slides`}
            aria-live={running ? "off" : "polite"}
            className="grid w-full"
          >
            {heroSlides.map((item, slideIndex) => {
              const steps = stepsFromActive(slideIndex, index);
              const active = steps === 0;
              return (
                <motion.div
                  key={item.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${slideIndex + 1} of ${COUNT}: ${item.label}`}
                  aria-hidden={!active}
                  inert={!active}
                  initial={false}
                  animate={{
                    opacity: active ? 1 : 0,
                    x: Math.sign(steps) * COPY_TRAVEL,
                  }}
                  transition={{
                    opacity: { duration: 0.45, ease },
                    x: { duration: 0.65, ease },
                  }}
                  className="col-start-1 row-start-1 max-w-2xl lg:max-w-3xl"
                >
                  <motion.div
                    initial={false}
                    animate={active ? "shown" : "hidden"}
                    variants={copyGroup}
                  >
                    <motion.div variants={reduce ? copyItemStill : copyItem}>
                      <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-[0.75rem] font-semibold text-brand-100 backdrop-blur-sm sm:text-[0.8125rem]">
                        <span className="relative flex size-2">
                          <span className="absolute inline-flex size-full animate-pulse-ring rounded-full bg-emerald-400" />
                          <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                        </span>
                        {item.badge}
                      </span>
                    </motion.div>

                    {/* Swapping the tag on activation both keeps a single `h1`
                        on the page and remounts the headline, which is what
                        replays the word-by-word entrance. */}
                    <SplitWords
                      as={active ? "h1" : "div"}
                      play="mount"
                      delay={0.12}
                      className="mt-6 text-display-2xl text-white"
                    >
                      {`${item.headline.lead} `}
                      <Word>
                        <span className="relative inline-block">
                          <span className="text-gradient-light text-gradient-animate">
                            {item.headline.accent}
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
                      {item.headline.tail}
                    </SplitWords>

                    <motion.p
                      variants={reduce ? copyItemStill : copyItem}
                      className="mt-7 max-w-xl text-base leading-relaxed text-brand-100/80 sm:text-lg"
                    >
                      {item.body}
                    </motion.p>

                    <motion.ul
                      variants={copyGroup}
                      className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6"
                    >
                      {item.points.map((point) => (
                        <motion.li
                          key={point}
                          variants={
                            reduce
                              ? copyItemStill
                              : {
                                  hidden: { opacity: 0, x: -10 },
                                  shown: {
                                    opacity: 1,
                                    x: 0,
                                    transition: { duration: 0.5, ease },
                                  },
                                }
                          }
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
                      variants={reduce ? copyItemStill : copyItem}
                      className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
                    >
                      <Magnetic>
                        <Button href={item.cta.href} size="lg">
                          {item.cta.label}
                          <ArrowRight
                            aria-hidden
                            className="size-[1.15rem] transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </Button>
                      </Magnetic>
                      <Magnetic strength={0.2}>
                        <Button
                          href={siteConfig.phoneHref}
                          size="lg"
                          variant="outline-light"
                        >
                          <Phone
                            aria-hidden
                            className="size-[1.15rem] transition-transform duration-300 group-hover:-rotate-12"
                          />
                          {siteConfig.phone}
                        </Button>
                      </Magnetic>
                    </motion.div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Controls. No next/previous arrows — the picker jumps straight to any
            slide, and swipe and the arrow keys both still work. The play/pause
            control stays at every width: an auto-advancing banner needs a way
            to stop it (WCAG 2.2.2). */}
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
                  onClick={() => go(tabIndex)}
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
                  onClick={() => go(dotIndex)}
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

          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden font-display text-[0.8125rem] font-bold tabular-nums text-brand-100/70 lg:block">
              {String(index + 1).padStart(2, "0")}
              <span className="text-brand-200/40"> / {String(COUNT).padStart(2, "0")}</span>
            </span>
            <button
              type="button"
              onClick={() => setPlaying((value) => !value)}
              aria-label={playing ? "Pause the carousel" : "Play the carousel"}
              className={controlClass}
            >
              {playing ? (
                <Pause aria-hidden className="size-4" />
              ) : (
                <Play aria-hidden className="size-4 translate-x-px" />
              )}
            </button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
