import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden bg-muted">
      {/* Abstract Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-muted" />
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id="grid"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-border"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <circle
            cx="1000"
            cy="200"
            r="300"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="text-primary/10"
          />
          <circle
            cx="100"
            cy="600"
            r="200"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="text-primary/5"
          />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance">
          Dein Restaurant. Online. Professionell.
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
          Ich helfe Gastronomen zu einer starken digitalen Präsenz – persönlich, schnell und zu fairen Preisen.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="text-base px-8">
            <a href="#kontakt">Jetzt Kontakt aufnehmen</a>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-base px-8">
            <a href="#leistungen">Leistungen entdecken</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
