import { motion, useReducedMotion, type Variants } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import HorizontalScrollSection from "@/components/animation/HorizontalScrollSection";
import GlyphPhoto from "@/components/kit/GlyphPhoto";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type GalleryItem = { title: string; description?: string; tag?: string; imageSrc: string; imageAlt?: string };

type GalleryGlyphRailProps = {
  number?: string;
  title?: string;
  code?: string;
  items?: GalleryItem[];
  ariaLabel?: string;
  className?: string;
};

const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

const GLYPHS = " .:*+<>/oO#";
const ARROW = [0, 1, 0, 0, 0, 1, 0, 1, 0];

const hash = (a: number) => {
  const s = Math.sin(a * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const Pixels = ({ cells, className }: { cells: number[]; className?: string }) => (
  <div aria-hidden="true" className={cn("grid size-3 shrink-0 grid-cols-3 gap-px", className)}>
    {cells.map((on, index) => (
      <div key={index} className={on ? "bg-accent" : ""} />
    ))}
  </div>
);

const defaults: GalleryItem[] = [
  { title: "Compute for every lab", description: "Bare metal clusters rented by the hour to teams training their first models.", tag: "Infrastructure", imageSrc: px(4508751), imageAlt: "Server aisle in a data centre" },
  { title: "Robots that learn on the line", description: "Vision models that teach factory arms a new task in an afternoon.", tag: "AI", imageSrc: px(3913031), imageAlt: "Robotic arm in a lab" },
  { title: "Treasury on autopilot", description: "Cash management for startups that moves idle money while the team sleeps.", tag: "Fintech", imageSrc: px(3861969), imageAlt: "Laptop showing charts" },
  { title: "Uptime you can read", description: "One console for every alert, built by engineers who were paged too often.", tag: "Infrastructure", imageSrc: px(3862132), imageAlt: "Operator at a monitoring desk" },
  { title: "Underwriting in minutes", description: "Credit models for small lenders, trained on data they already own.", tag: "Fintech", imageSrc: px(1181467), imageAlt: "Analyst working at a laptop" },
];

const GalleryGlyphRail = ({ number = "04", title = "Portfolio", code = "SEC-04", items = defaults, ariaLabel, className }: GalleryGlyphRailProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const live = !reduce;

  const cardVariants: Variants = {
    hidden: { clipPath: "inset(100% 0% 0% 0%)", y: 48 },
    show: (delay: number) => ({
      clipPath: "inset(0% 0% 0% 0%)",
      y: 0,
      transition: { duration: kit.slow, ease: kit.easeInOut, delay },
    }),
  };

  const header = (
    <div className="flex flex-col items-center text-center">
      {number && <ScrambleLabel text={number} chars={GLYPHS} duration={0.5} className="text-[length:var(--text-h3)] leading-none text-accent tabular-nums" />}
      <div className="relative mt-[0.5rem] w-full py-[0.35em] text-[length:var(--text-h1)]">
        <motion.div
          aria-hidden="true"
          initial={live ? { scaleX: 0 } : false}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: kit.ease }}
          className="absolute inset-x-0 top-0 h-px origin-center bg-border"
        />
        <div className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
          <motion.h2
            initial={live ? { y: "100%" } : false}
            whileInView={{ y: "0%" }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
            className="text-balance uppercase leading-[var(--heading-leading)]"
          >
            {title}
          </motion.h2>
        </div>
        <motion.div
          aria-hidden="true"
          initial={live ? { scaleX: 0 } : false}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: kit.ease }}
          className="absolute inset-x-0 bottom-0 h-px origin-center bg-border"
        />
        {code && <ScrambleLabel text={code} chars={GLYPHS} duration={0.5} className="absolute bottom-[0.3rem] left-0 hidden whitespace-nowrap text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground lg:block" />}
      </div>
    </div>
  );

  return (
    <section aria-label={ariaLabel ?? title ?? "Gallery"} data-scene className={cn("relative text-foreground", className)}>
      <HorizontalScrollSection
        compact
        progress={false}
        header={header}
        headerClassName="mx-auto w-[var(--container)] max-w-none px-0"
        trackClassName="gap-[0.5rem] px-[calc((100vw-var(--container))/2)] md:gap-[0.5rem]"
      >
        {items.map((item, index) => (
          <motion.article
            key={index}
            initial={live ? "hidden" : false}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="flex w-[82vw] lg:w-[min(46vw,calc((100svh-28rem)*16/9+2*clamp(1.25rem,2vw,1.75rem)))]"
          >
            <motion.div custom={hash(index + 1) * 0.3} variants={cardVariants} className="kit-card flex w-full flex-col p-[clamp(1.25rem,2vw,1.75rem)]">
              <div className="flex items-start justify-between gap-3">
                <h3 className="min-w-0 text-balance text-[length:var(--text-h3)] uppercase leading-[1.05] tracking-[var(--heading-tracking)] text-card-foreground [overflow-wrap:anywhere]">{item.title}</h3>
                {item.tag ? (
                  <p className="shrink-0 whitespace-nowrap bg-background px-[0.6rem] py-[0.45rem] text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-card-foreground">{item.tag}</p>
                ) : (
                  <Pixels cells={ARROW} className="mt-[0.2em]" />
                )}
              </div>
              <div className="relative mt-[clamp(1rem,1.5vw,1.25rem)] aspect-[16/9] w-full">
                <GlyphPhoto src={item.imageSrc} alt={item.imageAlt ?? item.title} eager priority={index < 2} className="absolute inset-0" />
              </div>
              {item.description && <p className="mt-auto line-clamp-2 max-w-[40ch] text-balance pt-[clamp(1rem,1.5vw,1.25rem)] text-[length:var(--text-body)] leading-[1.35] text-muted-foreground">{item.description}</p>}
            </motion.div>
          </motion.article>
        ))}
      </HorizontalScrollSection>
    </section>
  );
};

export default GalleryGlyphRail;
