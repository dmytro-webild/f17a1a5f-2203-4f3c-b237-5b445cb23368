import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { scrollRange, useKitMotion } from "@/components/kit/kitMotion";
import GlyphPhoto from "@/components/kit/GlyphPhoto";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

type CtaGlyphResolveProps = {
  title?: string;
  imageSrc?: string;
  imageAlt?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  ariaLabel?: string;
  className?: string;
};

const CtaGlyphResolve = ({
  title = "Build what lasts",
  imageSrc = "https://images.pexels.com/photos/18999381/pexels-photo-18999381.jpeg?auto=compress&cs=tinysrgb&w=1600",
  imageAlt = "",
  primaryButton = { text: "Pitch us", href: "#contact" },
  secondaryButton = { text: "Our portfolio", href: "#gallery" },
  ariaLabel,
  className,
}: CtaGlyphResolveProps) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const live = !reduce;
  const kit = useKitMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const shade = useTransform(scrollYProgress, scrollRange(0.5, 1), [0.2, 0.55]);
  const words = title.split(" ");

  return (
    <section
      ref={ref}
      aria-label={ariaLabel ?? title ?? "Call to action"}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
        <div className="kit-card mx-auto flex h-[clamp(26rem,62svh,40rem)] w-[var(--container)] lg:h-[clamp(30rem,80svh,52rem)] p-[clamp(1.25rem,2vw,1.75rem)]">
          <div className="relative h-full w-full overflow-hidden">
            <GlyphPhoto src={imageSrc} alt={imageAlt} className="absolute inset-0" />
            <motion.div aria-hidden="true" style={{ opacity: live ? shade : 0.45 }} className="pointer-events-none absolute inset-0 bg-black" />

            <div className="absolute inset-0 flex flex-col items-center justify-center gap-[clamp(2rem,5svh,3rem)] px-[clamp(1rem,3vw,2.5rem)] text-center">
              <motion.h2
                initial={live ? "hidden" : false}
                whileInView="shown"
                viewport={{ once: true, amount: 0.6 }}
                className="flex max-w-[12em] flex-wrap justify-center gap-x-[0.22em] text-balance text-[length:min(var(--text-display),9vw,14svh)] font-normal uppercase leading-[0.92] tracking-[var(--heading-tracking)] text-white [overflow-wrap:anywhere]"
              >
                {words.map((word, index) => (
                  <div key={index} className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
                    <motion.div
                      variants={{ hidden: { y: "100%" }, shown: { y: "0%", transition: { duration: kit.slow, ease: kit.ease, delay: index * 0.08 } } }}
                    >
                      {word}
                    </motion.div>
                  </div>
                ))}
              </motion.h2>
              {(primaryButton || secondaryButton) && (
                <motion.div
                  initial={live ? { opacity: 0, y: 16 } : false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
                  className="flex w-full flex-col items-stretch gap-2 sm:w-auto sm:flex-row sm:items-center"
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
            </div>
          </div>
        </div>
    </section>
  );
};

export default CtaGlyphResolve;
