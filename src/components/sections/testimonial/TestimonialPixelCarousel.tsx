import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

gsap.registerPlugin(useGSAP);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Quote = {
  quote: string;
  name: string;
  role?: string;
  imageSrc?: string;
  imageAlt?: string;
};

export type TestimonialPixelCarouselProps = {
  number?: string;
  title?: string;
  label?: string;
  items?: Quote[];
  autoplay?: number;
  className?: string;
};

const DEFAULT_ITEMS: Quote[] = [
  {
    quote: "Exceptional communication and precision throughout the building process.",
    name: "Luke Fletcher",
    role: "Project Manager",
    imageSrc: "https://img.b2bpic.net/free-photo/smiley-man-standing-office-medium-shot_23-2148327019.jpg",
    imageAlt: "Smiley man standing in an office medium shot",
  },
  {
    quote: "Their engineering team consistently meets our complex structural requirements.",
    name: "Abigail Foster",
    role: "Lead Architect",
    imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-female-architect-place-work_329181-4281.jpg",
    imageAlt: "Portrait of beautiful female architect in place of work",
  },
  {
    quote: "Reliable and transparent. They are my go-to firm for all local projects.",
    name: "Caleb Barnes",
    role: "Property Developer",
    imageSrc: "https://img.b2bpic.net/free-photo/thoughtful-mature-person-reading-educational-papers-university-library_482257-127645.jpg",
    imageAlt: "Thoughtful mature person reading educational papers in a university library",
  },
  {
    quote: "Safety was prioritized at every stage. A highly professional construction team.",
    name: "Holly Price",
    role: "Civil Engineer",
    imageSrc: "https://img.b2bpic.net/free-photo/friendly-female-architect-with-helmet_23-2147702530.jpg",
    imageAlt: "Friendly female architect with helmet",
  },
];

const GLYPHS = " .:*+<>/oO#";
const LEFT = [0, 1, 0, 1, 0, 0, 0, 1, 0];
const RIGHT = [0, 1, 0, 0, 0, 1, 0, 1, 0];
const VISIBLE = 3;

const Pixels = ({ cells }: { cells: number[] }) => (
  <div aria-hidden="true" className="grid size-3 grid-cols-3 gap-px">
    {cells.map((on, index) => (
      <div key={index} className={on ? "bg-accent" : ""} />
    ))}
  </div>
);

const TestimonialPixelCarousel = ({
  number = "06",
  title = "Client Voices",
  label = "REVIEWS",
  items = DEFAULT_ITEMS,
  autoplay = 6,
  className,
}: TestimonialPixelCarouselProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const rootRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const goRef = useRef<(index: number) => void>(() => {});
  const [selected, setSelected] = useState(0);

  const count = items.length;

  useGSAP(
    () => {
      const root = deckRef.current;
      if (!root || !count) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-item]", root);
      const shades = cards.map((el) => el.querySelector<HTMLElement>("[data-shade]"));
      const dots = gsap.utils.toArray<HTMLElement>("[data-dot]", root);
      const fills = gsap.utils.toArray<HTMLElement>("[data-fill]", root);
      const tilt = root.querySelector<HTMLElement>("[data-tilt]");
      const isReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const HALF = 0.45;
      let active = 0;
      let tl: gsap.core.Timeline | null = null;
      let timer: gsap.core.Tween | null = null;
      let visible = true;
      let entered = isReduce;

      const depthOf = (i: number) => (i - active + count) % count;
      const slot = (d: number) => ({
        y: `${1.25 * Math.min(d, VISIBLE - 1)}em`,
        scale: 1 - 0.05 * Math.min(d, VISIBLE - 1),
        x: 0,
        rotation: 0,
        opacity: d < VISIBLE ? 1 : 0,
        zIndex: count - d,
      });
      const shadeOf = (d: number) => ({ opacity: Math.min(d, VISIBLE - 1) * 0.08 });

      const sync = () => {
        if (!timer) return;
        if (visible) timer.resume();
        else timer.pause();
      };

      const startTimer = () => {
        timer?.kill();
        timer = null;
        gsap.set(fills, { scaleX: 0 });
        if (count < 2 || autoplay <= 0) return;
        if (fills[active]) {
          timer = gsap.to(fills[active], {
            scaleX: 1,
            duration: autoplay,
            ease: "none",
            onComplete: () => goRef.current((active + 1) % count),
          });
          sync();
        }
      };

      const place = (out = -1) => {
        tl?.kill();
        tl = gsap.timeline();
        cards.forEach((el, i) => {
          const d = depthOf(i);
          const { zIndex, ...rest } = slot(d);
          el.setAttribute("aria-hidden", d === 0 ? "false" : "true");
          const flying = Math.abs(Number(gsap.getProperty(el, "x"))) > 1;
          if ((i === out || (flying && d !== 0)) && !isReduce) {
            const w = el.offsetWidth;
            const narrow = window.innerWidth < 768;
            const room =
              window.innerWidth -
              el.getBoundingClientRect().left +
              Number(gsap.getProperty(el, "x")) -
              w * (narrow ? 0.85 : 0.6);
            const x = Math.max(w * 0.35, Math.min(w * 1.12, room));
            tl!
              .set(el, { zIndex: count + 1 }, 0)
              .to(el, { x, rotation: 6, scale: narrow ? 0.9 : 1, duration: HALF, ease: "power2.out" }, 0)
              .call(() => {
                el.dataset.status = "inactive";
              }, [], HALF)
              .set(el, { zIndex }, HALF)
              .to(el, { ...rest, opacity: 1, duration: HALF, ease: "power3.inOut" }, HALF);
            if (d >= VISIBLE) tl!.to(el, { opacity: 0, duration: 0.25, ease: "power1.out" }, HALF * 2 - 0.15);
            if (shades[i]) tl!.to(shades[i], { ...shadeOf(d), duration: HALF, ease: "power2.inOut" }, HALF);
            return;
          }
          el.dataset.status = d === 0 ? "active" : "inactive";
          const dur = isReduce ? 0 : 0.6;
          if (shades[i]) tl!.to(shades[i], { ...shadeOf(d), duration: dur, ease: "power3.out" }, 0);
          tl!.set(el, { zIndex }, 0).to(el, { ...rest, duration: dur, ease: "power3.out" }, 0);
        });
      };

      const goTo = (next: number) => {
        if (next === active || next < 0 || next >= count) return;
        const out = active;
        active = next;
        setSelected(next);
        dots.forEach((dot, i) => {
          dot.toggleAttribute("data-active", i === active);
          if (i === active) dot.setAttribute("aria-current", "true");
          else dot.removeAttribute("aria-current");
        });
        place(out);
        startTimer();
      };
      goRef.current = goTo;

      cards.forEach((el, i) => {
        gsap.set(el, { ...slot(depthOf(i)), transformOrigin: "50% 100%" });
        if (shades[i]) gsap.set(shades[i], shadeOf(depthOf(i)));
      });

      if (!isReduce && tilt) {
        gsap.set(tilt, { rotationX: 24, rotationY: -10, y: 80, z: -180, transformOrigin: "50% 100%" });
        gsap.set(root, { opacity: 0 });
      }

      const enter = () => {
        if (entered || !tilt) return;
        entered = true;
        gsap.to(root, { opacity: 1, duration: 0.8, ease: "power2.out" });
        gsap.to(tilt, { rotationX: 0, rotationY: 0, y: 0, z: 0, duration: 1.4, ease: "expo.out" });
      };

      let inView = true;
      const onVisibility = () => {
        visible = !document.hidden && inView;
        sync();
      };
      const io = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        if (inView) enter();
        onVisibility();
      });
      io.observe(root);
      document.addEventListener("visibilitychange", onVisibility);
      startTimer();

      return () => {
        io.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        goRef.current = () => {};
      };
    },
    { scope: deckRef, dependencies: [count, autoplay] },
  );

  const many = count > 1;

  return (
    <section ref={rootRef} aria-label={title} className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}>
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center">
          <ScrambleLabel
            text={number}
            chars={GLYPHS}
            duration={0.5}
            className="text-[length:var(--text-h3)] leading-none text-accent tabular-nums"
          />
          <div className="relative mt-[0.5rem] w-full py-[0.35em] text-[length:var(--text-h1)]">
            <motion.div
              aria-hidden="true"
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: kit.ease }}
              className="absolute inset-x-0 top-0 h-px origin-center bg-border"
            />
            <div className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
              <motion.h2
                initial={reduce ? false : { y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
                className="text-balance uppercase leading-[var(--heading-leading)] tracking-[var(--heading-tracking)]"
              >
                {title}
              </motion.h2>
            </div>
            <motion.div
              aria-hidden="true"
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: kit.ease }}
              className="absolute inset-x-0 bottom-0 h-px origin-center bg-border"
            />
            {label && (
              <ScrambleLabel
                text={label}
                chars={GLYPHS}
                duration={0.5}
                className="absolute bottom-[0.3rem] left-0 hidden whitespace-nowrap text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground lg:block"
              />
            )}
          </div>
        </div>

        {/* Swinging Quote Card Container */}
        <div
          ref={deckRef}
          role="region"
          aria-roledescription="carousel"
          aria-label={title}
          className="mx-auto mt-[clamp(2.5rem,5vw,4.5rem)] flex w-full max-w-[54em] flex-col items-center gap-8 [perspective:1600px]"
        >
          <div data-tilt className="grid w-full min-h-[22rem] md:min-h-[20rem]">
            {items.map((item, i) => (
              <div
                key={i}
                data-item
                data-effect-copy
                data-status={i === 0 ? "active" : "inactive"}
                aria-hidden={i !== 0}
                className="kit-card relative col-start-1 row-start-1 flex min-w-0 flex-col justify-between gap-6 overflow-hidden p-[clamp(1.5rem,3vw,3rem)] text-card-foreground shadow-[0_1.5em_3em_-1.5em_transparent] transition-shadow duration-500 ease-out data-[status=active]:shadow-[0_1.5em_3em_-1.5em_color-mix(in_srgb,var(--accent)_20%,transparent)] [backface-visibility:hidden]"
              >
                {/* Card Top: Client Photo / Avatar & Badge */}
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-3">
                    {item.imageSrc && (
                      <div className="relative size-12 shrink-0 overflow-hidden rounded-none border border-border bg-background">
                        <Media
                          src={item.imageSrc}
                          alt={item.imageAlt ?? item.name}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div>
                      <h3 className="text-[length:var(--text-small)] font-mono uppercase tracking-wide text-foreground">
                        {item.name}
                      </h3>
                      {item.role && (
                        <p className="text-[length:var(--text-small)] text-muted-foreground">
                          {item.role}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[length:var(--text-label)] text-accent">
                      [{String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}]
                    </span>
                  </div>
                </div>

                {/* Card Body: Quote */}
                <p
                  data-quote
                  className="font-heading text-[length:calc(var(--text-h2)*0.65)] lg:text-[length:calc(var(--text-h2)*0.85)] font-medium leading-[1.2] tracking-[var(--heading-tracking)] text-balance [overflow-wrap:anywhere]"
                >
                  "{item.quote}"
                </p>

                {/* Card Bottom / Footer accent */}
                <div data-meta className="flex items-center gap-2 border-t border-border/60 pt-3">
                  <div aria-hidden="true" className="size-1.5 bg-accent shrink-0" />
                  <span className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    Verified Client Review
                  </span>
                </div>

                {/* Card Depth Shade */}
                <div
                  data-shade
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-background opacity-0"
                />
              </div>
            ))}
          </div>

          {/* Navigation Dots and Arrows */}
          {many && (
            <div className="flex flex-col items-center gap-4 mt-2">
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() => goRef.current((selected - 1 + count) % count)}
                  className="grid size-[2.125rem] place-items-center bg-card border border-border hover:border-accent transition-colors duration-300"
                >
                  <Pixels cells={LEFT} />
                </button>

                <div className="flex items-center gap-2">
                  {items.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Show testimonial ${i + 1}`}
                      aria-current={i === selected ? "true" : undefined}
                      data-dot
                      data-active={i === 0 || undefined}
                      onClick={() => goRef.current(i)}
                      className="group/dot cursor-pointer p-1"
                    >
                      <div className="relative h-2 w-2 overflow-hidden rounded-none border border-accent/40 bg-card transition-[width] duration-500 group-data-[active]/dot:w-10">
                        <div
                          data-fill
                          className="absolute inset-0 origin-left bg-accent"
                          style={{ transform: "scaleX(0)" }}
                        />
                      </div>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() => goRef.current((selected + 1) % count)}
                  className="grid size-[2.125rem] place-items-center bg-card border border-border hover:border-accent transition-colors duration-300"
                >
                  <Pixels cells={RIGHT} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TestimonialPixelCarousel;
