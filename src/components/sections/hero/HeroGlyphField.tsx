import { Fragment, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";

type Button = { text: string; href: string };

type HeroGlyphFieldProps = {
  title?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  introDelay?: number;
  className?: string;
};

const HeroGlyphField = ({
  title = "Back the builders",
  description = "Northvane Capital backs technical founders in AI, infrastructure and fintech, from the first line of code to Series B.",
  primaryButton = { text: "Pitch us", href: "#contact" },
  secondaryButton = { text: "Portfolio", href: "#gallery" },
  introDelay = 1.4,
  className = "",
}: HeroGlyphFieldProps) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { ease, slow, base } = useKitMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const titleY = useTransform(scrollYProgress, [0, 0.7], ["0%", "-110%"], { clamp: true });
  const restOpacity = useTransform(scrollYProgress, (v) => Math.max(0, 1 - v / 0.35));
  const words = title.split(/\s+/).filter(Boolean);

  return (
    <section ref={ref} aria-label="Hero" data-particle="hero" className={`relative flex flex-col items-center justify-start lg:h-svh lg:min-h-[34rem] lg:justify-center ${className}`}>
      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center pt-[6.5rem] text-center lg:pt-0">
        <div className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
          <motion.h1
            style={reduce ? undefined : { scale: titleScale, y: titleY }}
            className="text-balance text-center text-[length:var(--text-display)] uppercase leading-[0.92] tracking-[-0.04em] text-accent will-change-transform"
          >
            <div className="sr-only">{title}</div>
            <div aria-hidden="true">
              {words.map((word, i) => (
                <Fragment key={`${i}-${word}`}>
                  {i > 0 && " "}
                  <div className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-top">
                    <motion.div
                      initial={reduce ? false : { y: "105%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: slow, ease, delay: introDelay + 0.1 + i * 0.08 }}
                    >
                      {word}
                    </motion.div>
                  </div>
                </Fragment>
              ))}
            </div>
          </motion.h1>
        </div>
        <motion.div style={reduce ? undefined : { opacity: restOpacity }} className="mt-[clamp(1.25rem,2.5vw,2rem)] flex flex-col items-center gap-[clamp(1.25rem,2.5vw,2rem)]">
          {description && (
            <div className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
              <motion.p
                initial={reduce ? false : { y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: slow, ease, delay: introDelay + 0.35 }}
                className="max-w-[40ch] text-balance text-[length:var(--text-body-lg)] leading-[1.3] text-foreground"
              >
                {description}
              </motion.p>
            </div>
          )}
          {(primaryButton || secondaryButton) && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: base, ease, delay: introDelay + 0.5 }}
              className="flex flex-wrap justify-center gap-[0.5rem]"
            >
              {primaryButton && (
                <a href={primaryButton.href} className="btn-primary">
                  <p className="btn-label">{primaryButton.text}</p>
                </a>
              )}
              {secondaryButton && (
                <a href={secondaryButton.href} className="btn-secondary">
                  <p className="btn-label">{secondaryButton.text}</p>
                </a>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
      <div data-particle-anchor className="pointer-events-none relative mt-[clamp(1.5rem,6vw,2.5rem)] h-[var(--glyph-h,60vw)] w-full lg:absolute lg:inset-0 lg:mt-0 lg:h-auto" />
    </section>
  );
};

export default HeroGlyphField;
