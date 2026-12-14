import { useRef } from "react";
import { motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import FitWordmark from "@/components/kit/FitWordmark";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const GLYPHS = " .:*+<>/oO#";
const COLUMNS = 12;
const lag = (i: number) => (((i * 7919) % 13) / 13) * 0.25;

const hash = (a: number) => {
  const s = Math.sin(a * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

type FooterLink = { text: string; href: string };
type FooterColumn = { title: string; links: FooterLink[] };

type FooterIndexColumnsProps = {
  brand?: string;
  columns?: FooterColumn[];
  infoLabel?: string;
  statement?: string;
  copyright?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: "Sections",
    links: [
      { text: "Home", href: "#" },
      { text: "About", href: "#about" },
      { text: "Approach", href: "#process" },
      { text: "Team", href: "#team" },
      { text: "Portfolio", href: "#gallery" },
      { text: "Careers", href: "#careers" },
    ],
  },
  {
    title: "Connect",
    links: [
      { text: "Contact", href: "#contact" },
      { text: "X", href: "#" },
      { text: "LinkedIn", href: "#" },
      { text: "Press kit", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { text: "Terms", href: "#" },
      { text: "Disclosures", href: "#" },
    ],
  },
];

const FooterIndexColumns = ({
  brand = "Northvane",
  columns = DEFAULT_COLUMNS,
  infoLabel = "Info",
  statement = "Northvane Capital is an early-stage venture firm in New York. We write the first check for founders building durable companies in software, finance and applied AI.",
  copyright = "© Northvane Capital 2026",
  ariaLabel,
  className,
}: FooterIndexColumnsProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const wrapRef = useRef<HTMLElement>(null);
  const play = useInView(wrapRef, { once: true, amount: 0.25 });
  const state = reduce || play ? "shown" : "hidden";

  const cardVariants: Variants = {
    hidden: { clipPath: "inset(100% 0% 0% 0%)", y: 48 },
    shown: (delay: number) => ({
      clipPath: "inset(0% 0% 0% 0%)",
      y: 0,
      transition: { duration: kit.slow, ease: kit.easeInOut, delay },
    }),
  };

  return (
    <section
      ref={wrapRef}
      aria-label={ariaLabel ?? "Footer"}
      className={cn("relative w-full", className)}
    >
        <motion.footer
          initial={reduce ? false : "hidden"}
          animate={state}
          className="relative w-full pb-[clamp(0.75rem,1.5vw,1.25rem)] pt-[var(--section-space)] text-foreground"
        >
          <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2rem,5vw,4rem)]">
            <ul className="grid grid-cols-1 gap-2 lg:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]">
              {columns.map((column, c) => (
                <li key={column.title + c} className="flex min-w-0">
                  <motion.nav
                    aria-label={column.title}
                    custom={hash(c + 1) * 0.3}
                    variants={cardVariants}
                    className="kit-card flex w-full min-w-0 flex-col p-[clamp(1.25rem,2vw,1.75rem)]"
                  >
                    <h3 className="text-[length:var(--text-h3)] uppercase leading-[1.05] tracking-[var(--heading-tracking)] [overflow-wrap:anywhere]">{column.title}</h3>
                    <ul className="mt-auto flex flex-col pt-[clamp(1.5rem,3vw,2.5rem)]">
                      {column.links.map((link, l) => (
                        <li key={link.text + l} className="border-t border-border last:border-b">
                          <a href={link.href} className="group flex items-center gap-3 py-3">
                            <div aria-hidden="true" className="size-1.5 shrink-0 bg-accent" />
                            <p className="min-w-0 text-[length:var(--text-small)] uppercase leading-[1.2] tracking-[-0.01em] transition-colors duration-300 group-hover:text-accent [overflow-wrap:anywhere]">{link.text}</p>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </motion.nav>
                </li>
              ))}
              {(infoLabel || statement || copyright) && (
                <li className="flex min-w-0">
                  <motion.div
                    custom={hash(columns.length + 1) * 0.3}
                    variants={cardVariants}
                    className="kit-card flex w-full min-w-0 flex-col p-[clamp(1.25rem,2vw,1.75rem)]"
                  >
                    {infoLabel && <h3 className="text-[length:var(--text-h3)] uppercase leading-[1.05] tracking-[var(--heading-tracking)] [overflow-wrap:anywhere]">{infoLabel}</h3>}
                    {statement && <p className="mt-4 max-w-[36ch] text-balance text-[length:var(--text-body)] leading-[1.35] text-muted-foreground">{statement}</p>}
                    {copyright && (
                      <div className="mt-auto pt-[clamp(1.5rem,3vw,2.5rem)]">
                        <ScrambleLabel
                          text={copyright}
                          chars={GLYPHS}
                          duration={0.5}
                          delay={0.4}
                          start={play}
                          className="text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground"
                        />
                      </div>
                    )}
                  </motion.div>
                </li>
              )}
            </ul>

            {brand && (
              <div className="relative">
                <FitWordmark words={[brand]} heightRatio={0.3} className="w-full uppercase tracking-[-0.05em] text-accent" />
                {!reduce && (
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex overflow-hidden">
                    {Array.from({ length: COLUMNS }, (_, i) => (
                      <motion.div
                        key={i}
                        variants={{ hidden: { y: "0%" }, shown: { y: "-101%" } }}
                        transition={{ duration: kit.slow / (1.2 + lag(i) * 4), ease: kit.easeInOut, delay: 0.3 + lag(i) }}
                        className="-mx-px h-full flex-1 bg-background will-change-transform"
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.footer>
    </section>
  );
};

export default FooterIndexColumns;
