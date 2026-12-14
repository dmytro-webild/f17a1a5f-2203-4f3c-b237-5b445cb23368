import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import ScrambleLabel from "@/components/kit/ScrambleLabel";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import GlyphPhoto from "@/components/kit/GlyphPhoto";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const GLYPHS = " .:*+<>/oO#";

const hash = (a: number) => {
  const s = Math.sin(a * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

type ContactFormPhotoProps = {
  index?: string;
  tag?: string;
  title?: string;
  topics?: string[];
  buttonText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  imageSrc?: string;
  imageAlt?: string;
  labels?: { firstName: string; lastName: string; email: string; company: string; message: string; topic: string };
  placeholders?: { firstName?: string; lastName?: string; company?: string; message?: string };
  ariaLabel?: string;
  className?: string;
};

const ContactFormPhoto = ({
  index = "10",
  tag = "SEC-10",
  title = "Contact",
  topics = ["Pitch", "Press", "Portfolio", "Other"],
  buttonText = "Submit",
  successText = "Thank you. A partner will reply within a week.",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  imageSrc = "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1600",
  imageAlt = "Partners reviewing a pitch at a table",
  labels = { firstName: "First name *", lastName: "Last name *", email: "Email *", company: "Company", message: "Message *", topic: "Topic of interest *" },
  placeholders,
  ariaLabel,
  className,
}: ContactFormPhotoProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [topic, setTopic] = useState(topics[0] ?? "");
  const form = useSiteForm();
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
    <section aria-label={ariaLabel ?? title ?? "Contact"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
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

        <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
          <motion.div initial={hidden} whileInView="show" viewport={{ once: true, amount: 0.15 }} className="flex min-w-0">
            <motion.form
              onSubmit={form.onSubmit}
              custom={hash(1) * 0.3}
              variants={cardVariants}
              className="kit-card flex w-full min-w-0 flex-col gap-[clamp(1.25rem,2vw,1.75rem)] p-[clamp(1.25rem,2vw,1.75rem)]"
            >
              {form.honeypot}
              <div className="grid grid-cols-1 gap-[clamp(1.25rem,2vw,1.75rem)] sm:grid-cols-2 sm:gap-x-2">
                <label className="flex min-w-0 flex-col gap-[0.6rem]">
                  <p className="text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">{labels.firstName}</p>
                  <input required name="firstName" autoComplete="given-name" placeholder={placeholders?.firstName ?? "First name"} className="h-[2.75rem] w-full min-w-0 rounded-none border border-[color-mix(in_srgb,var(--foreground)_22%,transparent)] bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)] px-[1rem] text-[length:var(--text-body)] text-card-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground hover:border-[color-mix(in_srgb,var(--foreground)_40%,transparent)] focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_11%,transparent)]" />
                </label>
                <label className="flex min-w-0 flex-col gap-[0.6rem]">
                  <p className="text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">{labels.lastName}</p>
                  <input required name="lastName" autoComplete="family-name" placeholder={placeholders?.lastName ?? "Last name"} className="h-[2.75rem] w-full min-w-0 rounded-none border border-[color-mix(in_srgb,var(--foreground)_22%,transparent)] bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)] px-[1rem] text-[length:var(--text-body)] text-card-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground hover:border-[color-mix(in_srgb,var(--foreground)_40%,transparent)] focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_11%,transparent)]" />
                </label>
              </div>
              <label className="flex flex-col gap-[0.6rem]">
                <p className="text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">{labels.email}</p>
                <input required type="email" name="email" autoComplete="email" placeholder="you@email.com" className="h-[2.75rem] w-full min-w-0 rounded-none border border-[color-mix(in_srgb,var(--foreground)_22%,transparent)] bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)] px-[1rem] text-[length:var(--text-body)] text-card-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground hover:border-[color-mix(in_srgb,var(--foreground)_40%,transparent)] focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_11%,transparent)]" />
              </label>
              <label className="flex flex-col gap-[0.6rem]">
                <p className="text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">{labels.company}</p>
                <input name="company" autoComplete="organization" placeholder={placeholders?.company ?? "Your company"} className="h-[2.75rem] w-full min-w-0 rounded-none border border-[color-mix(in_srgb,var(--foreground)_22%,transparent)] bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)] px-[1rem] text-[length:var(--text-body)] text-card-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground hover:border-[color-mix(in_srgb,var(--foreground)_40%,transparent)] focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_11%,transparent)]" />
              </label>
              {topics.length > 0 && (
                <fieldset className="flex flex-col gap-[0.6rem]">
                  <legend className="mb-[0.6rem] text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">{labels.topic}</legend>
                  <div className="grid grid-cols-2 gap-2">
                    {topics.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={topic === item}
                        onClick={() => setTopic(item)}
                        className={cn(
                          "min-h-[2.75rem] min-w-0 cursor-pointer border px-[0.75rem] py-[0.4rem] text-center text-[length:var(--text-small)] uppercase leading-[1.2] tracking-[-0.01em] transition-colors duration-300 [overflow-wrap:anywhere]",
                          topic === item ? "border-accent bg-background text-accent" : "border-[color-mix(in_srgb,var(--foreground)_22%,transparent)] bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)] text-muted-foreground hover:text-card-foreground",
                        )}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                  <input type="hidden" name="topic" value={topic} />
                </fieldset>
              )}
              <label className="flex flex-col gap-[0.6rem]">
                <p className="text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">{labels.message}</p>
                <textarea required name="message" rows={5} placeholder={placeholders?.message ?? "Tell us what you are building"} className="w-full min-w-0 resize-none rounded-none border border-[color-mix(in_srgb,var(--foreground)_22%,transparent)] bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)] px-[1rem] py-[0.6rem] text-[length:var(--text-body)] text-card-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground hover:border-[color-mix(in_srgb,var(--foreground)_40%,transparent)] focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_11%,transparent)]" />
              </label>
              <div className="mt-auto">
                <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-secondary w-full bg-background">
                  <p className="btn-label">{form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : buttonText}</p>
                </button>
              </div>
            </motion.form>
          </motion.div>

          <motion.div initial={hidden} whileInView="show" viewport={{ once: true, amount: 0.15 }} className="flex min-w-0">
            <motion.div custom={hash(2) * 0.3} variants={cardVariants} className="kit-card flex w-full min-w-0 p-[clamp(1.25rem,2vw,1.75rem)]">
              <div className="relative aspect-[4/5] w-full min-w-0 overflow-hidden lg:aspect-auto lg:h-full">
                <GlyphPhoto src={imageSrc} alt={imageAlt} className="absolute inset-0">
                  <ImageScrollParallax imageSrc={imageSrc} imageAlt={imageAlt} strength={0.12} className="absolute inset-0 aspect-auto h-full rounded-none" />
                </GlyphPhoto>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactFormPhoto;
