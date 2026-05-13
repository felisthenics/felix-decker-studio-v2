import { MessageSquare, Wrench, Search } from "lucide-react"

const steps = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Kostenloses Gespräch",
    description: "Wir reden über dein Business, deine Ziele und was du brauchst. Kein Druck, kein Verkaufsgespräch.",
  },
  {
    icon: Wrench,
    number: "02",
    title: "Ich kümmere mich",
    description: "Du machst was du kannst: Gäste bewirten. Ich übernehme den digitalen Part – schnell und unkompliziert.",
  },
  {
    icon: Search,
    number: "03",
    title: "Du wirst gefunden",
    description: "Dein Business ist online, sieht gut aus und bringt dir neue Gäste.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="wie-es-laeuft" className="py-24 bg-secondary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-foreground">
          So läuft es ab
        </h2>
        <p className="text-muted-foreground text-center mb-16 max-w-2xl mx-auto text-pretty">
          Einfach, transparent und ohne Überraschungen.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary mb-6">
                <step.icon className="w-8 h-8 text-primary-foreground" />
                <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-background border-2 border-primary flex items-center justify-center text-sm font-bold text-primary">
                  {step.number}
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-pretty">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
