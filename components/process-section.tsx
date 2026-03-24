const steps = [
  { number: "01", title: "ENTENDIMENTO", description: "ANÁLISE PROFUNDA DOS OBJETIVOS DE NEGÓCIO, CONTEXTO DO PRODUTO E DESAFIOS TÉCNICOS." },
  { number: "02", title: "PLANEJAMENTO", description: "DEFINIÇÃO DE ARQUITETURA, STACK, ESCOPO TÉCNICO E RITMO DE EXECUÇÃO." },
  { number: "03", title: "CONCEITO", description: "ORGANIZAÇÃO DA EXPERIÊNCIA DO PRODUTO E DA ESTRUTURA FUNCIONAL DA SOLUÇÃO." },
  { number: "04", title: "GESTÃO", description: "CONDUÇÃO DO PROJETO COM COMUNICAÇÃO CLARA, VISIBILIDADE E ALINHAMENTO CONTÍNUO." },
  { number: "05", title: "DESENVOLVIMENTO", description: "IMPLEMENTAÇÃO COM FOCO EM QUALIDADE, MANUTENÇÃO E PREVISIBILIDADE TÉCNICA." },
  { number: "06", title: "MONITORAMENTO", description: "TESTES, REVISÃO DE PERFORMANCE E MELHORIAS ITERATIVAS AO LONGO DO CICLO." },
  { number: "07", title: "ENTREGA", description: "PUBLICAÇÃO ESTRUTURADA, DOCUMENTAÇÃO ESSENCIAL E SUPORTE À ENTRADA EM PRODUÇÃO." },
]

export function ProcessSection() {
  return (
    <section id="processo" className="border-b border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="font-mono text-xs text-primary">[02] // PROCESSO</span>
          <h2 className="mt-4 font-sans text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
            ROADMAP DE <span className="text-primary">DESENVOLVIMENTO</span>
          </h2>
          <p className="mt-4 max-w-2xl font-mono text-sm uppercase tracking-wide text-muted-foreground">
            UM PROCESSO CLARO PARA REDUZIR RISCO, ACELERAR DECISÕES E GARANTIR ENTREGAS BEM CONDUZIDAS.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.slice(0, 4).map((step, i) => (
            <div key={i} className="border border-border bg-card p-6 transition-all hover:border-primary">
              <span className="font-mono text-3xl font-bold text-primary">{step.number}</span>
              <h3 className="mt-4 font-sans text-lg font-bold uppercase tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.slice(4).map((step, i) => (
            <div key={i} className="border border-border bg-card p-6 transition-all hover:border-primary">
              <span className="font-mono text-3xl font-bold text-primary">{step.number}</span>
              <h3 className="mt-4 font-sans text-lg font-bold uppercase tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
