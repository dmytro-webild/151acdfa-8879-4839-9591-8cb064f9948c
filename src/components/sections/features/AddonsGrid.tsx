import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import Media from "@/components/kit/Media";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type AddonItem = {
  title: string;
  price: string;
  description: string;
  imageSrc: string;
  imageAlt?: string;
  badge?: string;
  cta: {
    text: string;
    href: string;
  };
};

type AddonsGridProps = {
  title: string;
  description?: string;
  items: AddonItem[];
  ariaLabel?: string;
  className?: string;
};

const AddonsGrid = ({ title, description, items, ariaLabel, className }: AddonsGridProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative bg-deep py-[var(--section-space)] text-deep-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,5vw,4.5rem)]">
        <div className="flex flex-col items-center text-center">
          <MaskedLineReveal
            tag="h2"
            text={title}
            duration={0.6}
            stagger={0.04}
            className="max-w-[20ch] text-balance text-[length:var(--text-h1)] leading-[1.1] [overflow-wrap:anywhere]"
          />
          {description && (
            <p className="mt-4 max-w-[34rem] text-pretty text-[length:var(--text-body)] text-white/80">
              {description}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={reduce ? false : { opacity: 0, y: kit.distance }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, ease: kit.ease, delay: index * 0.12 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-accent/40 hover:bg-white/10"
            >
              <div className="flex flex-col gap-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] bg-black/20">
                  <Media
                    src={item.imageSrc}
                    alt={item.imageAlt || item.title}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {item.badge && (
                    <span className="absolute top-3 left-3 rounded bg-accent px-2.5 py-1 font-[family-name:var(--font-heading)] text-[length:var(--text-small)] font-bold uppercase tracking-wider text-accent-foreground">
                      {item.badge}
                    </span>
                  )}
                </div>

                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[length:var(--text-h3)] leading-[1.2] text-white">
                    {item.title}
                  </h3>
                  <span className="shrink-0 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-accent">
                    {item.price}
                  </span>
                </div>

                <p className="text-[length:var(--text-body)] text-white/75 leading-[1.4]">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <a
                  href={item.cta.href}
                  className="btn-primary w-full text-center group/btn"
                >
                  <NickhoRollLabel text={item.cta.text} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AddonsGrid;
