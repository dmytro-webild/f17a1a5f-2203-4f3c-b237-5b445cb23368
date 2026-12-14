import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import ScrambleLabel from "@/components/kit/ScrambleLabel";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const GLYPHS = " .:*+<>/oO#";

type FaqItem = { title: string; description: string };

type FaqPixelToggleRowsProps = {
  index?: string;
  tag?: string;
  title?: string;
  items?: FaqItem[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: FaqItem[] = [
  { title: "What stage do you invest in?", description: "Pre-seed to Series B, often as the first institutional check. We lead or co-lead and keep reserves for every next round." },
  { title: "Do you need a warm introduction?", description: "No. Every deck sent through this page is read by a partner within a week, and roughly a third of our portfolio came to us cold." },
  { title: "Which sectors do you focus on?", description: "Developer tools, fintech infrastructure and applied AI for regulated industries. We care more about the founder's insight than the category." },
  { title: "Do you only back New York companies?", description: "Most of our founders are in New York, but we invest across North America and spend time in person with every team before we commit." },
  { title: "How fast can you make a decision?", description: "Two to three weeks from first call to term sheet. We tell you early when it is a no and explain why." },
  { title: "What happens after you invest?", description: "A partner joins your board or advisory group, and our platform team helps with first hires, pricing and your next raise." },
];

const PixelToggle = ({ open, duration }: { open: boolean; duration: number }) => {
  const arm = { duration, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] };
  return (
    <div aria-hidden="true" className="relative h-[0.75rem] w-[0.75rem] shrink-0">
      <div className="absolute left-0 top-[0.25rem] h-[0.25rem] w-[0.25rem] bg-accent" />
      <div className="absolute left-[0.25rem] top-[0.25rem] h-[0.25rem] w-[0.25rem] bg-accent" />
      <div className="absolute left-[0.5rem] top-[0.25rem] h-[0.25rem] w-[0.25rem] bg-accent" />
      <motion.div initial={false} animate={{ y: open ? "100%" : "0%", opacity: open ? 0 : 1 }} transition={arm} className="absolute left-[0.25rem] top-0 h-[0.25rem] w-[0.25rem] bg-accent" />
      <motion.div initial={false} animate={{ y: open ? "-100%" : "0%", opacity: open ? 0 : 1 }} transition={arm} className="absolute left-[0.25rem] top-[0.5rem] h-[0.25rem] w-[0.25rem] bg-accent" />
    </div>
  );
};

const FaqPixelToggleRows = ({
  index = "09",
  tag = "SEC-09",
  title = "FAQ",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: FaqPixelToggleRowsProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [open, setOpen] = useState<number | null>(0);
  const hidden = reduce ? false : "hidden";

  return (
    <section aria-label={ariaLabel ?? title ?? "Questions"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <motion.div initial={hidden} whileInView="shown" viewport={{ once: true, amount: 0.4 }} className="mb-[clamp(1.5rem,3vw,3rem)] flex flex-col items-center">
          <ScrambleLabel text={index} chars={GLYPHS} duration={0.5} className="text-[length:var(--text-h3)] leading-none tracking-[var(--heading-tracking)] text-accent" />
          <div className="relative mt-[0.5rem] w-full py-[0.35em] text-[length:var(--text-h1)]">
            <motion.div variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }} transition={{ duration: 0.9, ease: kit.ease }} className="absolute inset-x-0 top-0 h-px origin-center bg-border" />
            <div className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
              <motion.h2
                variants={{ hidden: { y: "100%" }, shown: { y: "0%" } }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
                className="text-balance text-center uppercase leading-[var(--heading-leading)] [overflow-wrap:anywhere]"
              >
                {title}
              </motion.h2>
            </div>
            <motion.div variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }} transition={{ duration: 0.9, ease: kit.ease }} className="absolute inset-x-0 bottom-0 h-px origin-center bg-border" />
            {tag && <ScrambleLabel text={tag} chars={GLYPHS} duration={0.5} className="absolute bottom-[0.3rem] left-0 hidden whitespace-nowrap text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground lg:block" />}
          </div>
        </motion.div>

        <ul className="flex flex-col gap-2">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.li key={i} initial={hidden} whileInView="shown" viewport={{ once: true, margin: "0px 0px -8% 0px" }} className="kit-card relative px-[clamp(1.25rem,2vw,1.75rem)]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="grid w-full cursor-pointer grid-cols-[2.25rem_minmax(0,1fr)_auto] items-start gap-x-[var(--gap)] py-[clamp(1.25rem,2vw,1.75rem)] text-left lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto]"
                >
                  <p aria-hidden="true" className="pt-[0.2em] text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
                  <div className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
                    <motion.h3
                      variants={{ hidden: { y: "110%" }, shown: { y: "0%" } }}
                      transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 }}
                      className="text-balance text-[length:var(--text-h3)] uppercase leading-[1.1] [overflow-wrap:anywhere]"
                    >
                      {item.title}
                    </motion.h3>
                  </div>
                  <div className="pt-[0.2em]">
                    <PixelToggle open={isOpen} duration={kit.fast} />
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={reduce ? false : { height: 0 }}
                      animate={{ height: "auto" }}
                      exit={reduce ? undefined : { height: 0 }}
                      transition={{ duration: kit.base, ease: kit.ease }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-[2.25rem_minmax(0,1fr)_0.75rem] gap-x-[var(--gap)] pb-[clamp(1.25rem,2.4vw,2rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_0.75rem]">
                        <div className="col-start-2 overflow-hidden pb-[0.15em] -mb-[0.15em]">
                          <motion.p
                            initial={reduce ? false : { y: "100%" }}
                            animate={{ y: "0%" }}
                            transition={{ duration: kit.base, ease: kit.ease, delay: 0.08 }}
                            className="max-w-[60ch] text-balance text-[length:var(--text-body)] leading-[1.35] text-muted-foreground"
                          >
                            {item.description}
                          </motion.p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FaqPixelToggleRows;
