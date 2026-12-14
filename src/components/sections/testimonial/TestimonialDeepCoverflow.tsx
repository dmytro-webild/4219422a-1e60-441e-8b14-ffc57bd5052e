import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraGlyph from "@/components/kit/HydraGlyph";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Testimonial = { name: string; role?: string; quote: string; imageSrc?: string; imageAlt?: string };

type TestimonialDeepCoverflowProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: Testimonial[];
  ariaLabel?: string;
  className?: string;
};

const defaultItems: Testimonial[] = [
  { name: "Mara Lind", role: "Facilities director", quote: "Our plant now runs on its own roof for most of the year, and the bills finally make sense." },
  { name: "Jonas Holm", role: "Head of operations", quote: "They built the battery park around our peak hours. We have not lost a shift to the grid since." },
  { name: "Lucia Ferreira", role: "Sustainability lead", quote: "Clear numbers from day one, and reports our board actually reads." },
  { name: "Daniel Okafor", role: "Site manager", quote: "From survey to first power in four months, with one contact the whole way." },
];

const Arrow = ({ dir, onClick, label }: { dir: -1 | 1; onClick: () => void; label: string }) => (
  <button
    type="button"
    aria-label={label}
    onClick={onClick}
    className="flex size-[2.75rem] shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground ring-1 ring-transparent transition-[background-color,color,box-shadow] duration-300 hover:bg-deep hover:text-accent hover:ring-accent focus-visible:bg-deep focus-visible:text-accent focus-visible:ring-accent focus-visible:outline-none"
  >
    <svg viewBox="0 0 16 16" aria-hidden="true" className={cn("size-[1rem]", dir < 0 && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  </button>
);

const TestimonialDeepCoverflow = ({
  label,
  title = "What our partners say",
  description = "Plant managers and energy leads on running their sites with us.",
  items = defaultItems,
  ariaLabel,
  className,
}: TestimonialDeepCoverflowProps) => {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const list = items;
  const count = list.length;
  const [active, setActive] = useState(0);
  const index = useMotionValue(0);
  const loop = count > 2;

  useEffect(() => {
    index.set(active);
  }, [active, index]);

  if (!count) return null;

  const shown = ((active % count) + count) % count;
  const current = list[shown];
  const go = (dir: number) => setActive((a) => (loop ? a + dir : Math.min(count - 1, Math.max(0, a + dir))));

  return (
    <section
      data-tone="deep"
      aria-label={ariaLabel ?? title ?? "Testimonials"}
      className={cn("relative overflow-x-clip bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-[clamp(0.75rem,1.4vw,1.25rem)] text-center">
        <div className="flex w-full min-w-0 flex-col items-center gap-[clamp(0.75rem,1.4vw,1.25rem)]">
          {label && (
            <motion.div
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: kit.fast, ease: kit.easeInOut }}
              className="origin-center bg-accent px-[0.5rem] py-[0.25rem] text-accent-foreground"
            >
              <motion.p
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: kit.fast, delay: kit.fast }}
                className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase"
              >
                {label}
              </motion.p>
            </motion.div>
          )}
          {title && (
            <MaskedLineReveal
              tag="h2"
              text={title}
              stagger={0.06}
              duration={kit.base}
              ease={kit.ease}
              className="mx-auto max-w-[14em] text-balance text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
            />
          )}
        </div>
        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: "1rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
            className="mx-auto max-w-[34rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground"
          >
            {description}
          </motion.p>
        )}
      </div>

      <div className="mx-auto mt-[clamp(2rem,4vw,3.5rem)] flex w-[var(--container)] max-w-[46rem] flex-col gap-6 rounded-[var(--radius-card)] bg-card p-6 sm:p-10 border border-border/80 shadow-xl relative overflow-hidden">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1 text-amber-400">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="size-5 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <HydraGlyph variant="ring" className="size-[2.25rem] text-accent opacity-80" />
        </div>

        <div aria-live="polite" className="grid min-w-0 w-full py-2">
          {list.map((item, i) => (
            <div key={i} aria-hidden="true" className="invisible col-start-1 row-start-1 flex flex-col gap-[1rem]">
              <p className="text-balance text-[length:var(--text-body-lg)] leading-[1.4] tracking-[-0.01em] [font-family:var(--font-heading)] [overflow-wrap:anywhere]">{`“${item.quote}”`}</p>
              <div className="flex flex-col gap-[0.25rem]">
                <p className="text-[length:var(--text-body)] font-semibold leading-[1.3]">{item.name}</p>
                {item.role && <p className="text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">{item.role}</p>}
              </div>
            </div>
          ))}
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure key={active} initial="hidden" animate="shown" exit="gone" className="col-start-1 row-start-1 flex flex-col gap-[1.25rem]">
              <div className="-mb-[0.15em] overflow-hidden pb-[0.15em]">
                <motion.blockquote
                  variants={{
                    hidden: { y: reduce ? 0 : "110%" },
                    shown: { y: 0, transition: { duration: reduce ? 0 : kit.base, ease: kit.ease } },
                    gone: { y: reduce ? 0 : "-110%", transition: { duration: reduce ? 0 : kit.fast, ease: kit.easeInOut } },
                  }}
                  className="text-balance text-[length:var(--text-body-lg)] leading-[1.4] tracking-[-0.01em] [font-family:var(--font-heading)] [overflow-wrap:anywhere]"
                >
                  <p>{`“${current.quote}”`}</p>
                </motion.blockquote>
              </div>
              <div className="-mb-[0.15em] overflow-hidden pb-[0.15em]">
                <motion.figcaption
                  variants={{
                    hidden: { y: reduce ? 0 : "110%" },
                    shown: { y: 0, transition: { duration: reduce ? 0 : kit.base, ease: kit.ease, delay: reduce ? 0 : 0.08 } },
                    gone: { y: reduce ? 0 : "-110%", transition: { duration: reduce ? 0 : kit.fast, ease: kit.easeInOut } },
                  }}
                  className="flex flex-col gap-[0.25rem]"
                >
                  <p className="text-[length:var(--text-body)] font-semibold leading-[1.3]">{current.name}</p>
                  {current.role && <p className="text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">{current.role}</p>}
                </motion.figcaption>
              </div>
            </motion.figure>
          </AnimatePresence>
        </div>

        {count > 1 && (
          <div className="flex items-center justify-between border-t border-border/50 pt-4 mt-2">
            <p aria-hidden="true" className="text-[length:var(--text-small)] font-mono tabular-nums text-muted-foreground">{`${shown + 1} / ${count}`}</p>
            <div className="flex items-center gap-[0.5rem]">
              <Arrow dir={-1} label="Previous testimonial" onClick={() => go(-1)} />
              <Arrow dir={1} label="Next testimonial" onClick={() => go(1)} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialDeepCoverflow;
