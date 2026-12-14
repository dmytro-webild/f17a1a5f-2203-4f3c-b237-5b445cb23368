import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import GlyphPhoto from "@/components/kit/GlyphPhoto";
import SpatialCardSlider, { type SpatialCardItem } from "@/components/showcase/SpatialCardSlider";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const GLYPHS = " .:*+<>/oO#";

export type ServiceItem = {
  title: string;
  description?: string;
  tag?: string;
  href?: string;
  imageSrc?: string;
  imageAlt?: string;
};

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
  {
    title: "Civil Infrastructure",
    description: "High-grade civil infrastructure engineering for bridges, highways, and public works.",
    tag: "Civil",
    href: "#contact",
    imageSrc: "https://img.b2bpic.net/free-photo/low-angle-shot-big-blue-metal-bridge-sunny-day_181624-2755.jpg?_wi=1",
    imageAlt: "Civil Infrastructure Engineering"
  },
  {
    title: "Urban Master Planning",
    description: "Sustainable urban design and land development planning for high-density modern spaces.",
    tag: "Planning",
    href: "#contact",
    imageSrc: "https://img.b2bpic.net/free-photo/rendering-miniature-world_23-2150879856.jpg",
    imageAlt: "Rendering of a miniature world"
  },
  {
    title: "Commercial Construction",
    description: "Large-scale commercial building projects built to strict safety and engineering codes.",
    tag: "Commercial",
    href: "#contact",
    imageSrc: "https://img.b2bpic.net/free-photo/spacious-residential-complex-waterfront-with-reflection-modern-building-construction_169016-69211.jpg",
    imageAlt: "Spacious residential complex on the waterfront with reflection modern building under construction"
  },
  {
    title: "Steel Frame Engineering",
    description: "Precision structural steel frameworks designed for maximum durability and stability.",
    tag: "Structural",
    href: "#contact",
    imageSrc: "https://img.b2bpic.net/free-photo/low-angle-view-skyscrapers_1359-44.jpg",
    imageAlt: "low angle view of skyscrapers"
  },
  {
    title: "Eco-Friendly Building",
    description: "Sustainable construction practices reducing energy costs and environmental footprint.",
    tag: "Eco",
    href: "#contact",
    imageSrc: "https://img.b2bpic.net/free-photo/view-city-with-apartment-buildings-green-vegetation_23-2150439373.jpg",
    imageAlt: "View of city with apartment buildings and green vegetation"
  },
  {
    title: "Foundation Engineering",
    description: "Robust deep foundation designs engineered to support complex structural loads.",
    tag: "Foundation",
    href: "#contact",
    imageSrc: "https://img.b2bpic.net/free-photo/building-construction_1122-1168.jpg",
    imageAlt: "Building under construction"
  }
];

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const ServicesPixelBoxes = ({
  number = "02",
  label = "SERVICES",
  title = "Engineering Services",
  description,
  imageSrc = "https://img.b2bpic.net/free-photo/low-angle-shot-big-blue-metal-bridge-sunny-day_181624-2755.jpg",
  imageAlt = "Low angle shot of a big blue metal bridge on a sunny day",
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

  const sliderItems: SpatialCardItem[] = items.map((item, index) => ({
    title: item.title,
    description: item.description,
    tag: item.tag,
    href: item.href,
    imageSrc: item.imageSrc || imageSrc || `https://img.b2bpic.net/free-photo/people-working-construction-site_23-2151889144.jpg`,
    imageAlt: item.imageAlt || item.title
  }));

  return (
    <section aria-label={title} data-scene className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}>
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
                className="max-w-[46ch] text-balance text-[length:var(--text-body-lg)] leading-[1.4] tracking-[-0.02em] text-muted-foreground mx-auto text-center"
              >
                {description}
              </motion.p>
            </div>
          )}
        </motion.div>

        {imageSrc && (
          <div ref={windowRef} className="mt-[clamp(1.5rem,3vw,3rem)]">
            <motion.div style={{ clipPath: reduce ? "none" : clip }} className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-[16/7]">
              <GlyphPhoto src={imageSrc} alt={imageAlt} className="absolute inset-0">
                <ImageScrollParallax imageSrc={imageSrc} imageAlt={imageAlt} strength={0.12} className="absolute inset-0 aspect-auto h-full rounded-none" />
              </GlyphPhoto>
            </motion.div>
          </div>
        )}

        <div className="mt-8">
          <SpatialCardSlider items={sliderItems} prevLabel="Prev" nextLabel="Next" ariaLabel="Construction & Infrastructure Services" />
        </div>
      </div>
    </section>
  );
};

export default ServicesPixelBoxes;
