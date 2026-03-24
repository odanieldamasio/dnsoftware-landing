"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"
import Link from "next/link"

const faqs = [
  {
    question: "COMO FUNCIONA A CONSULTORIA TÉCNICA?",
    answer: "AS SESSÕES DE CONSULTORIA SÃO REALIZADAS POR VIDEOCHAMADA, COM FOCO EM RESOLVER DESAFIOS ESPECÍFICOS DE ARQUITETURA, STACK OU PROCESSOS. VOCÊ PODE AGENDAR SESSÕES DE 1-2 HORAS E RECEBER RECOMENDAÇÕES PRÁTICAS E DOCUMENTADAS.",
  },
  {
    question: "VOCÊS DESENVOLVEM MVPs?",
    answer: "SIM. TEMOS EXPERIÊNCIA EM VALIDAÇÃO RÁPIDA DE IDEIAS COM MVPS FUNCIONAIS. NOSSO FOCO É ENTREGAR VALOR RAPIDAMENTE, MANTENDO UMA BASE TÉCNICA SÓLIDA PARA EVOLUÇÃO FUTURA.",
  },
  {
    question: "QUAL O PRAZO MÉDIO DE UM PROJETO?",
    answer: "DEPENDE DO ESCOPO. MVPS SIMPLES PODEM SER ENTREGUES EM 4-6 SEMANAS. PROJETOS MAIS COMPLEXOS VARIAM DE 2-4 MESES. SEMPRE DEFINIMOS MARCOS CLAROS E ENTREGAS INCREMENTAIS.",
  },
  {
    question: "COMO É O PROCESSO DE COMUNICAÇÃO?",
    answer: "MANTEMOS COMUNICAÇÃO TRANSPARENTE COM UPDATES REGULARES. USAMOS FERRAMENTAS COMO SLACK, NOTION E CALLS SEMANAIS PARA GARANTIR ALINHAMENTO CONTÍNUO E VISIBILIDADE DO PROGRESSO.",
  },
  {
    question: "OFERECEM SUPORTE PÓS-LANÇAMENTO?",
    answer: "SIM. TODOS OS PROJETOS INCLUEM UM PERÍODO DE SUPORTE PÓS-LANÇAMENTO. TAMBÉM OFERECEMOS PLANOS DE MANUTENÇÃO EVOLUTIVA PARA ACOMPANHAMENTO CONTÍNUO DO PRODUTO.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="border-b border-border py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="font-mono text-xs text-primary">[07] // FAQ</span>
          <h2 className="mt-4 font-sans text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
            PERGUNTAS <span className="text-primary">FREQUENTES</span>
          </h2>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-border bg-card">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between p-6 text-left"
              >
                <span className="font-mono text-sm uppercase tracking-wide text-foreground">
                  {faq.question}
                </span>
                <span className="ml-4 shrink-0 text-primary">
                  {openIndex === i ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                </span>
              </button>
              {openIndex === i && (
                <div className="border-t border-border px-6 pb-6 pt-4">
                  <p className="font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <span className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
            AINDA TEM DÚVIDAS?
          </span>
          <Link
            href="#contato"
            className="ml-2 font-mono text-xs uppercase tracking-wide text-primary hover:underline"
          >
            FALE COM A GENTE {">"}
          </Link>
        </div>
      </div>
    </section>
  )
}
