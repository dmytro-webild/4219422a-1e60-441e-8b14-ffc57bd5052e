import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="GutachtenZentrale NRW"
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
              name: "Spezialisierungen",
              href: "#gallery"
            },
            {
              name: "Häufige Fragen",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Kontakt aufnehmen",
            href: "#contact"
          }}
          introDelay={1.7}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterLimeWordmark
          description="Bereit für ein fachkundiges Gutachten? Kontaktieren Sie unser unabhängiges Sachverständigenbüro in NRW noch heute."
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
                  text: "Spezialisierungen",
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
              title: "Rechtliches",
              links: [
                {
                  text: "Impressum",
                  href: "#"
                },
                {
                  text: "Datenschutz",
                  href: "#"
                },
                {
                  text: "AGB",
                  href: "#"
                }
              ]
            }
          ]}
          wordmark="GutachtenZentrale NRW"
          city="Düsseldorf"
          timeZone="Europe/Berlin"
          copyright="© 2026 GutachtenZentrale NRW. Alle Rechte vorbehalten."
          primaryButton={{
            text: "",
            href: ""
          }}
        />
      </footer>
    </div>
  );
}
