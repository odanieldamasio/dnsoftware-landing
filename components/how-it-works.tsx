const steps = [
  {
    number: "01",
    title: "BRIEFING INICIAL",
    description: "UM COMANDO. TUDO ALINHADO. ENTENDEMOS SEU NEGÓCIO E OBJETIVOS.",
  },
  {
    number: "02",
    title: "PLANEJAMENTO TÉCNICO",
    description: "ARQUITETURA. STACK. ESCOPO. CADA COMPONENTE NO SEU LUGAR.",
  },
  {
    number: "03",
    title: "DEPLOY EM PRODUÇÃO",
    description: "EXPORTAR. PUBLICAR. PRONTO. PIXEL-PERFECT EM CADA TELA.",
  },
]

export function HowItWorks() {
  return (
    <section className="border-b border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              <div className="mb-4 flex items-center gap-4">
                <span className="font-mono text-4xl font-bold text-primary">{step.number}</span>
                {i < steps.length - 1 && (
                  <div className="hidden h-px flex-1 bg-border lg:block" />
                )}
              </div>
              <h3 className="mb-3 font-sans text-xl font-bold uppercase tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
