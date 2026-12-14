import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="MW Gutachtenzentrale"
          navItems={[
            {
              name: "Über uns",
              href: "#about"
            },
            {
              name: "Leistungen",
              href: "#services"
            },
            {
              name: "Gutachten",
              href: "#gallery"
            },
            {
              name: "Kundenstimmen",
              href: "#testimonial"
            },
            {
              name: "Häufige Fragen",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "0211 / 20529948",
            href: "tel:021120529948"
          }}
          introDelay={1.7}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterLimeWordmark
          description="MW Gutachtenzentrale – Ihr zertifizierter Kfz Sachverständiger in Düsseldorf & ganz NRW. 24/7 erreichbar unter 0211 / 20529948."
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Startseite",
                  href: "#hero"
                },
                {
                  text: "Über uns",
                  href: "#about"
                },
                {
                  text: "Leistungen",
                  href: "#services"
                },
                {
                  text: "Gutachten-Arten",
                  href: "#gallery"
                },
                {
                  text: "Kundenstimmen",
                  href: "#testimonial"
                },
                {
                  text: "Häufige Fragen",
                  href: "#faq"
                },
                {
                  text: "Kontakt",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Kontakt & Standort",
              links: [
                {
                  text: "Hoferhofstraße 68a, 40468 Düsseldorf",
                  href: "#contact"
                },
                {
                  text: "Tel: 0211 / 20529948",
                  href: "tel:021120529948"
                },
                {
                  text: "info@gutachtenzentrale-nrw.de",
                  href: "mailto:info@gutachtenzentrale-nrw.de"
                }
              ]
            },
            {
              title: "Rechtliches",
              links: [
                {
                  text: "Impressum",
                  href: "#"
                },
                {
                  text: "Datenschutz",
                  href: "#"
                }
              ]
            }
          ]}
          wordmark="MW Gutachtenzentrale"
          city="Düsseldorf"
          timeZone="Europe/Berlin"
          copyright="© 2026 MW Gutachtenzentrale – Inhaber Mark Willemsen. Alle Rechte vorbehalten."
          primaryButton={{
            text: "Gutachten anfordern",
            href: "#contact"
          }}
        />
      </footer>
    </div>
  );
}
