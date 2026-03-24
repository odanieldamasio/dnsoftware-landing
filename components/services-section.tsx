import { Settings, Palette, Code2, RefreshCw } from "lucide-react"

const services = [
  {
    icon: Settings,
    title: "CONSULTORIA TÉCNICA",
    description: "APOIO ESTRATÉGICO PARA ARQUITETURA, DECISÕES DE STACK E DESENHO DE SISTEMAS MAIS CONFIÁVEIS.",
    tag: "STRATEGY",
  },
  {
    icon: Palette,
    title: "DESIGN UI/UX",
    description: "INTERFACES CLARAS E FUNCIONAIS, ORIENTADAS POR USABILIDADE, FLUXO DE NEGÓCIO E PERCEPÇÃO DE QUALIDADE.",
    tag: "DESIGN",
  },
  {
    icon: Code2,
    title: "DESENVOLVIMENTO DE SOFTWARE",
    description: "CONSTRUÇÃO DE PRODUTOS WEB, APIS E PLATAFORMAS COM FOCO EM PERFORMANCE, MANUTENÇÃO E ESCALA.",
    tag: "DEV",
  },
  {
    icon: RefreshCw,
    title: "MANUTENÇÃO EVOLUTIVA",
    description: "REFINO CONTÍNUO DE PRODUTO, PERFORMANCE, BUGS E PROCESSOS PARA SUSTENTAR O CRESCIMENTO COM MENOS ATRITO.",
    tag: "OPS",
  },
]

export function ServicesSection() {
  return (
    <section id="servicos" className="border-b border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="font-mono text-xs text-primary">[01] // SERVIÇOS</span>
          <h2 className="mt-4 font-sans text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
            SOLUÇÕES COMPLETAS PARA TRANSFORMAR{" "}
            <span className="text-primary">IDEIA EM PRODUTO</span>.
          </h2>
          <p className="mt-4 max-w-2xl font-mono text-sm uppercase tracking-wide text-muted-foreground">
            ATUAMOS DO PLANEJAMENTO À EVOLUÇÃO DO SOFTWARE, COM UMA ABORDAGEM TÉCNICA SÓLIDA E FOCO EM ENTREGA REAL.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, i) => (
            <div
              key={i}
              className="group border border-border bg-card p-8 transition-all hover:border-primary"
            >
              <div className="mb-6 flex items-center justify-between">
                <service.icon className="h-8 w-8 text-primary" />
                <span className="border border-primary/30 bg-primary/10 px-2 py-1 font-mono text-xs text-primary">
                  [{service.tag}]
                </span>
              </div>
              <h3 className="mb-4 font-sans text-xl font-bold uppercase tracking-tight text-foreground">
                {service.title}
              </h3>
              <p className="font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
