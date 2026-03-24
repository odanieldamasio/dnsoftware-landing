import { Grid3X3, Zap, Moon } from "lucide-react"

const features = [
  {
    icon: Grid3X3,
    label: "CORE",
    title: "ARQUITETURA ESCALÁVEL",
    description: "SISTEMAS CONSTRUÍDOS PARA CRESCER. SEM GAMBIARRAS. SEM COMPROMISSOS.",
  },
  {
    icon: Zap,
    label: "FAST",
    title: "ZERO DEPENDÊNCIAS DESNECESSÁRIAS",
    description: "CÓDIGO LIMPO E EFICIENTE. ENTREGAMOS EXATAMENTE O QUE SEU PRODUTO PRECISA.",
  },
  {
    icon: Moon,
    label: "24/7",
    title: "SUPORTE CONTÍNUO",
    description: "MONITORAMENTO E MANUTENÇÃO EVOLUTIVA. SEU SISTEMA SEMPRE OPERACIONAL.",
  },
]

export function FeaturesGrid() {
  return (
    <section className="border-b border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, i) => (
            <div
              key={i}
              className="group border border-border bg-card p-8 transition-all hover:border-primary"
            >
              <div className="mb-4 flex items-center justify-between">
                <feature.icon className="h-6 w-6 text-primary" />
                <span className="font-mono text-xs text-primary">[{feature.label}]</span>
              </div>
              <h3 className="mb-3 font-sans text-lg font-bold uppercase tracking-tight text-foreground">
                {feature.title}
              </h3>
              <p className="font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
