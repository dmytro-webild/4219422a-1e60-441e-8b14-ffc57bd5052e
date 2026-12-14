import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import AboutIntroStatement from "@/components/sections/about/AboutIntroStatement";
import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import GalleryProjectTrack from "@/components/sections/gallery/GalleryProjectTrack";
import TestimonialDeepCoverflow from "@/components/sections/testimonial/TestimonialDeepCoverflow";
import FaqGlyphRows from "@/components/sections/faq/FaqGlyphRows";
import ContactColumnWindow from "@/components/sections/contact/ContactColumnWindow";
import LoaderHairlineColumns from "@/components/loaders/LoaderHairlineColumns";

export default function HomePage() {
  return (
    <>
      <LoaderHairlineColumns
        brand="WM Gutachtenzentrale"
      />

      <div id="hero" data-webild-section="HeroColumnGrid" data-webild-section-id="HeroColumnGrid-1" data-section="hero" data-scene>
        <HeroColumnGrid
          title="WM Gutachtenzentrale – Ihr Kfz Sachverständiger in Düsseldorf & NRW"
          description="Zertifizierte Kfz-Unfallgutachten, Wertgutachten, Leasingrückgabe & Beweissicherung. Neutral, unabhängig und rund um die Uhr erreichbar."
          primaryButton={{
            text: "Jetzt Gutachten anfordern / 24h Service",
            href: "#contact"
          }}
          scrollHint="24/7 Notdienst • Tel: 0211 / 20529948"
          introDelay={0.2}
        />
      </div>

      <div id="about" data-webild-section="AboutIntroStatement" data-webild-section-id="AboutIntroStatement-1" data-section="about">
        <AboutIntroStatement
          label="Über uns"
          title="Mit über einem Jahrzehnt Berufserfahrung und zertifizierter Expertise schützt die WM Gutachtenzentrale Ihre Werte und Rechte."
          button={{
            text: "Unsere Leistungen",
            href: "#services"
          }}
          imageSrc="photo://professional vehicle appraiser inspecting modern luxury car in clean workshop"
          imageAlt="Zertifizierter Kfz-Gutachter der WM Gutachtenzentrale bei der Fahrzeugprüfung"
        />
      </div>

      <div id="services" data-webild-section="ServicesIndustryTiles" data-webild-section-id="ServicesIndustryTiles-1" data-section="services">
        <ServicesIndustryTiles
          label="Unsere Spezialisierungen"
          title="Prozesssichere Gutachten für Privat- & Geschäftskunden"
          description="Ob unverschuldeter Unfall, Wertgutachten für Oldtimer oder Leasingrückgabe – wir sind schnell vor Ort in Düsseldorf und ganz Nordrhein-Westfalen."
          linkText="Gutachten anfragen"
          items={[
            {
              title: "Kfz-Unfallgutachten",
              description: "Exakte und neutrale Feststellung aller Unfallschäden zur Wahrung Ihrer Ansprüche.",
              facts: [
                "Für Geschädigte zu 100% kostenfrei (zahlt gegnerische Versicherung)",
                "Direkte Abrechnung mit dem Versicherungsträger",
                "Ermittlung von Reparaturkosten, Wertminderung & Restwert"
              ],
              imageSrc: "photo://car appraiser inspecting accident damage on modern vehicle",
              imageAlt: "Kfz-Gutachter der WM Gutachtenzentrale prüft Karosserieschaden",
              href: "#contact"
            },
            {
              title: "Wertgutachten & Oldtimer",
              description: "Verlässliche Markt- und Wiederbeschaffungswertanalyse für Klassiker & Exoten.",
              facts: [
                "Oldtimer- und Youngtimer-Einstufungen für Versicherungen",
                "Objektive Wertermittlung für An- und Verkauf",
                "Detaillierte Dokumentation in Wort & Bild"
              ],
              imageSrc: "photo://classic sports car in clean valuation showroom",
              imageAlt: "Wertgutachten für Oldtimer und Klassiker",
              href: "#contact"
            },
            {
              title: "Leasingrückgabe & Zustandsbericht",
              description: "Vermeiden Sie hohe Nachzahlungen bei der Fahrzeugrückgabe an den Leasinggeber.",
              facts: [
                "Unabhängige Untersuchung aller Karosserie- & Technikmängel",
                "Konkrete Empfehlungen für preisgünstige Reparaturen vor Abgabe",
                "Checkliste für Schlüssel, Unterlagen & Zubehör"
              ],
              imageSrc: "photo://vehicle appraiser inspecting modern car body with tablet",
              imageAlt: "Unabhängige Begutachtung zur Leasingrückgabe",
              href: "#contact"
            },
            {
              title: "Technisches Gutachten & Beweissicherung",
              description: "Aufklärung von Schadensursachen und kostenlose Beweissicherung bei Unfallunclaritäten.",
              facts: [
                "Analyse von Motorschäden, Getriebemängeln & Aggregaten",
                "Kostenfreie Fahrzeugaufnahme & Beweissicherung an unserem Büro",
                "Kompetente Kaufberatung & Gebrauchtwagencheck vor Ort"
              ],
              imageSrc: "photo://automotive engineer inspecting modern engine bay in service center",
              imageAlt: "Technisches Gutachten und Beweissicherung",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryProjectTrack" data-webild-section-id="GalleryProjectTrack-1" data-section="gallery" data-scene>
        <GalleryProjectTrack
          title="Gutachten-Kategorien im Überblick"
          hoverLabel="Kategorie wählen & Gutachten anfordern"
          button={{
            text: "Jetzt Kontakt aufnehmen",
            href: "#contact"
          }}
          items={[
            {
              title: "Unfallgutachten & Schadensaufnahme",
              category: "Unfallservice",
              description: "Neutral & 100% kostenfrei für Geschädigte. Schnellste Abwicklung in 24h.",
              imageSrc: "photo://car appraiser examining damaged front bumper of modern sedan",
              imageAlt: "Schadensaufnahme und Unfallgutachten Vor-Ort",
              href: "#contact"
            },
            {
              title: "Oldtimer & Klassiker Wertgutachten",
              category: "Wertanalyse",
              description: "Präzise Wertermittlung & Zustandsnoten für Versicherungen und Sammler.",
              imageSrc: "photo://vintage classic car in showroom for expert valuation",
              imageAlt: "Wertgutachten für Oldtimer und Klassiker",
              href: "#contact"
            },
            {
              title: "Yacht- & Bootsgutachten",
              category: "Maritim",
              description: "Fachgerechte Bewertung von Sportbooten, Motoryachten & Schiffen in NRW.",
              imageSrc: "photo://luxurious motor yacht on water for maritime valuation",
              imageAlt: "Yacht- und Bootsgutachten in NRW",
              href: "#contact"
            },
            {
              title: "Technisches Gutachten & Beweissicherung",
              category: "Technikcheck",
              description: "Gerichtsfeste Ursachenanalyse bei Motorschäden & Aggregatmängeln.",
              imageSrc: "photo://automotive expert using diagnostic laptop on modern car engine",
              imageAlt: "Technisches Gutachten und Motordiagnose",
              href: "#contact"
            },
            {
              title: "Leasingrückgabe Begutachtung",
              category: "Kostenersparnis",
              description: "Schutz vor überhöhten Minderwert-Forderungen der Leasinggesellschaft.",
              imageSrc: "photo://car appraiser measuring paint thickness on modern car",
              imageAlt: "Zustandsprüfung vor der Leasingrückgabe",
              href: "#contact"
            },
            {
              title: "Gebrauchtwagencheck vor dem Kauf",
              category: "Kaufberatung",
              description: "Unabhängige Kaufprüfung vor Ort zur Vermeidung von verdeckten Schäden.",
              imageSrc: "photo://vehicle inspector checking modern luxury car before purchase",
              imageAlt: "Gebrauchtwagen-Check vor dem Kauf",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialDeepCoverflow" data-webild-section-id="TestimonialDeepCoverflow-1" data-section="testimonial">
        <TestimonialDeepCoverflow
          label="Erfahrungsberichte"
          title="Was unsere Kunden sagen"
          description="Vertrauen und Zufriedenheit bei Autofahrern, Firmenkunden und Leasingnehmern in Düsseldorf und Umgebung."
          items={[
            {
              name: "Michael S.",
              role: "Autofahrer aus Düsseldorf",
              quote: "Nach meinem Auffahrunfall hat die WM Gutachtenzentrale alles extrem zügig und kompetent abgewickelt. Das Gutachten lag binnen 24h vor und die Versicherung hat den Schaden komplett reguliert.",
              imageSrc: "photo://professional male car owner standing near modern sedan",
              imageAlt: "Michael S. - Zufriedener Kunde der WM Gutachtenzentrale"
            },
            {
              name: "Thomas B.",
              role: "Leasingnehmer",
              quote: "Dank der Leasingrückgabe-Begutachtung der WM Gutachtenzentrale konnte ich vor der Abgabe zwei Kratzer günstig beheben lassen und habe hunderte Euros gespart!",
              imageSrc: "photo://businessman standing near modern executive car",
              imageAlt: "Thomas B. - Leasingnehmer nach Gutachten"
            },
            {
              name: "Dr. Andreas K.",
              role: "Oldtimer-Sammler",
              quote: "Erstklassiges Wertgutachten für meinen Klassiker. Sehr detaillierte Recherche, prozesssicher und absolut professionell.",
              imageSrc: "photo://gentleman standing near classic vintage car",
              imageAlt: "Dr. Andreas K. - Oldtimer-Sammler"
            },
            {
              name: "Sabine M.",
              role: "Gebrauchtwagenkäuferin",
              quote: "Der Gebrauchtwagencheck vor Ort hat uns vor einem Fehlkauf bewahrt. Die Verhandlungsunterstützung war Gold wert. Vielen Dank an die WM Gutachtenzentrale!",
              imageSrc: "photo://professional woman standing near modern car",
              imageAlt: "Sabine M. - Gebrauchtwagenkäuferin"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqGlyphRows" data-webild-section-id="FaqGlyphRows-1" data-section="faq">
        <FaqGlyphRows
          label="Häufige Fragen"
          title="Antworten zu unseren Kfz-Gutachten"
          description="Wichtige Fakten zu Kosten, Abwicklung, Vor-Ort-Terminen und der 24h-Erreichbarkeit der WM Gutachtenzentrale."
          button={{
            text: "Frage stellen / Anrufen",
            href: "tel:021120529948"
          }}
          items={[
            {
              title: "Was zeichnet die WM Gutachtenzentrale aus?",
              description: "Wir arbeiten stets kundenorientiert, transparent und unabhängig. Unsere erstellten Gutachten sind prozesssicher und gerichtsfest. Wir sind 24 Stunden am Tag erreichbar – auch an Wochenenden und Feiertagen – und kommen direkt zu Ihrem Standort."
            },
            {
              title: "Wer bezahlt das Kfz-Unfallgutachten?",
              description: "Bei einem unverschuldeten Verkehrsunfall ist die Haftpflichtversicherung des Verursachers gesetzlich verpflichtet, die Gesamtkosten des Kfz-Gutachters zu tragen. Wir rechnen direkt mit der gegnerischen Versicherung ab."
            },
            {
              title: "Wie schnell erhalte ich mein Gutachten?",
              description: "In der Regel ist Ihr Schadensgutachten bereits innerhalb von 24 bis 48 Stunden fertiggestellt und wird auf Wunsch umgehend an Sie sowie die regulierende Versicherung übermittelt."
            },
            {
              title: "Wie unterstützen Sie bei der Leasingrückgabe?",
              description: "Wir begutachten Ihr Leasingfahrzeug vor der Abgabe an den Händler. Wir stellen fest, welche Schäden über normale Gebrauchsspuren hinausgehen, und geben Ihnen wirtschaftliche Reparaturempfehlungen."
            },
            {
              title: "Was leistet die WM Gutachtenzentrale beim Gebrauchtwagenkauf?",
              description: "Wir begleiten Sie zum Besichtigungstermin und prüfen das Fahrzeug gründlich auf verdeckte Vorschäden, Lackdichte, Tachostand und Zustand aller wesentlichen Komponenten."
            },
            {
              title: "Welche Regionen deckt Ihr Vor-Ort-Service ab?",
              description: "Wir sind im gesamten Raum Düsseldorf, Erkrath, Neuss, Ratingen, Mettmann und ganz Nordrhein-Westfalen flexibel für Sie vor Ort im Einsatz."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactColumnWindow" data-webild-section-id="ContactColumnWindow-1" data-section="contact">
        <ContactColumnWindow
          title="Jetzt Gutachten anfordern oder 24h Service nutzen"
          submitText="Anfrage kostenfrei absenden"
          successText="Vielen Dank! Wir melden uns umgehend bei Ihnen zurück."
          images={[
            {
              imageSrc: "photo://professional car appraiser inspecting modern car in workshop",
              imageAlt: "Kfz-Gutachten und Schadensanalyse in der Werkstatt"
            },
            {
              imageSrc: "photo://automotive expert running computer diagnostics on modern vehicle",
              imageAlt: "Diagnose und Kfz-Gutachten Vor-Ort"
            },
            {
              imageSrc: "photo://friendly car appraiser explaining report to customer near modern vehicle",
              imageAlt: "Persönliche Beratung für Ihr Kfz-Gutachten in Düsseldorf & NRW"
            }
          ]}
          sendingText="Wird gesendet..."
          errorText="Fehler beim Senden. Bitte erneut versuchen."
          labels={{
            name: "Ihr Name / Ansprechpartner",
            company: "Fahrzeugmodell / Kennzeichen",
            email: "E-Mail-Adresse oder Telefonnummer",
            message: "Ihr Anliegen (z.B. Unfallschaden, Wertgutachten, Leasingrückgabe)"
          }}
        />
      </div>
    </>
  );
}
