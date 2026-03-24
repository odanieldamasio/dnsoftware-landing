import { Eye, Layers, Zap, Handshake, TrendingUp, Users } from "lucide-react"

const principles = [
  { icon: Eye, number: "01", title: "TRANSPARÊNCIA", description: "COMUNICAÇÃO CLARA E VISÃO OBJETIVA DO ANDAMENTO DO PROJETO.", tag: "LIVE" },
  { icon: Layers, number: "02", title: "ARQUITETURA ESCALÁVEL", description: "SISTEMAS PREPARADOS PARA CRESCER SEM AUMENTAR COMPLEXIDADE DESNECESSÁRIA." },
  { icon: Zap, number: "03", title: "DESENVOLVIMENTO ÁGIL", description: "ITERAÇÕES CURTAS PARA APRENDER RÁPIDO E CORRIGIR RUMO CEDO.", tag: "OPEN" },
  { icon: Handshake, number: "04", title: "PARCERIA DE LONGO PRAZO", description: "ENVOLVIMENTO TÉCNICO ALÉM DO LANÇAMENTO INICIAL DO PRODUTO." },
  { icon: TrendingUp, number: "05", title: "MELHORIA CONTÍNUA", description: "REFINO CONSTANTE DE PERFORMANCE, PROCESSO E EXPERIÊNCIA DO USUÁRIO.", tag: "AI" },
  { icon: Users, number: "06", title: "FOCO NO CLIENTE", description: "MÉTRICAS DE USO. ADOÇÃO DE COMPONENTES. VELOCIDADE DA EQUIPE. TUDO EM UM LUGAR." },
]

export function PrinciplesSection() {
  return (
    <section className="border-b border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="font-mono text-xs text-primary">[04] // PRINCÍPIOS</span>
          <h2 className="mt-4 font-sans text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
            PRINCÍPIOS QUE SUSTENTAM <span className="text-primary">CADA ENTREGA</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-mono text-sm uppercase tracking-wide text-muted-foreground">
            O OBJETIVO NÃO É SÓ DESENVOLVER SOFTWARE, MAS CRIAR UMA OPERAÇÃO TÉCNICA MAIS SEGURA E EVOLUTIVA.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((principle, i) => (
            <div key={i} className="border border-border bg-card p-6 transition-all hover:border-primary">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground">[{principle.number}]</span>
                {principle.tag && (
                  <span className="border border-primary/30 bg-primary/10 px-2 py-1 font-mono text-xs text-primary">
                    [{principle.tag}]
                  </span>
                )}
              </div>
              <principle.icon className="mb-4 h-6 w-6 text-primary" />
              <h3 className="mb-3 font-sans text-lg font-bold uppercase tracking-tight text-foreground">
                {principle.title}
              </h3>
              <p className="font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
