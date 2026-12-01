import { useId, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useKitMotion } from "@/components/kit/kitMotion";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactLabels = { firstName: string; lastName: string; email: string; message: string };

type ContactGhostWordCardProps = {
  title: string;
  description?: string;
  ghostWord?: string;
  labels?: Partial<ContactLabels>;
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultLabels: ContactLabels = { firstName: "First name", lastName: "Last name", email: "Email", message: "Message" };

const ContactGhostWordCard = ({
  title,
  description,
  ghostWord,
  labels = defaultLabels,
  submitText = "Submit »",
  successText = "Thank you. We will be in touch soon.",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  ariaLabel,
  className,
}: ContactGhostWordCardProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const id = useId();
  const ref = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const form = useSiteForm(() => formRef.current?.reset());
  const text = { ...defaultLabels, ...labels };
  const word = (ghostWord ?? title).toUpperCase();
  const length = Math.max(4, word.length);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scaleY = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.2, 1, 1, 0.2]);
  const y = useTransform(scrollYProgress, [0.6, 1], ["0%", "80%"]);

  return (
    <section ref={ref} aria-label={ariaLabel ?? title} className={cn("relative isolate overflow-hidden bg-deep py-[var(--section-space)] text-deep-foreground", className)}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 px-[clamp(1rem,1.5vw,1.5rem)] pt-[clamp(0.75rem,1.5vw,1.25rem)] [container-type:inline-size]">
        <motion.p
          style={
            {
              scaleY: reduce ? 1 : scaleY,
              y: reduce ? 0 : y,
              transformOrigin: "50% 0%",
              fontSize: `calc(190cqi / ${length})`,
            } as unknown as MotionStyle
          }
          className="relative whitespace-nowrap text-center font-[family-name:var(--font-heading)] uppercase leading-[0.86] text-deep-foreground/20 [font-weight:var(--heading-weight)]"
        >
          {word}
        </motion.p>
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-deep to-transparent" />
      </div>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: kit.distance }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.8, ease: kit.ease }}
        className="kit-card relative mx-auto mt-[clamp(3rem,7vw,8rem)] grid w-[var(--container)] max-w-[66rem] grid-cols-1 gap-x-[clamp(2rem,4vw,4rem)] gap-y-8 p-[clamp(1.5rem,4.5vw,4rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
      >
        <div className="flex min-w-0 flex-col gap-4">
          <MaskedLineReveal
            tag="h2"
            text={title}
            from="110%"
            duration={0.6}
            stagger={0.04}
            ease={[0.16, 1, 0.3, 1]}
            className="text-balance text-[length:var(--text-h1)] leading-[1.1] [overflow-wrap:anywhere]"
          />
          {description && <p className="max-w-[24em] text-pretty text-[length:var(--text-body)] leading-[1.4]">{description}</p>}
        </div>
        <form ref={formRef} onSubmit={form.onSubmit} className="grid min-w-0 grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
          {form.honeypot}
          <div className="flex min-w-0 flex-col gap-2">
            <label htmlFor={`${id}-first`} className="text-[length:var(--text-small)] leading-[1.4]">
              {text.firstName}
            </label>
            <input id={`${id}-first`} name="firstName" type="text" autoComplete="given-name" required className="w-full min-w-0 rounded-[var(--radius)] bg-[color-mix(in_srgb,currentColor_6%,transparent)] px-4 py-2.5 text-[length:var(--text-body)] leading-[1.4] outline-none transition-shadow duration-[var(--dur-fast)] focus:shadow-[inset_0_0_0_1px_currentColor]" />
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <label htmlFor={`${id}-last`} className="text-[length:var(--text-small)] leading-[1.4]">
              {text.lastName}
            </label>
            <input id={`${id}-last`} name="lastName" type="text" autoComplete="family-name" className="w-full min-w-0 rounded-[var(--radius)] bg-[color-mix(in_srgb,currentColor_6%,transparent)] px-4 py-2.5 text-[length:var(--text-body)] leading-[1.4] outline-none transition-shadow duration-[var(--dur-fast)] focus:shadow-[inset_0_0_0_1px_currentColor]" />
          </div>
          <div className="flex min-w-0 flex-col gap-2 sm:col-span-2">
            <label htmlFor={`${id}-email`} className="text-[length:var(--text-small)] leading-[1.4]">
              {text.email}
            </label>
            <input id={`${id}-email`} name="email" type="email" autoComplete="email" required className="w-full min-w-0 rounded-[var(--radius)] bg-[color-mix(in_srgb,currentColor_6%,transparent)] px-4 py-2.5 text-[length:var(--text-body)] leading-[1.4] outline-none transition-shadow duration-[var(--dur-fast)] focus:shadow-[inset_0_0_0_1px_currentColor]" />
          </div>
          <div className="flex min-w-0 flex-col gap-2 sm:col-span-2">
            <label htmlFor={`${id}-message`} className="text-[length:var(--text-small)] leading-[1.4]">
              {text.message}
            </label>
            <textarea id={`${id}-message`} name="message" rows={5} required className="w-full min-w-0 resize-y rounded-[var(--radius)] bg-[color-mix(in_srgb,currentColor_6%,transparent)] px-4 py-2.5 text-[length:var(--text-body)] leading-[1.4] outline-none transition-shadow duration-[var(--dur-fast)] focus:shadow-[inset_0_0_0_1px_currentColor]" />
          </div>
          <div className="flex flex-col items-start gap-3 sm:col-span-2">
            <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-primary group">
              <NickhoRollLabel text={form.sending ? sendingText : form.failed ? errorText : submitText} />
            </button>
            {form.sent && (
              <p role="status" className="text-[length:var(--text-small)] leading-[1.4]">
                {successText}
              </p>
            )}
          </div>
        </form>
      </motion.div>
    </section>
  );
};

export default ContactGhostWordCard;
