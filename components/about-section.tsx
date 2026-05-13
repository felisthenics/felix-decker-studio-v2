import { User } from "lucide-react"

export function AboutSection() {
  return (
    <section id="ueber-mich" className="py-24 bg-secondary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-foreground">
              Hi, ich bin Felix.
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p className="text-pretty">
                Hi, ich bin Felix – und ich weiß wie schwer es ist, ein Lokal am Laufen zu halten. Ihr habt keine Zeit für Websites, Google-Profile oder Online-Marketing. Das ist nicht euer Job – es ist meiner.
              </p>
              <p className="text-pretty">
                Ich arbeite mit modernen Tools um professionelle Ergebnisse zu liefern, die sich für kleine Betriebe wirklich lohnen.
              </p>
              <p className="text-pretty font-medium text-foreground">
                Kein aufgeblasenes Agenturpaket, keine versteckten Kosten. Nur klare Leistung, faire Preise und ein Ansprechpartner der wirklich erreichbar ist.
              </p>
            </div>
          </div>
          
          {/* Photo Placeholder */}
          <div className="flex justify-center md:justify-end">
            <div className="w-64 h-80 lg:w-80 lg:h-96 rounded-2xl bg-accent flex items-center justify-center border border-border">
              <div className="text-center">
                <User className="w-16 h-16 text-primary/30 mx-auto mb-3" />
                <span className="text-sm text-muted-foreground">Foto kommt noch</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
