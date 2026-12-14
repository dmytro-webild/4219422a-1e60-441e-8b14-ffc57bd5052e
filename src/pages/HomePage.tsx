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
        brand="©GutachtenZentrale NRW"
      />

      <div id="hero" data-webild-section="HeroColumnGrid" data-webild-section-id="HeroColumnGrid-1" data-section="hero" data-scene>
        <HeroColumnGrid
          title="Unabhängige Gutachten für Ihre Immobilie"
          description="Ihr sachkundiger Partner für Wertermittlung und Baugutachten in NRW."
          primaryButton={{
            text: "Leistungen ansehen",
            href: "#services"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/circle-from-drafts-construction-tools_23-2147831905.jpg"
          imageAlt="construction tools and blueprints on desk"
          introDelay={1.7}
        />
      </div>

      <div id="about" data-webild-section="AboutIntroStatement" data-webild-section-id="AboutIntroStatement-1" data-section="about">
        <AboutIntroStatement
          label="Über uns"
          title="Präzision und Unabhängigkeit bilden das Fundament jedes rechtssicheren Gutachtens, das unser erfahrenes Gutachterbüro in NRW für Sie erstellt."
          button={{
            text: "Mehr erfahren",
            href: "#services"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/white-paper-with-stationeries-wooden-backdrop_23-2147885710.jpg"
          imageAlt="White paper with stationeries on wooden backdrop"
        />
      </div>

      <div id="services" data-webild-section="ServicesIndustryTiles" data-webild-section-id="ServicesIndustryTiles-1" data-section="services">
        <ServicesIndustryTiles
          title="Fundierte Expertise für Ihr Projekt"
          linkText="Jetzt anfragen"
          items={[
            {
              title: "Immobilien Wert",
              description: "Marktgerechte Wertermittlung für Ihr Objekt.",
              facts: [
                "Verkehrswert nach ImmoWertV",
                "Für Kauf und Verkauf",
                "Rechtssichere Berichte"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-blank-clipboard-keyboard-blueprint_23-2148183049.jpg",
              imageAlt: "Top view of blank clipboard and keyboard over blueprint",
              href: "#contact"
            },
            {
              title: "Bauschaden Analyse",
              description: "Präzise Erfassung aller Mängel am Gebäude.",
              facts: [
                "Ursachen von Feuchte",
                "Risse und Baumängel",
                "Dokumentation für Gericht"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/view-steel-hammer-with-other-construction-elements-tools_23-2150576380.jpg",
              imageAlt: "View of steel hammer with other construction elements and tools",
              href: "#contact"
            },
            {
              title: "Energie Beratung",
              description: "Konzepte zur Senkung der Energiekosten.",
              facts: [
                "Effizienz im Gebäude",
                "Einsparpotenziale nutzen",
                "Förderfähige Beratung"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/photovoltaics-plant-researchers-doing-meeting-looking-chroma-key-monitor_482257-119762.jpg",
              imageAlt: "Photovoltaics plant researchers doing meeting looking at chroma key monitor",
              href: "#contact"
            },
            {
              title: "Kaufberatung Bau",
              description: "Unabhängige Prüfung vor dem Hauskauf.",
              facts: [
                "Prüfung der Bausubstanz",
                "Schutz vor Fehlkäufen",
                "Klare Einschätzung"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/elevated-view-green-cutting-mat-stationeries-yellow-background_23-2147879748.jpg",
              imageAlt: "Elevated view of green cutting mat and stationeries on yellow background",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryProjectTrack" data-webild-section-id="GalleryProjectTrack-1" data-section="gallery" data-scene>
        <GalleryProjectTrack
          title="Unsere Fachgebiete"
          hoverLabel="Details ansehen"
          button={{
            text: "Alle Leistungen",
            href: "#services"
          }}
          items={[
            {
              title: "Wohngebäude",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-house-model-with-modern-architecture_23-2151004053.jpg",
              imageAlt: "3d house model with modern architecture",
              href: "#services"
            },
            {
              title: "Gewerbeobjekte",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-modern-office-buildings_1359-911.jpg",
              imageAlt: "Close-Up Of Modern Office Buildings",
              href: "#services"
            },
            {
              title: "Baugutachten",
              imageSrc: "https://img.b2bpic.net/free-photo/caucasian-woman-writing-clipboard_482257-120882.jpg",
              imageAlt: "desk with laptop and stationery",
              href: "#services"
            },
            {
              title: "Energieberatung",
              imageSrc: "https://img.b2bpic.net/free-photo/yellow-background-with-house-lizard_23-2148183434.jpg",
              imageAlt: "Yellow background with house and lizard",
              href: "#services"
            },
            {
              title: "Mietgutachten",
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-people-discussing-work_23-2149741180.jpg",
              imageAlt: "Full shot people discussing at work",
              href: "#services"
            },
            {
              title: "Schadensanalyse",
              imageSrc: "https://img.b2bpic.net/free-photo/work-tools-desk_7939-3305.jpg",
              imageAlt: "clipboard and construction tools on desk",
              href: "#services"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialDeepCoverflow" data-webild-section-id="TestimonialDeepCoverflow-1" data-section="testimonial">
        <TestimonialDeepCoverflow
          title="Was unsere Kunden sagen"
          description="Erfolgreiche Projekte und zufriedene Kunden in ganz NRW."
          items={[
            {
              name: "Julia Fischer",
              role: "Investor, Köln",
              quote: "Sehr fundierte und schnelle Bewertung der Immobilie.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-young-woman-smiling_23-2148454539.jpg",
              imageAlt: "Portrait of beautiful young woman smiling"
            },
            {
              name: "Simon Wagner",
              role: "Hausbesitzer",
              quote: "Das Gutachten hat uns vor einem teuren Fehler bewahrt.",
              imageSrc: "https://img.b2bpic.net/free-photo/business-man-sitting-desk_23-2148349965.jpg",
              imageAlt: "Business man sitting at desk"
            },
            {
              name: "Laura Becker",
              role: "Architektin",
              quote: "Sehr gute Arbeit und Abstimmung beim Gutachten.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-lawyer-portrait_23-2151202434.jpg",
              imageAlt: "Front view  lawyer portrait"
            },
            {
              name: "Lukas Weber",
              role: "Eigentümer",
              quote: "Top Service und sehr zügige Bearbeitung.",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-man-talking-phone_23-2148479553.jpg",
              imageAlt: "Side view man talking over phone"
            },
            {
              name: "Sophie Müller",
              role: "Gewerbekunde",
              quote: "Transparente Berichte und erstklassige Beratung.",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-woman-close-window_1098-433.jpg",
              imageAlt: "Smiling woman close to a window"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqGlyphRows" data-webild-section-id="FaqGlyphRows-1" data-section="faq">
        <FaqGlyphRows
          label="Häufige Fragen"
          title="Wichtige Antworten zu unseren Gutachten"
          description="Hier finden Sie Antworten zu Gutachten, Ablauf, Kosten und der Zertifizierung unserer Sachverständigen in NRW."
          button={{
            text: "Kontakt aufnehmen",
            href: "#contact"
          }}
          items={[
            {
              title: "Wie lange dauert ein Wertgutachten?",
              description: "In der Regel erhalten Sie Ihr schriftliches Gutachten innerhalb von 10 bis 14 Tagen nach der Besichtigung. Bei dringenden Anlässen bieten wir eine bevorzugte Bearbeitung an."
            },
            {
              title: "Was kostet ein professionelles Gutachten?",
              description: "Die Kosten richten sich nach Komplexität und Umfang des Objekts. Nach der Erstberatung erstellen wir für Sie ein transparentes Festpreisangebot."
            },
            {
              title: "Sind Ihre Experten staatlich geprüft?",
              description: "Selbstverständlich sind alle unsere Fachkräfte staatlich geprüft und zertifiziert. Wir arbeiten stets nach den aktuellen gesetzlichen Standards und Qualitätsrichtlinien."
            },
            {
              title: "Welche Unterlagen werden für die Prüfung benötigt?",
              description: "Relevant sind Grundbuchauszüge, Baupläne sowie Auskünfte aus dem Baulastenverzeichnis. Auf Wunsch unterstützen wir Sie aktiv beim Einholen aller Erfordernisse."
            },
            {
              title: "Wann ist ein gerichtliches Gutachten nötig?",
              description: "Ein rechtssicheres Dokument wird häufig bei Erbschaften, Scheidungen oder Verkäufen verlangt. Es dient als anerkannter Nachweis gegenüber Behörden und Gerichten."
            },
            {
              title: "In welchen Regionen in NRW sind Sie tätig?",
              description: "Unser Sachverständigenbüro ist im gesamten Bundesland Nordrhein-Westfalen für Sie vor Ort. Termine vereinbaren wir flexibel und nah an Ihrem Standort."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactColumnWindow" data-webild-section-id="ContactColumnWindow-1" data-section="contact">
        <ContactColumnWindow
          title="Jetzt Gutachten anfordern"
          submitText="Nachricht senden"
          successText="Vielen Dank, wir melden uns umgehend bei Ihnen."
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/hardhat-stationery-near-smartphone-cup_23-2147831967.jpg",
              imageAlt: "hard hat and house model on desk"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-clipboard-with-copy-space-shadow-leaves_23-2148379741.jpg",
              imageAlt: "Flat lay clipboard with copy space and shadow leaves"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/circle-from-safety-gear-drafting-supplies_23-2147831939.jpg",
              imageAlt: "Circle from safety gear and drafting supplies"
            }
          ]}
          sendingText="Wird gesendet..."
          errorText="Fehler beim Senden. Bitte erneut versuchen."
          labels={{
            name: "Ihr Name",
            company: "Unternehmen",
            email: "E-Mail-Adresse",
            message: "Ihre Nachricht"
          }}
        />
      </div>
    </>
  );
}
