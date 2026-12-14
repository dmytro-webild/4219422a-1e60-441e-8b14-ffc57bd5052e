"use client";

import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import { useKitMotion } from "@/components/kit/kitMotion";
import LiquidGlassCarousel, { type LiquidGlassItem } from "./LiquidGlassCarousel";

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
    imageSrc: "https://img.b2bpic.net/free-photo/mobile-phone-hand-car-repair-service-center-blurred-background_493343-29999.jpg",
    href: "#contact",
  },
  {
    title: "Oldtimer & Klassiker Wertgutachten",
    category: "Wertanalyse",
    description: "Präzise Wertermittlung & Zustandsnoten für Versicherungen und Sammler.",
    imageSrc: "https://img.b2bpic.net/free-photo/digital-art-illustration-vintage-car-radio_23-2151356037.jpg",
    href: "#contact",
  },
  {
    title: "Yacht- & Bootsgutachten",
    category: "Maritim",
    description: "Fachgerechte Bewertung von Sportbooten, Motoryachten & Schiffen in NRW.",
    imageSrc: "https://img.b2bpic.net/free-photo/scenic-view-harbor-penyal-d-ifac-natural-park-calp-spain_181624-51320.jpg",
    href: "#contact",
  },
  {
    title: "Technisches Gutachten & Beweissicherung",
    category: "Technikcheck",
    description: "Gerichtsfeste Ursachenanalyse bei Motorschäden & Aggregatmängeln.",
    imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-man-woman-talking_23-2150171288.jpg",
    href: "#contact",
  },
  {
    title: "Leasingrückgabe Begutachtung",
    category: "Kostenersparnis",
    description: "Schutz vor überhöhten Minderwert-Forderungen der Leasinggesellschaft.",
    imageSrc: "https://img.b2bpic.net/free-photo/woman-salesperson-asking-sign-some-documents-car-dealership_651396-2022.jpg",
    href: "#contact",
  },
  {
    title: "Gebrauchtwagencheck vor dem Kauf",
    category: "Kaufberatung",
    description: "Unabhängige Kaufprüfung vor Ort zur Vermeidung von verdeckten Schäden.",
    imageSrc: "https://img.b2bpic.net/free-photo/young-auto-repairman-working-car-engine-while-using-digital-tablet-repair-shop_637285-4309.jpg",
    href: "#contact",
  },
];

const GalleryProjectTrack = ({
  label = "Foto-Karussell mit Glas-Effekt",
  title = "Gutachten-Kategorien im Überblick",
  items = DEFAULT_ITEMS,
  button = { text: "Jetzt Kontakt aufnehmen", href: "#contact" },
  ariaLabel = "Foto-Karussell mit Glas-Effekt",
  className,
}: GalleryProjectTrackProps) => {
  const reduce = Boolean(useReducedMotion());
  const kit = useKitMotion();

  const carouselItems: LiquidGlassItem[] = items.map((item) => ({
    image: item.imageSrc || "https://img.b2bpic.net/free-photo/male-female-mechanics-working-shop-car_23-2150170025.jpg",
    title: item.title,
    subtitle: item.category ? `${item.category}${item.description ? ` • ${item.description}` : ""}` : item.description,
    href: item.href || "#contact",
  }));

  return (
    <section aria-label={ariaLabel} className={cn("relative bg-background py-[var(--section-space)] text-foreground overflow-hidden", className)}>
      <div className="mx-auto w-[var(--container)] flex flex-col gap-8">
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

          {button && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: "1rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease }}
              className="self-start md:self-end"
            >
              <HydraArrowPill text={button.text} href={button.href} tone="deep" />
            </motion.div>
          )}
        </div>

        {/* Liquid Glass Carousel */}
        <LiquidGlassCarousel items={carouselItems} lensColor="#2563eb" />
      </div>
    </section>
  );
};

export default GalleryProjectTrack;
