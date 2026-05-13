import { Check } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const starterFeatures = [
  "Professionelle Website (mobilfreundlich & modern)",
  "Google Unternehmensprofil komplett einrichten & optimieren",
  "Domain & E-Mail Setup",
  "Digitale Speisekarte auf der Website",
  "Kontaktformular",
  "SEO-Grundoptimierung",
  "Einweisung & Übergabe",
]

const partnerFeatures = [
  "Monatliche Google Profil Pflege",
  "Neue Beiträge & aktuelle Fotos hochladen",
  "Bewertungen professionell beantworten",
  "Website-Updates nach Bedarf",
  "Monatlicher Kurzbericht",
]

export function ServicesSection() {
  return (
    <section id="leistungen" className="py-24 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-3 text-foreground">
          Mein Angebot
        </h2>
        <p className="text-muted-foreground text-center mb-12 text-lg">
          Klar. Fair. Ohne Kleingedrucktes.
        </p>
        
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Card 1 - Digital Starter Paket */}
          <Card className="border-2 border-primary/30 bg-accent/30 h-full flex flex-col">
            <CardContent className="p-6 lg:p-8 flex flex-col h-full">
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary mb-4">
                Einmalig
              </span>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Digital Starter Paket
              </h3>
              <p className="text-muted-foreground mb-6 text-pretty">
                Alles was dein Betrieb für einen professionellen Online-Auftritt braucht.
              </p>
              
              <ul className="space-y-3 flex-1">
                {starterFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-foreground/90">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-3xl font-bold text-primary">
                  ab 800 €
                </p>
                <p className="text-sm text-muted-foreground mt-1 mb-4">
                  einmalig, alles inklusive
                </p>
                <Button asChild className="w-full">
                  <a href="#kontakt">Jetzt anfragen</a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Card 2 - Digital Partner */}
          <Card className="border-border h-full flex flex-col">
            <CardContent className="p-6 lg:p-8 flex flex-col h-full">
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                Optional & monatlich
              </span>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Digital Partner
              </h3>
              <p className="text-muted-foreground mb-6 text-pretty">
                Ich bleibe dran – damit du dauerhaft gefunden wirst.
              </p>
              
              <ul className="space-y-3 flex-1">
                {partnerFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-foreground/90">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-3xl font-bold text-primary">
                  ab 150 € / Monat
                </p>
                <p className="text-sm text-muted-foreground mt-1 mb-4">
                  Mindestlaufzeit 6 Monate
                </p>
                <Button asChild variant="outline" className="w-full">
                  <a href="#kontakt">Mehr erfahren</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
