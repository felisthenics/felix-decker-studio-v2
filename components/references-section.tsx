import { ExternalLink, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const references = [
  {
    name: "Manufactur Café Rösterei am Taunus",
    location: "Taunusstein-Wehen",
    description: "Komplette Website-Erstellung mit Kontaktformular, Google-Profil Optimierung und Vercel Deployment.",
    tags: ["Website", "Google Profil"],
    url: "#",
  },
]

export function ReferencesSection() {
  return (
    <section id="referenzen" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-foreground">
          Bereits umgesetzte Projekte
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto text-pretty">
          Echte Projekte für echte Gastronomen.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {references.map((ref, index) => (
            <Card key={index} className="border-border overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-40 bg-accent flex items-center justify-center">
                <span className="text-4xl font-bold text-primary/20">
                  {ref.name.charAt(0)}
                </span>
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-2 text-balance">
                  {ref.name}
                </h3>
                <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>{ref.location}</span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 text-pretty">
                  {ref.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {ref.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Button asChild variant="outline" size="sm" className="w-full">
                  <a href={ref.url} target="_blank" rel="noopener noreferrer">
                    <span>Zur Website</span>
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
