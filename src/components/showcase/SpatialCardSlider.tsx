import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useFullBleed } from "@/components/kit/useFullBleed";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import Media from "@/components/kit/Media";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const GLYPHS = " .:*+<>/oO#";

const ARROW = [0, 1, 0, 0, 0, 1, 0, 1, 0];

export type SpatialCardItem = {
  title: string;
  description?: string;
  tag?: string;
  href?: string;
  imageSrc: string;
  imageAlt?: string;
};

export type SpatialCardSliderProps = {
  items: SpatialCardItem[];
  curve?: number;
  autoplay?: number;
  prevLabel?: string;
  nextLabel?: string;
  ariaLabel?: string;
  className?: string;
};

const EASE = CustomEase.create("spatial-card-slider", "M0,0 C0.25,0.1 0,1 1,1");
const MIN_CARDS = 7;

const wrap = (value: number, size: number) => ((value % size) + size) % size;

const SpatialCardSlider = ({
  items,
  curve = 30,
  autoplay = 0,
  prevLabel = "Prev",
  nextLabel = "Next",
  ariaLabel = "Services Carousel",
  className,
}: SpatialCardSliderProps) => {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const goRef = useRef<(delta: number) => void>(() => {});
  const goToRef = useRef<(index: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const total = items.length;
  const count = total ? total * Math.ceil(MIN_CARDS / total) : 0;
  const cards = Array.from({ length: count }, (_, i) => items[i % total]);

  useEffect(() => {
    const stage = stageRef.current;
    const els = cardRefs.current.slice(0, count).filter((el): el is HTMLDivElement => !!el);
    if (!stage || !els.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { pos: 0 };
    let width = 0;
    let radius = 0;
    let step = 0;
    let shown = -1;
    let visible = false;
    const drag = { on: false, x: 0, start: 0, lx: 0, lt: 0, v: 0 };

    const measure = () => {
      width = els[0].offsetWidth;
      const gap = width * 0.08;
      step = ((window.matchMedia("(max-width: 767px)").matches ? curve * 1.5 : curve) * Math.PI) / 180;
      radius = (width + gap) / (2 * Math.sin(step / 2));
    };

    const render = () => {
      els.forEach((el, i) => {
        let offset = wrap(i - state.pos, count);
        if (offset > count / 2) offset -= count;
        const angle = offset * step;
        const fade = Math.min(Math.max(3 - Math.abs(offset), 0), 1);
        el.style.transform = `translate3d(${(Math.sin(angle) * radius).toFixed(2)}px, 0, ${((1 - Math.cos(angle)) * radius).toFixed(2)}px) rotateY(${((-angle * 180) / Math.PI).toFixed(3)}deg)`;
        el.style.opacity = fade.toFixed(3);
        el.style.visibility = fade > 0 ? "visible" : "hidden";
        el.style.zIndex = String(100 - Math.round(Math.abs(offset) * 10));
      });
      const now = wrap(Math.round(state.pos), total);
      if (now !== shown) {
        shown = now;
        setActive(now);
      }
    };

    let target = 0;
    const tweenTo = (next: number, duration: number) => {
      target = next;
      gsap.killTweensOf(state);
      gsap.to(state, { pos: next, duration: reduce ? 0 : duration, ease: EASE, onUpdate: render });
    };

    goRef.current = (delta) => tweenTo((drag.on ? Math.round(state.pos) : target) + delta, 1);
    goToRef.current = (index) => {
      const base = drag.on ? Math.round(state.pos) : target;
      let delta = wrap(index - base, total);
      if (delta > total / 2) delta -= total;
      tweenTo(base + delta, 1);
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      gsap.killTweensOf(state);
      stage.setPointerCapture(event.pointerId);
      drag.on = true;
      drag.x = drag.lx = event.clientX;
      drag.start = state.pos;
      drag.lt = performance.now();
      drag.v = 0;
      stage.dataset.dragging = "true";
    };
    const onMove = (event: PointerEvent) => {
      if (!drag.on) return;
      const now = performance.now();
      const dt = Math.max(now - drag.lt, 1);
      drag.v = drag.v * 0.6 + ((event.clientX - drag.lx) / dt) * 0.4;
      drag.lx = event.clientX;
      drag.lt = now;
      state.pos = drag.start - (event.clientX - drag.x) / (width * 1.08);
      render();
    };
    const onUp = () => {
      if (!drag.on) return;
      drag.on = false;
      stage.dataset.dragging = "false";
      const fling = performance.now() - drag.lt < 100 ? (-drag.v * 260) / (width * 1.08) : 0;
      tweenTo(Math.round(state.pos + Math.max(Math.min(fling, 3), -3)), 0.9);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    const resize = new ResizeObserver(() => {
      measure();
      render();
    });
    const timer = autoplay > 0 && !reduce ? window.setInterval(() => {
      if (visible && !drag.on && !gsap.isTweening(state) && !document.hidden) goRef.current(1);
    }, autoplay * 1000) : 0;

    measure();
    render();
    observer.observe(stage);
    resize.observe(els[0]);
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);

    return () => {
      window.clearInterval(timer);
      gsap.killTweensOf(state);
      observer.disconnect();
      resize.disconnect();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
    };
  }, [count, total, curve, autoplay]);

  return (
    <div ref={bleedRef} className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none py-6">
      <section aria-roledescription="carousel" aria-label={ariaLabel} className={cn("flex w-full flex-col items-center gap-[clamp(1.5rem,4svh,2.5rem)] overflow-x-clip", className)}>
        <div
          ref={stageRef}
          data-demo-stage
          data-dragging="false"
          className="grid w-full cursor-grab touch-pan-y select-none place-items-center [perspective:120em] data-[dragging=true]:cursor-grabbing py-4"
        >
          {cards.map((item, i) => {
            const cardContent = (
              <>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-image)] bg-muted border border-border/40">
                  <Media
                    src={item.imageSrc}
                    alt={item.imageAlt ?? item.title}
                    draggable={false}
                    loading={i < total ? "eager" : "lazy"}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  {item.tag && (
                    <div className="absolute top-2 left-2 z-10 bg-background/80 backdrop-blur-xs px-2 py-0.5 border border-border/60">
                      <ScrambleLabel text={item.tag} chars={GLYPHS} duration={0.5} className="text-[length:var(--text-label)] uppercase font-mono tracking-[var(--label-tracking)] text-accent" />
                    </div>
                  )}
                </div>
                <div data-effect-copy className="flex flex-col gap-2 pt-1 text-left">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[length:var(--text-h3)] font-heading uppercase leading-[1.05] tracking-[var(--heading-tracking)] text-foreground group-hover:text-accent transition-colors duration-300">
                      {item.title}
                    </h3>
                    <div aria-hidden="true" className={cn("grid size-3 shrink-0 grid-cols-3 gap-px mt-1", item.href && "transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:translate-x-1")}>
                      {ARROW.map((on, cell) => (
                        <div key={cell} className={on ? "bg-accent" : ""} />
                      ))}
                    </div>
                  </div>
                  {item.description && (
                    <p className="line-clamp-2 text-[length:var(--text-small)] leading-[1.35] text-muted-foreground">
                      {item.description}
                    </p>
                  )}
                </div>
              </>
            );

            return (
              <div
                key={i}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                aria-hidden={i % total !== active || i >= total ? true : undefined}
                className="flex w-[16em] flex-col gap-3 rounded-[var(--radius-card)] bg-card border border-border p-3 pb-4 text-card-foreground will-change-transform [grid-area:1/1] sm:w-[20em] md:w-[23em]"
              >
                {item.href ? (
                  <a href={item.href} className="group flex flex-col gap-3">
                    {cardContent}
                  </a>
                ) : (
                  <div className="group flex flex-col gap-3">
                    {cardContent}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => goRef.current(-1)}
            className="btn-secondary"
            aria-label="Previous service card"
          >
            <span className="btn-label">{prevLabel}</span>
          </button>
          
          <div className="flex items-center gap-1.5 px-2">
            {items.map((item, i) => (
              <button
                key={i}
                type="button"
                aria-label={item.title}
                aria-current={i === active ? true : undefined}
                onClick={() => goToRef.current(i)}
                className={cn(
                  "h-1.5 transition-all duration-300 rounded-none cursor-pointer",
                  i === active ? "w-6 bg-accent" : "w-1.5 bg-border hover:bg-muted-foreground"
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goRef.current(1)}
            className="btn-primary"
            aria-label="Next service card"
          >
            <span className="btn-label">{nextLabel}</span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default SpatialCardSlider;
