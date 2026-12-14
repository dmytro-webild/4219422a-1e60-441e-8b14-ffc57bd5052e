"use client";

import { useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import HydraArrowPill from "@/components/kit/HydraArrowPill";

type NavItem = { name: string; href: string };
type Button = { text: string; href: string };

type NavbarBoxLinksProps = {
  brand?: string;
  logoSrc?: string;
  email?: string;
  phone?: string;
  navItems?: NavItem[];
  primaryButton?: Button;
  menuText?: string;
  closeText?: string;
  introDelay?: number;
};

const EASE_OUT = [0.19, 1, 0.22, 1] as const;

const DEFAULT_ITEMS: NavItem[] = [
  { name: "Über uns", href: "#about" },
  { name: "Leistungen", href: "#services" },
  { name: "Gutachten", href: "#gallery" },
  { name: "Kundenstimmen", href: "#testimonial" },
  { name: "Häufige Fragen", href: "#faq" },
  { name: "Kontakt", href: "#contact" },
];

const NavbarBoxLinks = ({
  brand = "WM Gutachtenzentrale",
  logoSrc,
  email = "info@gutachtenzentrale-nrw.de",
  phone = "0211 / 20529948",
  navItems = DEFAULT_ITEMS,
  primaryButton = { text: "Jetzt Gutachten anfordern / 24h Service", href: "#contact" },
  menuText = "Menü",
  closeText = "Schließen",
  introDelay = 0,
}: NavbarBoxLinksProps) => {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  useMenuDialog(open, panelRef, () => setOpen(false));

  const { scrollY } = useScroll();
  const shift = useMotionValue(0);
  const hidden = useRef(false);
  useMotionValueEvent(scrollY, "change", (value) => {
    const previous = scrollY.getPrevious() ?? 0;
    const hide = value > 180 && value > previous;
    if (hide === hidden.current) return;
    hidden.current = hide;
    animate(shift, hide ? -180 : 0, { duration: reduce ? 0 : 0.6, ease: EASE_OUT });
  });

  const logo = logoSrc ? (
    <img src={logoSrc} alt={brand} loading="eager" decoding="async" className="h-[1.5rem] w-auto max-w-[8rem] object-contain" />
  ) : (
    <div className="flex flex-col">
      <span className="whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-bold leading-none tracking-[-0.04em] text-foreground">
        {brand}
      </span>
      <span className="font-[family-name:var(--font-label)] text-[0.7rem] uppercase tracking-wider text-muted-foreground">
        Kfz-Sachverständigenbüro Düsseldorf
      </span>
    </div>
  );

  return (
    <>
      <motion.nav
        aria-label="Main"
        initial={reduce ? false : { opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE_OUT, delay: introDelay }}
        style={{ y: shift }}
        className="fixed inset-x-0 top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
      >
        {/* Top Direct Contact Bar (Email, Phone & Service Inquiry Button) */}
        <div className="bg-deep text-deep-foreground border-b border-white/10 text-xs py-2 px-4">
          <div className="mx-auto flex max-w-[var(--max-w)] items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-4 sm:gap-6 text-sm">
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-1.5 hover:text-accent transition-colors font-medium text-white/90"
              >
                <svg className="w-4 h-4 text-accent shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="truncate">{email}</span>
              </a>

              <a
                href={`tel:${phone.replace(/[^0-9+]/g, "")}`}
                className="flex items-center gap-1.5 hover:text-accent transition-colors font-semibold text-accent"
              >
                <svg className="w-4 h-4 text-accent shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>Tel: {phone}</span>
              </a>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent/20 text-accent text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                24/7 Notdienst Vor Ort
              </span>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-bold hover:bg-accent/90 transition-all shadow-sm"
              >
                {primaryButton.text}
              </a>
            </div>
          </div>
        </div>

        {/* Main Navbar Links & Brand */}
        <div className="mx-auto flex max-w-[var(--max-w)] items-center justify-between gap-4 p-3 lg:px-4">
          <a href="#" className="flex min-w-0 shrink-0 items-center gap-3">
            {logo}
          </a>

          {navItems.length > 0 && (
            <ul className="hidden items-center gap-6 lg:flex">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`}>
                  <a href={item.href} className="btn-link whitespace-nowrap text-sm font-medium text-foreground hover:text-accent">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <HydraArrowPill text="Anrufen: 0211 / 20529948" href="tel:021120529948" tone="deep" />
            </div>

            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="inline-flex items-center justify-center p-2 rounded-md bg-card text-card-foreground border border-border lg:hidden font-mono text-xs uppercase font-bold"
            >
              {menuText}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-[70] flex flex-col bg-deep text-deep-foreground p-6"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <a href="#" onClick={() => setOpen(false)} className="flex min-w-0 shrink-0 items-center">
                <span className="font-heading font-bold text-lg text-white">{brand}</span>
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-3 py-1.5 rounded-full bg-white/10 text-xs font-mono uppercase tracking-wider text-white"
              >
                {closeText}
              </button>
            </div>

            {/* Direct contact info inside mobile menu */}
            <div className="my-4 p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-2">
              <a href={`tel:${phone.replace(/[^0-9+]/g, "")}`} className="flex items-center gap-2 text-accent font-bold text-base">
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>{phone}</span>
              </a>
              <a href={`mailto:${email}`} className="flex items-center gap-2 text-white/80 text-sm">
                <svg className="w-4 h-4 shrink-0 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>{email}</span>
              </a>
            </div>

            <ul className="flex flex-col gap-4 my-auto">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`}>
                  <motion.a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={reduce ? false : { opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
                    className="block font-heading text-2xl font-bold tracking-tight text-white hover:text-accent transition-colors"
                  >
                    {item.name}
                  </motion.a>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-4 border-t border-white/10">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block w-full text-center bg-accent text-accent-foreground font-bold py-3.5 rounded-full text-base shadow-lg"
              >
                {primaryButton.text}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavbarBoxLinks;
