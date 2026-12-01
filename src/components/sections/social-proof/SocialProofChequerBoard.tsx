import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Partner = { name: string; logoSrc?: string; href?: string };

type SocialProofChequerBoardProps = {
  title?: string;
  description?: string;
  items: Partner[];
  cta?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
};

type Cell = { kind: "item"; item: Partner } | { kind: "cta" } | { kind: "pad"; desktop: boolean; mobile: boolean };

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const COLS = 7;

const SocialProofChequerBoard = ({ title, description, items, cta, ariaLabel, className }: SocialProofChequerBoardProps) => {
  const reduce = useReducedMotion() ?? false;
  const boardRef = useRef<HTMLUListElement>(null);
  const inView = useInView(boardRef, { once: true, margin: "0px 0px -10% 0px" });
  const shown = reduce || inView;
  const headRef = useRef<HTMLDivElement>(null);
  const headIn = useInView(headRef, { once: true, margin: "0px 0px -10% 0px" });

  const total = items.length + (cta ? 1 : 0);
  const desktopPads = (COLS - (total % COLS)) % COLS;
  const mobilePads = total % 2;
  const cells: Cell[] = [
    ...items.map((item) => ({ kind: "item" as const, item })),
    ...(cta ? [{ kind: "cta" as const }] : []),
    ...Array.from({ length: Math.max(desktopPads, mobilePads) }, (_, i) => ({ kind: "pad" as const, desktop: i < desktopPads, mobile: i < mobilePads })),
  ];

  return (
    <section aria-label={ariaLabel ?? title ?? "Partners"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      {(title || description) && (
        <div ref={headRef} className="mx-auto mb-[clamp(2.5rem,5vw,4rem)] flex w-[var(--container)] flex-col gap-[1.25rem] lg:flex-row lg:items-end lg:justify-between">
          {title && (
            <MaskedLineReveal tag="h2" text={title} duration={0.6} stagger={0.04} ease={EXPO} className="max-w-[12em] text-balance text-[length:var(--text-h1)] leading-[1.1] [overflow-wrap:anywhere]" />
          )}
          {description && (
            <div className="overflow-hidden lg:max-w-[24rem]">
              <motion.p
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: headIn || reduce ? "0%" : "110%" }}
                transition={{ duration: 0.8, ease: EXPO, delay: 0.15 }}
                className="text-pretty text-[length:var(--text-body)] leading-[1.4] text-muted-foreground lg:text-right"
              >
                {description}
              </motion.p>
            </div>
          )}
        </div>
      )}

      <ul ref={boardRef} className="grid w-full grid-cols-2 lg:grid-cols-7">
        {cells.map((cell, i) => {
          const row = Math.floor(i / COLS);
          const col = i % COLS;
          const delay = (row + col) * 0.05;
          const desktopDark = i % 2 === 0;
          const mobileDark = (Math.floor(i / 2) + (i % 2)) % 2 === 0;
          const fill = (
            <motion.div
              aria-hidden="true"
              initial={reduce ? false : { scaleY: 0 }}
              animate={{ scaleY: shown ? 1 : 0 }}
              transition={{ duration: 0.7, ease: EXPO, delay }}
              className={cn(
                "absolute inset-0 origin-bottom",
                cell.kind === "cta" ? "bg-accent" : "bg-secondary",
                cell.kind !== "cta" && (mobileDark ? "block" : "hidden"),
                cell.kind !== "cta" && (desktopDark ? "lg:block" : "lg:hidden"),
              )}
            />
          );

          if (cell.kind === "pad") {
            return (
              <li
                key={`pad-${i}`}
                aria-hidden="true"
                className={cn("relative h-[clamp(6rem,10.5vw,10rem)] bg-background lg:bg-transparent", cell.mobile ? "block" : "hidden", cell.desktop ? "lg:block" : "lg:hidden")}
              >
                {fill}
              </li>
            );
          }

          if (cell.kind === "cta" && cta) {
            return (
              <li key="cta" className="relative h-[clamp(6rem,10.5vw,10rem)]">
                <a href={cta.href} className="group relative flex size-full items-center justify-center overflow-hidden px-[0.75rem] text-accent-foreground transition-colors duration-500 hover:text-deep-foreground">
                  {fill}
                  <div aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-deep transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-y-100 motion-reduce:transition-none" />
                  <div className="relative overflow-hidden">
                    <motion.div
                      initial={reduce ? false : { y: "110%" }}
                      animate={{ y: shown ? "0%" : "110%" }}
                      transition={{ duration: 0.7, ease: EXPO, delay: delay + 0.2 }}
                      className="font-[family-name:var(--font-heading)] text-[length:var(--text-label)] uppercase leading-[1.1]"
                    >
                      <NickhoRollLabel text={cta.text} suffix=" »" />
                    </motion.div>
                  </div>
                </a>
              </li>
            );
          }

          if (cell.kind !== "item") return null;
          const { item } = cell;
          const inner = (
            <>
              {fill}
              <div aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-y-100 motion-reduce:transition-none" />
              <div className="relative max-w-full overflow-hidden">
                <motion.div
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: shown ? "0%" : "110%" }}
                  transition={{ duration: 0.7, ease: EXPO, delay: delay + 0.2 }}
                  className="flex justify-center"
                >
                  {item.logoSrc ? (
                    <Media
                      src={item.logoSrc}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                      className="max-h-[clamp(1.75rem,3vw,3rem)] w-auto max-w-[min(100%,8rem)] object-contain opacity-80 grayscale transition-[filter,opacity] duration-500 group-hover:opacity-100 group-hover:grayscale-0"
                    />
                  ) : (
                    <div className="max-w-full text-center font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase leading-[1.1] transition-colors duration-500 group-hover:text-accent-foreground">
                      <NickhoRollLabel text={item.name} />
                    </div>
                  )}
                </motion.div>
              </div>
            </>
          );

          return (
            <li key={`${i}-${item.name}`} className="relative h-[clamp(6rem,10.5vw,10rem)] bg-background lg:bg-transparent">
              {item.href ? (
                <a href={item.href} className="group relative flex size-full items-center justify-center overflow-hidden px-[0.75rem]">
                  {inner}
                </a>
              ) : (
                <div className="group relative flex size-full items-center justify-center overflow-hidden px-[0.75rem]">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default SocialProofChequerBoard;
