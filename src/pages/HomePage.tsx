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
        brand="MW Gutachtenzentrale"
      />

      <div id="hero" data-webild-section="HeroColumnGrid" data-webild-section-id="HeroColumnGrid-1" data-section="hero" data-scene>
        <HeroColumnGrid
          title="MW Gutachtenzentrale – Ihr Kfz Sachverständiger in Düsseldorf & NRW"
          description="Zertifizierte Kfz-Unfallgutachten, Wertgutachten, Leasingrückgabe & Beweissicherung. Neutral, unabhängig und rund um die Uhr erreichbar."
          primaryButton={{
            text: "Jetzt Gutachten anfordern / 24h Service",
            href: "#contact"
          }}
          scrollHint="24/7 Notdienst – Tel: 0211 / 20529948"
          introDelay={0.2}
        />
      </div>

      <div id="about" data-webild-section="AboutIntroStatement" data-webild-section-id="AboutIntroStatement-1" data-section="about">
        <AboutIntroStatement
          label="Über uns"
          title="Mit über einem Jahrzehnt Berufserfahrung und zertifizierter Expertise schützt die MW Gutachtenzentrale Ihre Werte und Rechte."
          button={{
            text: "Unsere Leistungen",
            href: "#services"
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3NTLYHtSu6Ozl7WAhGZokJqyHS9/uploaded-1797272329493-ar6sgxcm.png"
          imageAlt="Mark Willemsen - Inhaber & Zertifizierter Kfz-Meister"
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
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryProjectTrack" data-webild-section-id="GalleryProjectTrack-1" data-section="gallery" data-scene>
        <GalleryProjectTrack
          label="Foto-Karussell mit Glas-Effekt"
          title="Gutachten-Kategorien im Überblick"
          button={{
            text: "Jetzt Kontakt aufnehmen",
            href: "#contact"
          }}
          items={[
            {
              title: "Unfallgutachten & Schadensaufnahme",
              category: "Unfallservice",
              description: "Neutral & 100% kostenfrei für Geschädigte. Schnellste Abwicklung in 24h.",
              imageSrc: "photo://car accident damage inspection",
              href: "#contact"
            },
            {
              title: "Oldtimer & Klassiker Wertgutachten",
              category: "Wertanalyse",
              description: "Präzise Wertermittlung & Zustandsnoten für Versicherungen und Sammler.",
              imageSrc: "photo://vintage classic car detail",
              href: "#contact"
            },
            {
              title: "Yacht- & Bootsgutachten",
              category: "Maritim",
              description: "Fachgerechte Bewertung von Sportbooten, Motoryachten & Schiffen in NRW.",
              imageSrc: "photo://luxury yacht in marina",
              href: "#contact"
            },
            {
              title: "Technisches Gutachten & Beweissicherung",
              category: "Technikcheck",
              description: "Gerichtsfeste Ursachenanalyse bei Motorschäden & Aggregatmängeln.",
              imageSrc: "photo://car engine technical inspection",
              href: "#contact"
            },
            {
              title: "Leasingrückgabe Begutachtung",
              category: "Kostenersparnis",
              description: "Schutz vor überhöhten Minderwert-Forderungen der Leasinggesellschaft.",
              imageSrc: "photo://car leasing return check",
              href: "#contact"
            },
            {
              title: "Gebrauchtwagencheck vor dem Kauf",
              category: "Kaufberatung",
              description: "Unabhängige Kaufprüfung vor Ort zur Vermeidung von verdeckten Schäden.",
              imageSrc: "photo://car inspection auto repair shop",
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
              quote: "Nach meinem Auffahrunfall hat die MW Gutachtenzentrale alles extrem zügig und kompetent abgewickelt. Das Gutachten lag binnen 24h vor und die Versicherung hat den Schaden komplett reguliert."
            },
            {
              name: "Thomas B.",
              role: "Leasingnehmer",
              quote: "Dank der Leasingrückgabe-Begutachtung der MW Gutachtenzentrale konnte ich vor der Abgabe zwei Kratzer günstig beheben lassen und habe hunderte Euros gespart!"
            },
            {
              name: "Dr. Andreas K.",
              role: "Oldtimer-Sammler",
              quote: "Erstklassiges Wertgutachten für meinen Klassiker. Sehr detaillierte Recherche, prozesssicher und absolut professionell."
            },
            {
              name: "Sabine M.",
              role: "Gebrauchtwagenkäuferin",
              quote: "Der Gebrauchtwagencheck vor Ort hat uns vor einem Fehlkauf bewahrt. Die Verhandlungsunterstützung war Gold wert. Vielen Dank an die MW Gutachtenzentrale!"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqGlyphRows" data-webild-section-id="FaqGlyphRows-1" data-section="faq">
        <FaqGlyphRows
          label="Häufige Fragen"
          title="Antworten zu unseren Kfz-Gutachten"
          description="Wichtige Fakten zu Kosten, Abwicklung, Vor-Ort-Terminen und der 24h-Erreichbarkeit der MW Gutachtenzentrale."
          button={{
            text: "Frage stellen / Anrufen",
            href: "tel:021120529948"
          }}
          items={[
            {
              title: "Was zeichnet die MW Gutachtenzentrale aus?",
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
              title: "Was leistet die MW Gutachtenzentrale beim Gebrauchtwagenkauf?",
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
