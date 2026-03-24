import Link from "next/link"
import { Check, X } from "lucide-react"

const plans = [
  {
    name: "CONSULTORIA",
    subtitle: "PONTUAL",
    price: "R$ 500",
    period: "/HORA",
    features: [
      { text: "SESSÕES DE 1-2 HORAS", included: true },
      { text: "ANÁLISE DE ARQUITETURA", included: true },
      { text: "REVISÃO DE CÓDIGO", included: true },
      { text: "RECOMENDAÇÕES TÉCNICAS", included: true },
      { text: "SUPORTE CONTÍNUO", included: false },
      { text: "DESENVOLVIMENTO", included: false },
    ],
    cta: "AGENDAR SESSÃO",
    href: "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0G-scp7yFkKanvv2FulwOMUMZTJxxkVz6ygdt1f3zmwohyH5dY6gYik_3o9esZiib2C8_xXein",
    featured: false,
  },
  {
    name: "PROJETO",
    subtitle: "COMPLETO",
    price: "SOB MEDIDA",
    period: "",
    features: [
      { text: "ESCOPO DEFINIDO", included: true },
      { text: "ARQUITETURA COMPLETA", included: true },
      { text: "DESENVOLVIMENTO END-TO-END", included: true },
      { text: "TESTES E QA", included: true },
      { text: "DEPLOY EM PRODUÇÃO", included: true },
      { text: "30 DIAS DE SUPORTE", included: true },
    ],
    cta: "SOLICITAR PROPOSTA",
    href: "#contato",
    featured: true,
  },
  {
    name: "PARCERIA",
    subtitle: "MENSAL",
    price: "SOB MEDIDA",
    period: "/MÊS",
    features: [
      { text: "HORAS DEDICADAS", included: true },
      { text: "SUPORTE PRIORITÁRIO", included: true },
      { text: "MANUTENÇÃO EVOLUTIVA", included: true },
      { text: "MONITORAMENTO 24/7", included: true },
      { text: "REUNIÕES SEMANAIS", included: true },
      { text: "ACESSO DIRETO AO TIME", included: true },
    ],
    cta: "FALAR COM VENDAS",
    href: "#contato",
    featured: false,
  },
]

export function PricingSection() {
  return (
    <section className="border-b border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="font-mono text-xs text-primary">[06] // PLANOS</span>
          <h2 className="mt-4 font-sans text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
            MODELOS DE <span className="text-primary">TRABALHO</span>
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative border bg-card p-8 transition-all ${
                plan.featured ? "border-primary" : "border-border hover:border-primary"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-4 bg-primary px-3 py-1 font-mono text-xs uppercase text-primary-foreground">
                  MAIS POPULAR
                </div>
              )}
              
              <div className="mb-6">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {plan.subtitle}
                </p>
                <h3 className="mt-1 font-sans text-2xl font-bold uppercase text-foreground">
                  {plan.name}
                </h3>
              </div>

              <div className="mb-6">
                <span className="font-sans text-4xl font-bold text-foreground">{plan.price}</span>
                <span className="font-mono text-sm text-muted-foreground">{plan.period}</span>
              </div>

              <ul className="mb-8 space-y-3">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3">
                    {feature.included ? (
                      <span className="text-primary">[✓]</span>
                    ) : (
                      <span className="text-muted-foreground">[—]</span>
                    )}
                    <span className={`font-mono text-xs uppercase ${feature.included ? "text-foreground" : "text-muted-foreground"}`}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                target="_blank"
                className={`block w-full border py-3 text-center font-mono text-xs uppercase tracking-wider transition-colors ${
                  plan.featured
                    ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border-border text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
