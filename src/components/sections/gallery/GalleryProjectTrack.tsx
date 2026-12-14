"use client";

import { useRef, useState, useEffect, useCallback, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import { useKitMotion } from "@/components/kit/kitMotion";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Project = {
  title: string;
  imageSrc?: string;
  imageAlt?: string;
  href?: string;
  category?: string;
  description?: string;
};

type GalleryProjectTrackProps = {
  label?: string;
  title?: string;
  items?: Project[];
  hoverLabel?: string;
  button?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
};

const wipe = [0.65, 0, 0.35, 1] as const;

const DEFAULT_ITEMS: Project[] = [
  {
    title: "Unfallgutachten & Schadensaufnahme",
    category: "Unfallservice",
    description: "Neutral & 100% kostenfrei für Geschädigte. Schnellste Abwicklung in 24h.",
    imageSrc: "https://img.b2bpic.net/free-photo/distraught-man-feeling-sad-while-showing-his-mechanic-car-breakdown-auto-repair-shop_637285-7708.jpg",
    imageAlt: "Distraught man feeling sad while showing to his mechanic a car breakdown in auto repair shop",
    href: "#contact",
  },
  {
    title: "Oldtimer & Klassiker Wertgutachten",
    category: "Wertanalyse",
    description: "Präzise Wertermittlung & Zustandsnoten für Versicherungen und Sammler.",
    imageSrc: "https://img.b2bpic.net/free-photo/auto-repairmen-examining-undercarriage-car-workshop_637285-7634.jpg",
    imageAlt: "Auto repairmen examining undercarriage of a car in a workshop",
    href: "#contact",
  },
  {
    title: "Yacht- & Bootsgutachten",
    category: "Maritim",
    description: "Fachgerechte Bewertung von Sportbooten, Motoryachten & Schiffen in NRW.",
    imageSrc: "https://img.b2bpic.net/free-photo/yachts-monaco-harbor_1182-966.jpg",
    imageAlt: "Yachts in Monaco harbor.",
    href: "#contact",
  },
  {
    title: "Technisches Gutachten & Beweissicherung",
    category: "Technikcheck",
    description: "Gerichtsfeste Ursachenanalyse bei Motorschäden & Aggregatmängeln.",
    imageSrc: "https://img.b2bpic.net/free-photo/distraught-mechanic-having-problems-while-repairing-car-engine-using-laptop-auto-repair-shop_637285-7654.jpg",
    imageAlt: "Distraught mechanic having problems while repairing car engine and using laptop in auto repair shop",
    href: "#contact",
  },
  {
    title: "Leasingrückgabe Begutachtung",
    category: "Kostenersparnis",
    description: "Schutz vor überhöhten Minderwert-Forderungen der Leasinggesellschaft.",
    imageSrc: "https://img.b2bpic.net/free-photo/auto-service-salon-doign-car-wrapping_23-2149593880.jpg",
    imageAlt: "Auto service salon doign car wrapping",
    href: "#contact",
  },
  {
    title: "Gebrauchtwagencheck vor dem Kauf",
    category: "Kaufberatung",
    description: "Unabhängige Kaufprüfung vor Ort zur Vermeidung von verdeckten Schäden.",
    imageSrc: "https://img.b2bpic.net/free-photo/car-being-taking-care-workshop_23-2149580548.jpg",
    imageAlt: "Car being taking care of in workshop",
    href: "#contact",
  },
];

const Linked = ({ item, className, children }: { item: Project; className: string; children: ReactNode }) =>
  item.href ? (
    <a href={item.href} className={className}>
      {children}
    </a>
  ) : (
    <div className={className}>{children}</div>
  );

const CategorySwipeCard = ({ item, index, hoverLabel }: { item: Project; index: number; hoverLabel: string }) => {
  const kit = useKitMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <Linked
      item={item}
      className="group relative flex-none w-[84vw] sm:w-[340px] md:w-[380px] snap-center select-none cursor-pointer"
    >
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, ease: kit.ease, delay: index * 0.08 }}
        className="kit-card relative flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-card border border-border/60 shadow-md transition-all duration-300 group-hover:border-accent/60 group-hover:shadow-xl"
      >
        {/* Card Header / Image Block */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-deep border-b border-border/40 p-4 flex flex-col justify-between">
          {item.imageSrc ? (
            <>
              <MotionMedia
                src={item.imageSrc}
                alt={item.imageAlt ?? item.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/30 to-transparent" />
            </>
          ) : (
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-deep via-slate-900 to-deep opacity-90" />
          )}

          <div className="relative z-10 flex items-center justify-between w-full">
            {item.category ? (
              <div className="bg-accent px-[0.5rem] py-[0.25rem] text-accent-foreground font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-wider rounded-sm">
                {item.category}
              </div>
            ) : <div />}

            <div className="flex size-[2.25rem] items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform duration-300 group-hover:scale-110 shadow-sm">
              <svg className="size-[0.875rem] transform transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </div>

          <div className="relative z-10 mt-auto pt-4">
            <span className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] text-accent/80 uppercase tracking-wider font-bold">
              Kategorie 0{index + 1}
            </span>
            <h3 className="text-[length:var(--text-body-lg)] font-medium font-[family-name:var(--font-heading)] text-white leading-[1.2] mt-0.5">
              {item.title}
            </h3>
          </div>
        </div>

        {/* Card Content Footer */}
        <div className="p-5 flex flex-col justify-between flex-grow bg-card">
          {item.description && (
            <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed font-sans mb-4">
              {item.description}
            </p>
          )}

          <div className="inline-flex items-center gap-2 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase font-semibold text-accent tracking-wider group-hover:translate-x-1 transition-transform">
            <span>{hoverLabel}</span>
            <svg className="size-[0.75rem]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </motion.div>
    </Linked>
  );
};

const GalleryProjectTrack = ({
  label = "Wischbare Galerie",
  title = "Gutachten-Kategorien im Überblick",
  items = DEFAULT_ITEMS,
  hoverLabel = "Kategorie wählen & Gutachten anfordern",
  button = { text: "Jetzt Kontakt aufnehmen", href: "#contact" },
  ariaLabel = "Wischbare Leistungskategorien",
  className,
}: GalleryProjectTrackProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduce = Boolean(useReducedMotion());
  const kit = useKitMotion();

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width || 340;
    const index = Math.round(el.scrollLeft / (cardWidth + 24));
    setActiveIndex(Math.max(0, Math.min(items.length - 1, index)));
  }, [items.length]);

  const scrollPrev = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width || 340;
    el.scrollBy({ left: -(cardWidth + 24), behavior: "smooth" });
  };

  const scrollNext = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width || 340;
    el.scrollBy({ left: cardWidth + 24, behavior: "smooth" });
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <section aria-label={ariaLabel} className={cn("relative bg-background py-[var(--section-space)] text-foreground overflow-hidden", className)}>
      <div className="mx-auto w-[var(--container)] flex flex-col items-start gap-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between w-full gap-4">
          <div className="flex flex-col items-start gap-[clamp(1rem,1.6vw,1.5rem)]">
            {label && (
              <motion.div
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: kit.fast, ease: wipe }}
                className="origin-left bg-accent px-[0.5rem] py-[0.25rem] text-accent-foreground"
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

            <MaskedLineReveal
              text={title}
              tag="h2"
              stagger={0.06}
              duration={kit.base}
              ease={kit.ease}
              className="max-w-[16em] text-balance text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
            />
          </div>

          <div className="flex items-center gap-3 self-end">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Vorherige Kategorie"
              className="flex size-[3rem] shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground ring-1 ring-transparent transition-[background-color,color,box-shadow] duration-300 hover:bg-deep hover:text-accent hover:ring-accent focus-visible:bg-deep focus-visible:text-accent focus-visible:ring-accent focus-visible:outline-none"
            >
              <svg className="size-[1rem] rotate-180" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Nächste Kategorie"
              className="flex size-[3rem] shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground ring-1 ring-transparent transition-[background-color,color,box-shadow] duration-300 hover:bg-deep hover:text-accent hover:ring-accent focus-visible:bg-deep focus-visible:text-accent focus-visible:ring-accent focus-visible:outline-none"
            >
              <svg className="size-[1rem]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Swipeable Track */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory px-[calc((100vw-min(100vw-2*var(--gutter),var(--container)))/2)] pb-8 pt-2 no-scrollbar scroll-smooth cursor-grab active:cursor-grabbing"
      >
        {items.map((item, index) => (
          <CategorySwipeCard key={index} index={index} item={item} hoverLabel={hoverLabel} />
        ))}
      </div>

      {/* Footer Controls & Pagination */}
      <div className="mx-auto w-[var(--container)] px-4 mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Dots */}
        <div className="flex items-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                const el = scrollRef.current;
                if (!el) return;
                const cardWidth = el.firstElementChild?.getBoundingClientRect().width || 340;
                el.scrollTo({ left: i * (cardWidth + 24), behavior: "smooth" });
              }}
              aria-label={`Zu Kategorie ${i + 1} springen`}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === activeIndex ? "w-8 bg-accent" : "w-2 bg-foreground/20 hover:bg-foreground/40"
              )}
            />
          ))}
        </div>

        {button && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: "1rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease }}
          >
            <HydraArrowPill text={button.text} href={button.href} tone="deep" />
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default GalleryProjectTrack;
