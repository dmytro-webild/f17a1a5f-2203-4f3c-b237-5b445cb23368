import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import GlyphPhoto from "@/components/kit/GlyphPhoto";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import { useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Quote = { quote: string; name: string; role?: string; imageSrc?: string; imageAlt?: string };

type TestimonialPixelCarouselProps = {
  number?: string;
  title?: string;
  label?: string;
  items?: Quote[];
  className?: string;
};

const PEXELS = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;

const DEFAULT_ITEMS: Quote[] = [
  {
    quote: "Northvane wrote our first check before we had a deck, then spent a year in the trenches with us.",
    name: "Grace Tan",
    role: "Founder, Ledgerline",
    imageSrc: PEXELS(15780884),
  },
  {
    quote: "They understood the infrastructure from day one and never asked us to bend the roadmap for a round.",
    name: "Tariq Haddad",
    role: "CEO, Corelay",
    imageSrc: PEXELS(2379004),
  },
];

const GLYPHS = " .:*+<>/oO#";
const LEFT = [0, 1, 0, 1, 0, 0, 0, 1, 0];
const RIGHT = [0, 1, 0, 0, 0, 1, 0, 1, 0];

const Pixels = ({ cells }: { cells: number[] }) => (
  <div aria-hidden="true" className="grid size-3 grid-cols-3 gap-px">
    {cells.map((on, index) => (
      <div key={index} className={on ? "bg-accent" : ""} />
    ))}
  </div>
);

const TestimonialPixelCarousel = ({ number = "07", title = "Founders", label = "SEC-07", items = DEFAULT_ITEMS, className }: TestimonialPixelCarouselProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [emblaRef, embla] = useEmblaCarousel({ align: "start", loop: false });
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef, "150%");
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (embla) setSelected(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    embla.on("select", onSelect);
    embla.on("reInit", onSelect);
    return () => {
      embla.off("select", onSelect);
      embla.off("reInit", onSelect);
    };
  }, [embla, onSelect]);

  const many = items.length > 1;

  return (
    <section ref={sectionRef} aria-label={title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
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

        <div ref={emblaRef} className="mt-[clamp(1.5rem,3vw,3rem)] cursor-grab overflow-hidden active:cursor-grabbing">
          <div className="-mr-2 flex touch-pan-y">
            {items.map((item, index) => {
              const active = index === selected;
              return (
                <div
                  key={index}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${items.length}`}
                  className="flex min-w-0 shrink-0 grow-0 basis-full pr-2"
                >
                  <div className="kit-card grid w-full grid-cols-1 gap-[clamp(1.5rem,3vw,3rem)] p-[clamp(1.25rem,2vw,1.75rem)] text-card-foreground lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
                  {item.imageSrc ? (
                    <GlyphPhoto src={item.imageSrc} alt={item.imageAlt ?? item.name} className="hidden aspect-[4/5] lg:block">
                      <ImageScrollParallax
                        imageSrc={item.imageSrc}
                        imageAlt={item.imageAlt ?? item.name}
                        strength={0.12}
                        className="absolute inset-0 aspect-auto h-full rounded-none bg-background"
                      />
                    </GlyphPhoto>
                  ) : (
                    <div className="hidden lg:block" />
                  )}
                  <div className="flex min-w-0 flex-col">
                    <div className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
                      <motion.p
                        initial={false}
                        animate={reduce || active ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
                        transition={
                          active
                            ? { duration: kit.slow, ease: kit.ease, delay: reduce ? 0 : 0.25 }
                            : { duration: kit.fast, ease: kit.easeInOut }
                        }
                        className="max-w-[30ch] text-balance text-[length:calc(var(--text-h2)*0.5)] leading-[1.15] tracking-[-0.02em]"
                      >
                        {item.quote}
                      </motion.p>
                    </div>
                    <div className="mt-auto flex flex-col pt-[clamp(2rem,4vw,3.5rem)]">
                      <div className="flex items-center gap-3 border-t border-border py-3 last:border-b">
                        {item.imageSrc && (
                          <Media
                            src={item.imageSrc}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            decoding="async"
                            className="size-10 shrink-0 object-cover lg:hidden"
                          />
                        )}
                        <div aria-hidden="true" className="size-1.5 shrink-0 bg-accent" />
                        <h3 className="min-w-0 text-[length:var(--text-small)] uppercase leading-[1.2] tracking-[-0.01em] [overflow-wrap:anywhere]">
                          {item.name}
                        </h3>
                      </div>
                      {item.role && (
                        <div className="flex items-center gap-3 border-t border-border py-3 last:border-b">
                          <p className="min-w-0 text-[length:var(--text-small)] leading-[1.2] text-muted-foreground">{item.role}</p>
                        </div>
                      )}
                    </div>
                  </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {many && (
          <div className="mt-[clamp(2rem,4vw,3.5rem)] flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => embla?.scrollPrev()}
              className="grid size-[2.125rem] place-items-center bg-card transition-opacity duration-300 disabled:opacity-40"
              disabled={selected === 0}
            >
              <Pixels cells={LEFT} />
            </button>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {items.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Go to ${index + 1}`}
                  aria-current={index === selected}
                  onClick={() => embla?.scrollTo(index)}
                  className={cn("size-3 border border-accent transition-colors duration-300", index === selected ? "bg-accent" : "bg-transparent")}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next"
              onClick={() => embla?.scrollNext()}
              className="grid size-[2.125rem] place-items-center bg-card transition-opacity duration-300 disabled:opacity-40"
              disabled={selected === items.length - 1}
            >
              <Pixels cells={RIGHT} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialPixelCarousel;
