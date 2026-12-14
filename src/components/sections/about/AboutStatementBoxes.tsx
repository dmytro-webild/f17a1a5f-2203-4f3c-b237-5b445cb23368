import { motion, useReducedMotion, type Variants } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import ScrambleLabel from "@/components/kit/ScrambleLabel";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const GLYPHS = " .:*+<>/oO#";

const PLUS = [0, 1, 0, 1, 1, 1, 0, 1, 0];

type Fact = { title: string; value: string; description?: string };

type AboutStatementBoxesProps = {
  number?: string;
  label?: string;
  title?: string;
  tag?: string;
  description?: string;
  body?: string;
  items?: Fact[];
  className?: string;
};

const DEFAULT_ITEMS: Fact[] = [
  { title: "First checks", value: "$500K", description: "Up to $15M across pre-seed to Series B." },
  { title: "Companies", value: "86", description: "Backed since our first fund in 2016." },
  { title: "Base", value: "NYC", description: "Investing across North America." },
];

const hash = (a: number) => {
  const s = Math.sin(a * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const Pixels = ({ cells }: { cells: number[] }) => (
  <div aria-hidden="true" className="grid size-3 shrink-0 grid-cols-3 gap-px">
    {cells.map((on, index) => (
      <div key={index} className={on ? "bg-accent" : ""} />
    ))}
  </div>
);

const AboutStatementBoxes = ({
  number = "01",
  label = "SEC-01",
  title = "About",
  tag = "Ethos",
  description = "Ten years in early-stage venture, Northvane backs technical founders in New York and beyond before the market sees what they see.",
  body = "We are a small team of former operators and engineers. We lead pre-seed to Series B rounds in AI, infrastructure and fintech, and stay close from the first hire to the last raise.",
  items = DEFAULT_ITEMS,
  className,
}: AboutStatementBoxesProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const hidden = reduce ? false : "hidden";

  const cardVariants: Variants = {
    hidden: { clipPath: "inset(100% 0% 0% 0%)", y: 48 },
    show: (delay: number) => ({
      clipPath: "inset(0% 0% 0% 0%)",
      y: 0,
      transition: { duration: kit.slow, ease: kit.easeInOut, delay },
    }),
  };

  return (
    <section aria-label={title} data-particle="close" className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div aria-hidden="true" className="h-[40svh]" />
      <div className="mx-auto w-[var(--container)]">
        <motion.div initial={hidden} whileInView="shown" viewport={{ once: true, margin: "0px 0px -10% 0px" }} className="kit-card relative p-[clamp(1.25rem,2vw,1.75rem)]">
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
        </motion.div>

        <motion.div
          initial={hidden}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-2 flex min-w-0"
        >
          <motion.div
            custom={0}
            variants={cardVariants}
            className="kit-card flex min-h-[clamp(20rem,32vw,28rem)] w-full flex-col p-[clamp(1.25rem,2vw,1.75rem)]"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-[length:var(--text-h3)] uppercase leading-[1.05] tracking-[var(--heading-tracking)] [overflow-wrap:anywhere]">{tag}</h3>
              <Pixels cells={PLUS} />
            </div>
            <p className="mt-[clamp(2rem,4vw,3.5rem)] max-w-[28ch] text-balance text-[length:var(--text-h1)] leading-[1.1] tracking-[var(--heading-tracking)] text-card-foreground">
              {description}
            </p>
            {body && (
              <p className="mt-auto max-w-[46ch] text-balance pt-[clamp(1.5rem,2.5vw,2rem)] text-[length:var(--text-body)] leading-[1.35] text-muted-foreground lg:self-end">
                {body}
              </p>
            )}
          </motion.div>
        </motion.div>

        {items.length > 0 && (
          <ul className="mt-2 grid grid-cols-1 gap-2 lg:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]">
            {items.map((item, index) => (
              <motion.li
                key={index}
                initial={hidden}
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="flex min-w-0"
              >
                <motion.div
                  custom={hash(index + 1) * 0.3}
                  variants={cardVariants}
                  className="kit-card flex w-full flex-col p-[clamp(1.25rem,2vw,1.75rem)]"
                >
                  <h3 className="text-[length:var(--text-h3)] uppercase leading-[1.05] tracking-[var(--heading-tracking)] [overflow-wrap:anywhere]">{item.title}</h3>
                  <p className="mt-[clamp(2rem,4vw,3.5rem)] whitespace-nowrap text-[length:calc(var(--text-h2)*0.85)] font-light uppercase leading-[0.9] tracking-[-0.05em] tabular-nums">
                    {item.value}
                  </p>
                  {item.description && (
                    <p className="mt-auto max-w-[30ch] text-balance pt-4 text-[length:var(--text-body)] leading-[1.35] text-muted-foreground">
                      {item.description}
                    </p>
                  )}
                </motion.div>
              </motion.li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default AboutStatementBoxes;
