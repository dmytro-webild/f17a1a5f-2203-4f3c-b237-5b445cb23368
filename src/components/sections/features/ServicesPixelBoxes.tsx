import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import GlyphPhoto from "@/components/kit/GlyphPhoto";
import SpreadingCardStack from "@/components/animation/SpreadingCardStack";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const GLYPHS = " .:*+<>/oO#";

const ARROW = [0, 1, 0, 0, 0, 1, 0, 1, 0];

type ServiceItem = { title: string; description?: string; tag?: string; href?: string };

type ServicesPixelBoxesProps = {
  number?: string;
  label?: string;
  title?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  items?: ServiceItem[];
  className?: string;
};

const DEFAULT_ITEMS: ServiceItem[] = [
  { title: "Pre-seed and seed", description: "First checks for technical founders with a sharp idea and a working prototype.", tag: "Invest" },
  { title: "Series A and B", description: "Lead and follow-on rounds once the product finds pull and the team needs fuel.", tag: "Invest" },
  { title: "Technical hiring", description: "A bench of engineers and operators we trust, ready for your first ten hires.", tag: "Platform" },
  { title: "Go to market", description: "Intros to design partners, pricing reviews and a first enterprise sales playbook.", tag: "Platform" },
  { title: "Fundraising", description: "Round planning, deck reviews and warm intros to the funds that lead your next raise.", tag: "Capital" },
  { title: "Founder network", description: "Monthly dinners in New York with founders two years ahead of you.", tag: "Community" },
];

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const ServicesPixelBoxes = ({
  number = "02",
  label = "SEC-02",
  title = "What we do",
  description,
  imageSrc = "https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?auto=compress&cs=tinysrgb&w=1600",
  imageAlt = "",
  items = DEFAULT_ITEMS,
  className,
}: ServicesPixelBoxesProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const windowRef = useRef<HTMLDivElement>(null);
  const [desktop, setDesktop] = useState(true);
  const hidden = reduce ? false : "hidden";

  useEffect(() => {
    const query = window.matchMedia("(min-width: 880px)");
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({ target: windowRef, offset: ["start end", "center center"] });
  const clip = useTransform(scrollYProgress, (value) => {
    const grow = 1 - clamp01(value);
    const x = (desktop ? 35 : 20) * grow;
    const y = (desktop ? 27.1 : 23.3) * grow;
    return `inset(${y.toFixed(2)}% ${x.toFixed(2)}% ${y.toFixed(2)}% ${x.toFixed(2)}%)`;
  });

  return (
    <section aria-label={title} data-scene className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <motion.div initial={hidden} whileInView="shown" viewport={{ once: true, margin: "0px 0px -10% 0px" }} className="relative">
          <ScrambleLabel text={number} chars={GLYPHS} duration={0.5} className="mx-auto w-fit whitespace-nowrap tabular-nums text-[length:var(--text-h3)] leading-none tracking-[var(--heading-tracking)] text-accent" />
          <div className="relative mt-[0.5rem] py-[0.35em] text-[length:var(--text-h1)]">
            <motion.div
              aria-hidden="true"
              variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 0.9, ease: kit.ease } } }}
              className="absolute inset-x-0 top-0 h-px origin-center bg-border"
            />
            <div className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
              <motion.h2
                variants={{ hidden: { y: "100%" }, shown: { y: "0%", transition: { duration: kit.base, ease: kit.ease, delay: 0.3 } } }}
                className="text-balance text-center uppercase leading-[var(--heading-leading)]"
              >
                {title}
              </motion.h2>
            </div>
            <motion.div
              aria-hidden="true"
              variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 0.9, ease: kit.ease } } }}
              className="absolute inset-x-0 bottom-0 h-px origin-center bg-border"
            />
            <ScrambleLabel text={label} chars={GLYPHS} duration={0.5} className="absolute bottom-[0.3rem] left-0 hidden whitespace-nowrap text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground lg:block" />
          </div>
          {description && (
            <div className="mt-[clamp(1rem,2vw,1.5rem)] overflow-hidden pb-[0.15em] -mb-[0.15em]">
              <motion.p
                variants={{ hidden: { y: "100%" }, shown: { y: "0%", transition: { duration: kit.slow, ease: kit.ease, delay: 0.4 } } }}
                className="max-w-[46ch] text-balance text-[length:var(--text-body-lg)] leading-[1.4] tracking-[-0.02em] text-muted-foreground"
              >
                {description}
              </motion.p>
            </div>
          )}
        </motion.div>

        <div ref={windowRef} className="mt-[clamp(1.5rem,3vw,3rem)]">
          <motion.div style={{ clipPath: reduce ? "none" : clip }} className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-[16/7]">
            <GlyphPhoto src={imageSrc} alt={imageAlt} className="absolute inset-0">
              <ImageScrollParallax imageSrc={imageSrc} imageAlt={imageAlt} strength={0.12} className="absolute inset-0 aspect-auto h-full rounded-none" />
            </GlyphPhoto>
          </motion.div>
        </div>

        <SpreadingCardStack
          items={items.map((item) => ({ title: item.title, description: item.description ?? "", imageSrc: "" }))}
          className="mt-2 py-0"
          gridClassName="max-w-none grid-cols-1 gap-2 px-0 md:grid-cols-2 md:gap-2 xl:grid-cols-3"
          renderItem={(index) => {
            const item = items[index];
            const content = (
              <>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-balance text-[length:var(--text-h3)] uppercase leading-[1.05] tracking-[var(--heading-tracking)] [overflow-wrap:anywhere]">{item.title}</h3>
                  <div aria-hidden="true" className={cn("grid size-3 shrink-0 grid-cols-3 gap-px", item.href && "transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:translate-x-[0.25rem]")}>
                    {ARROW.map((on, cell) => (
                      <div key={cell} className={on ? "bg-accent" : ""} />
                    ))}
                  </div>
                </div>
                <div className="mt-auto flex flex-col gap-3 pt-[clamp(2rem,4vw,3.5rem)]">
                  {item.tag && (
                    <ScrambleLabel text={item.tag} chars={GLYPHS} duration={0.5} delay={0.4} className="w-fit whitespace-nowrap text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-accent" />
                  )}
                  {item.description && (
                    <p className="max-w-[30ch] text-balance text-[length:var(--text-body)] leading-[1.35] text-muted-foreground">{item.description}</p>
                  )}
                </div>
              </>
            );
            return item.href ? (
              <a href={item.href} className="group kit-card flex min-h-[clamp(12rem,18vw,15rem)] w-full flex-col p-[clamp(1.25rem,2vw,1.75rem)]">
                {content}
              </a>
            ) : (
              <div className="kit-card flex min-h-[clamp(12rem,18vw,15rem)] w-full flex-col p-[clamp(1.25rem,2vw,1.75rem)]">
                {content}
              </div>
            );
          }}
        />
      </div>
    </section>
  );
};

export default ServicesPixelBoxes;
