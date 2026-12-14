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
        brand="©WM Gutachtenzentrale"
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
          title="Mit über einem Jahrzehnt Berufserfahrung und zertifizierter Expertise schützt Mark Willemsen & die WM Gutachtenzentrale Ihre Werte und Rechte."
          button={{
            text: "Unsere Leistungen",
            href: "#services"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/front-view-male-checking-clipboard_23-2148332911.jpg"
          imageAlt="Front view male checking clipboard"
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
              imageSrc: "https://img.b2bpic.net/free-photo/salesman-using-green-screen-tablet-present-car-addons-options-clients_482257-124114.jpg",
              imageAlt: "Salesman using green screen tablet to present car addons options to clients",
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
              imageSrc: "https://img.b2bpic.net/free-photo/headlight-lamp-car_1203-7162.jpg",
              imageAlt: "Headlight lamp car",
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
              imageSrc: "https://img.b2bpic.net/free-photo/two-men-stand-showroom-against-cars-close-up-sales-manager-suit-that-sells-car-customer-seller-gives-key-customer_146671-14802.jpg",
              imageAlt: "Two men stand in the showroom against cars. Close-up of a sales manager in a suit that sells a car to a customer. The se",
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
              imageSrc: "https://img.b2bpic.net/free-photo/mechanic-working-with-wires-workshop_23-2147897983.jpg",
              imageAlt: "Mechanic working with wires at workshop",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryProjectTrack" data-webild-section-id="GalleryProjectTrack-1" data-section="gallery" data-scene>
        <GalleryProjectTrack
          title="Gutachten-Kategorien im Überblick"
          hoverLabel="Mehr erfahren"
          button={{
            text: "Jetzt Kontakt aufnehmen",
            href: "#contact"
          }}
          items={[
            {
              title: "Unfallgutachten & Schadensaufnahme",
              imageSrc: "https://img.b2bpic.net/free-photo/showroom-salesman-showing-price-list-green-screen-tablet-clients_482257-118357.jpg",
              imageAlt: "Showroom salesman showing price list on green screen tablet to clients",
              href: "#services"
            },
            {
              title: "Oldtimer & Klassiker Wertgutachten",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-expensive-barber-shop-chair_23-2148256916.jpg",
              imageAlt: "Close-up expensive barber shop chair",
              href: "#services"
            },
            {
              title: "Yacht- & Bootsgutachten",
              imageSrc: "https://img.b2bpic.net/free-photo/miami-bayside-landscape_23-2151636497.jpg",
              imageAlt: "Miami bayside landscape",
              href: "#services"
            },
            {
              title: "Technisches Gutachten & Mängelanalyse",
              imageSrc: "https://img.b2bpic.net/free-photo/mechanic-servicing-car-engine_1170-1302.jpg",
              imageAlt: "Mechanic servicing a car engine",
              href: "#services"
            },
            {
              title: "Leasingrückgabe Beratung",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-man-valet-holding-key_23-2149901404.jpg",
              imageAlt: "High angle man and valet holding key",
              href: "#services"
            },
            {
              title: "Gebrauchtwagencheck vor dem Kauf",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-man-checking-car_23-2148332952.jpg",
              imageAlt: "Handsome man checking a car",
              href: "#services"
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
              quote: "Nach meinem Auffahrunfall hat Herr Willemsen alles extrem zügig und kompetent abgewickelt. Das Gutachten lag binnen 24h vor und die Versicherung hat den Schaden komplett reguliert.",
              imageSrc: "https://img.b2bpic.net/free-photo/customer-showroom-haggling-with-car-salesperson-price_482257-124105.jpg",
              imageAlt: "Customer in showroom haggling with car salesperson over price"
            },
            {
              name: "Thomas B.",
              role: "Leasingnehmer",
              quote: "Dank der Leasingrückgabe-Begutachtung der WM Gutachtenzentrale konnte ich vor der Abgabe zwei Kratzer günstig beheben lassen und habe hunderte Euros gespart!",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-smiling-bearded-businessman-white-shirt-speaking-by-phone-standing-near-his-car-outdoors-streets-city-near-modern-office-center_496169-523.jpg",
              imageAlt: "Handsome, smiling, bearded businessman in white shirt, speaking by phone and standing near his car outdoors on the stree"
            },
            {
              name: "Dr. Andreas K.",
              role: "Oldtimer-Sammler",
              quote: "Erstklassiges Wertgutachten für meinen Klassiker. Sehr detaillierte Recherche, prozesssicher und absolut professionell.",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-bearded-male-dressed-brown-leather-jacket-sits-wheel-tuned-retro-car-with-open-door_613910-19234.jpg",
              imageAlt: "Stylish bearded male dressed in brown leather jacket sits behind the wheel of a tuned retro car with open door."
            },
            {
              name: "Sabine M.",
              role: "Gebrauchtwagenkäuferin",
              quote: "Der Gebrauchtwagencheck vor Ort hat uns vor einem Fehlkauf bewahrt. Die Verhandlungsunterstützung war Gold wert. Vielen Dank an die WM Gutachtenzentrale!",
              imageSrc: "https://img.b2bpic.net/free-photo/two-stylish-women-car-salon_1157-20851.jpg",
              imageAlt: "Two stylish women in a car salon"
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
              imageSrc: "https://img.b2bpic.net/free-photo/building-garage-door_1150-10767.jpg",
              imageAlt: "building and garage door"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-people-looking-car_23-2150171225.jpg",
              imageAlt: "Front view people looking at car"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/metallic-key-still-life_23-2151011256.jpg",
              imageAlt: "Metallic key still life"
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
