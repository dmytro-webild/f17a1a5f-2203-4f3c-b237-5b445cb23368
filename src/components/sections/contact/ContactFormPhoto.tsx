import { useState, useRef } from "react";
import { Upload, FileText, X, Phone } from "lucide-react";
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
  subtitle?: string;
  topics?: string[];
  buttonText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  directPhone?: string;
  imageSrc?: string;
  imageAlt?: string;
  labels?: {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    company?: string;
    message?: string;
    topic?: string;
    pdfDrawing?: string;
  };
  placeholders?: {
    firstName?: string;
    lastName?: string;
    phone?: string;
    company?: string;
    message?: string;
  };
  ariaLabel?: string;
  className?: string;
};

const ContactFormPhoto = ({
  index = "08",
  tag = "QUOTATION & INQUIRIES",
  title = "Request a Quotation",
  subtitle = "Submit your project specifications and upload PDF drawings for a comprehensive engineering cost estimate.",
  directPhone = "+923459070806",
  topics = ["Commercial Build", "Residential Project", "Civil Infrastructure", "Structural Engineering"],
  buttonText = "Submit Quotation Request",
  successText = "Thank you! Your quotation request and PDF drawings have been received. Our engineering team will review your plans and contact you within 24 hours.",
  sendingText = "Submitting Request...",
  errorText = "Not sent, please try again",
  imageSrc = "https://img.b2bpic.net/free-photo/view-steel-hammer-with-other-construction-elements-tools_23-2150576378.jpg",
  imageAlt = "View of steel hammer with other construction elements and tools",
  labels = {
    firstName: "First name *",
    lastName: "Last name *",
    email: "Email *",
    phone: "Phone number",
    company: "Company / Organization",
    message: "Project details & specifications *",
    topic: "Project category *",
    pdfDrawing: "Upload PDF Drawings / Blueprints",
  },
  placeholders = {
    firstName: "First name",
    lastName: "Last name",
    phone: "",
    company: "Company name (optional)",
    message: "Describe your project scope, location, dimensions, timeline, or structural specifications...",
  },
  ariaLabel,
  className,
}: ContactFormPhotoProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [topic, setTopic] = useState(topics[0] ?? "");
  const [pdfFile, setPdfFile] = useState<{ name: string; size: string; dataUrl: string } | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const form = useSiteForm();
  const hidden = reduce ? false : "hidden";

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setPdfError("Please upload a valid PDF document (.pdf)");
      return;
    }

    setPdfError(null);
    const sizeKb = (file.size / 1024).toFixed(1);
    const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
    const formattedSize = file.size > 1024 * 1024 ? `${sizeMb} MB` : `${sizeKb} KB`;

    const reader = new FileReader();
    reader.onload = () => {
      setPdfFile({
        name: file.name,
        size: formattedSize,
        dataUrl: typeof reader.result === "string" ? reader.result : "",
      });
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveFile = () => {
    setPdfFile(null);
    setPdfError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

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
        <motion.div initial={hidden} whileInView="shown" viewport={{ once: true, amount: 0.4 }} className="mb-[clamp(1.5rem,3vw,3rem)] flex flex-col items-center text-center">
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
          {subtitle && (
            <p className="mt-4 max-w-2xl text-[length:var(--text-body)] text-muted-foreground">
              {subtitle}
            </p>
          )}
          {directPhone && (
            <div className="mt-4 flex justify-center">
              <a
                href={`tel:${directPhone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-[length:var(--text-small)] font-mono text-accent hover:bg-accent/20 transition-colors"
              >
                <Phone className="size-4 shrink-0" />
                <span>Call Directly: {directPhone}</span>
              </a>
            </div>
          )}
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
                  <p className="text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">{labels?.firstName ?? "First name *"}</p>
                  <input required name="firstName" autoComplete="given-name" placeholder={placeholders?.firstName ?? "First name"} className="h-[2.75rem] w-full min-w-0 rounded-none border border-[color-mix(in_srgb,var(--foreground)_22%,transparent)] bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)] px-[1rem] text-[length:var(--text-body)] text-card-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground hover:border-[color-mix(in_srgb,var(--foreground)_40%,transparent)] focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_11%,transparent)]" />
                </label>
                <label className="flex min-w-0 flex-col gap-[0.6rem]">
                  <p className="text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">{labels?.lastName ?? "Last name *"}</p>
                  <input required name="lastName" autoComplete="family-name" placeholder={placeholders?.lastName ?? "Last name"} className="h-[2.75rem] w-full min-w-0 rounded-none border border-[color-mix(in_srgb,var(--foreground)_22%,transparent)] bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)] px-[1rem] text-[length:var(--text-body)] text-card-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground hover:border-[color-mix(in_srgb,var(--foreground)_40%,transparent)] focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_11%,transparent)]" />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-[clamp(1.25rem,2vw,1.75rem)] sm:grid-cols-2 sm:gap-x-2">
                <label className="flex min-w-0 flex-col gap-[0.6rem]">
                  <p className="text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">{labels?.email ?? "Email *"}</p>
                  <input required type="email" name="email" autoComplete="email" placeholder="you@email.com" className="h-[2.75rem] w-full min-w-0 rounded-none border border-[color-mix(in_srgb,var(--foreground)_22%,transparent)] bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)] px-[1rem] text-[length:var(--text-body)] text-card-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground hover:border-[color-mix(in_srgb,var(--foreground)_40%,transparent)] focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_11%,transparent)]" />
                </label>
                <label className="flex min-w-0 flex-col gap-[0.6rem]">
                  <p className="text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">{labels?.phone ?? "Phone number"}</p>
                  <input type="tel" name="phone" autoComplete="tel" placeholder={placeholders?.phone ?? ""} className="h-[2.75rem] w-full min-w-0 rounded-none border border-[color-mix(in_srgb,var(--foreground)_22%,transparent)] bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)] px-[1rem] text-[length:var(--text-body)] text-card-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground hover:border-[color-mix(in_srgb,var(--foreground)_40%,transparent)] focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_11%,transparent)]" />
                </label>
              </div>

              <label className="flex flex-col gap-[0.6rem]">
                <p className="text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">{labels?.company ?? "Company / Organization"}</p>
                <input name="company" autoComplete="organization" placeholder={placeholders?.company ?? "Your company"} className="h-[2.75rem] w-full min-w-0 rounded-none border border-[color-mix(in_srgb,var(--foreground)_22%,transparent)] bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)] px-[1rem] text-[length:var(--text-body)] text-card-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground hover:border-[color-mix(in_srgb,var(--foreground)_40%,transparent)] focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_11%,transparent)]" />
              </label>

              {topics.length > 0 && (
                <fieldset className="flex flex-col gap-[0.6rem]">
                  <legend className="mb-[0.6rem] text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">{labels?.topic ?? "Project category *"}</legend>
                  <div className="grid grid-cols-2 gap-2">
                    {topics.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={topic === item}
                        onClick={() => setTopic(item)}
                        className={cn(
                          "min-h-[2.75rem] min-w-0 cursor-pointer border px-[0.75rem] py-[0.4rem] text-center text-[length:var(--text-small)] uppercase leading-[1.2] tracking-[-0.01em] transition-colors duration-300 [overflow-wrap:anywhere]",
                          topic === item ? "border-accent bg-background text-accent font-medium" : "border-[color-mix(in_srgb,var(--foreground)_22%,transparent)] bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)] text-muted-foreground hover:text-card-foreground",
                        )}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                  <input type="hidden" name="topic" value={topic} />
                </fieldset>
              )}

              {/* PDF Drawing Attachment Upload Field */}
              <div className="flex flex-col gap-[0.6rem]">
                <p className="text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">
                  {labels?.pdfDrawing ?? "Upload PDF Drawings / Blueprints"}
                </p>
                {!pdfFile ? (
                  <label className="group flex cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-[color-mix(in_srgb,var(--foreground)_25%,transparent)] bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] p-5 transition-colors duration-300 hover:border-accent hover:bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)]">
                    <Upload className="size-6 text-accent transition-transform duration-200 group-hover:-translate-y-1" />
                    <span className="text-[length:var(--text-body)] font-medium text-foreground">
                      Click to upload PDF drawing or blueprint
                    </span>
                    <span className="text-[length:var(--text-small)] text-muted-foreground">
                      Accepts PDF files (.pdf)
                    </span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                ) : (
                  <div className="flex items-center justify-between border border-accent bg-[color-mix(in_srgb,var(--foreground)_8%,transparent)] p-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex size-9 shrink-0 items-center justify-center bg-accent/20 text-accent">
                        <FileText className="size-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-[length:var(--text-body)] font-medium text-foreground">{pdfFile.name}</p>
                          <span className="shrink-0 rounded bg-accent/20 px-1.5 py-0.5 text-[0.65rem] uppercase text-accent font-mono tracking-wider">PDF</span>
                        </div>
                        <p className="text-[length:var(--text-small)] text-muted-foreground">{pdfFile.size} • Attached for quote</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      aria-label="Remove uploaded file"
                      className="ml-2 flex size-8 shrink-0 items-center justify-center border border-[color-mix(in_srgb,var(--foreground)_20%,transparent)] text-muted-foreground hover:border-red-400 hover:text-red-400 transition-colors"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                )}
                {pdfError && <p className="text-[length:var(--text-small)] text-red-400">{pdfError}</p>}
                {pdfFile && (
                  <>
                    <input type="hidden" name="pdfDrawingFileName" value={pdfFile.name} />
                    <input type="hidden" name="pdfDrawingSize" value={pdfFile.size} />
                    <input type="hidden" name="pdfDrawingData" value={pdfFile.dataUrl} />
                  </>
                )}
              </div>

              <label className="flex flex-col gap-[0.6rem]">
                <p className="text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-muted-foreground">{labels?.message ?? "Project details & specifications *"}</p>
                <textarea required name="message" rows={4} placeholder={placeholders?.message ?? "Tell us about your project requirements..."} className="w-full min-w-0 resize-none rounded-none border border-[color-mix(in_srgb,var(--foreground)_22%,transparent)] bg-[color-mix(in_srgb,var(--foreground)_7%,transparent)] px-[1rem] py-[0.6rem] text-[length:var(--text-body)] text-card-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground hover:border-[color-mix(in_srgb,var(--foreground)_40%,transparent)] focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_11%,transparent)]" />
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
