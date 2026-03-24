const testimonials = [
  {
    quote: "DN SOFTWARE É A PRIMEIRA CONSULTORIA QUE REALMENTE RESPEITA NOSSO WORKFLOW. ENTREGAMOS 3 PRODUTOS EM 6 SEMANAS.",
    author: "SARAH L.",
    role: "FOUNDER, FORGE LAB",
  },
  {
    quote: "FINALMENTE UM TIME QUE NÃO LUTA CONTRA A GENTE. A ARQUITETURA É IMPECÁVEL. ZERO CONFIGURAÇÃO ADICIONAL.",
    author: "ALEX KIM",
    role: "CTO, AXIOM INC",
  },
  {
    quote: "SUBSTITUÍMOS 4 FORNECEDORES PELA DN. O ONBOARDING DA EQUIPE CAIU DE 2 SEMANAS PARA 2 DIAS.",
    author: "MORGAN HAYES",
    role: "VP DESIGN, NEXUS CO.",
  },
]

export function TestimonialsSection() {
  return (
    <section className="border-b border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="font-mono text-xs text-primary">[05] // DEPOIMENTOS</span>
          <h2 className="mt-4 font-sans text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
            O QUE NOSSOS <span className="text-primary">CLIENTES</span> DIZEM
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <div key={i} className="border border-border bg-card p-8 transition-all hover:border-primary">
              <p className="mb-6 font-mono text-sm uppercase leading-relaxed tracking-wide text-foreground">
                "{testimonial.quote}"
              </p>
              <div className="border-t border-border pt-4">
                <p className="font-mono text-sm font-bold text-primary">{testimonial.author}</p>
                <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
