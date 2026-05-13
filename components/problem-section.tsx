import { Clock, Euro, HelpCircle } from "lucide-react"

const problems = [
  {
    icon: Clock,
    text: "Keine Zeit für Website & Social Media",
  },
  {
    icon: Euro,
    text: "Agenturen sind zu teuer",
  },
  {
    icon: HelpCircle,
    text: "Selbst machen? Fehlt das Know-How",
  },
]

export function ProblemSection() {
  return (
    <section id="problem" className="py-24 bg-[oklch(0.15_0.03_250)] text-[oklch(0.95_0.01_240)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-balance">
          Das kennen viele Gastronomen:
        </h2>
        
        <div className="grid sm:grid-cols-3 gap-6 lg:gap-8">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-[oklch(0.22_0.04_250)] rounded-xl p-6 lg:p-8 text-center"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[oklch(0.55_0.18_255)] mb-4">
                <problem.icon className="w-7 h-7 text-[oklch(0.95_0.01_240)]" />
              </div>
              <p className="text-lg font-medium text-pretty">
                {problem.text}
              </p>
            </div>
          ))}
        </div>
        
        <p className="text-xl font-medium text-center mt-12 text-[oklch(0.7_0.15_255)]">
          Genau hier komme ich ins Spiel.
        </p>
      </div>
    </section>
  )
}
