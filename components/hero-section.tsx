"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen border-b border-border pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[calc(100vh-4rem)] gap-8 py-12 lg:grid-cols-2 lg:py-0">
          {/* Left Content */}
          <div className="flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2 border border-primary/30 bg-primary/10 px-3 py-1">
              <span className="font-mono text-xs text-primary">[NOVO]</span>
              <span className="font-mono text-xs text-muted-foreground">// CONSULTORIA TÉCNICA DISPONÍVEL</span>
            </div>
            
            <h1 className="mb-6 font-sans text-4xl font-bold uppercase leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              SISTEMAS PREPARADOS PARA O{" "}
              <span className="text-primary">CRESCIMENTO</span> DO SEU NEGÓCIO.
            </h1>
            
            <p className="mb-8 max-w-xl font-mono text-sm uppercase leading-relaxed tracking-wide text-muted-foreground">
              AJUDAMOS EMPRESAS A PLANEJAR, CONSTRUIR E EVOLUIR PRODUTOS DIGITAIS COM ARQUITETURA SÓLIDA, ENTREGAS CONSISTENTES E DECISÕES TÉCNICAS BEM FUNDAMENTADAS.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="#contato"
                className="group inline-flex items-center justify-center gap-2 border border-primary bg-primary px-6 py-3 font-mono text-sm uppercase tracking-wider text-primary-foreground transition-all hover:gap-4"
              >
                INICIAR PROJETO
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#servicos"
                className="inline-flex items-center justify-center gap-2 border border-border bg-transparent px-6 py-3 font-mono text-sm uppercase tracking-wider text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                VER SERVIÇOS {">"}
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-8 border-t border-border pt-8">
              <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                MVP // VALIDAÇÃO RÁPIDA // END-TO-END
              </div>
            </div>
          </div>

          {/* Right Content - Terminal Style */}
          <div className="hidden items-center justify-center lg:flex">
            <div className="w-full max-w-lg border border-border bg-card">
              {/* Terminal Header */}
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <div className="h-3 w-3 rounded-full bg-green-500/80" />
                </div>
                <span className="font-mono text-xs text-muted-foreground">dn-software.tsx</span>
              </div>
              
              {/* Terminal Content */}
              <div className="p-6 font-mono text-sm">
                <div className="mb-4 text-muted-foreground">
                  <span className="text-primary">{"// "}</span>Estrutura de trabalho
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-primary">01</span>
                    <div>
                      <p className="text-foreground">Arquitetura técnica</p>
                      <p className="text-xs text-muted-foreground">com visão de escala</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <span className="text-primary">02</span>
                    <div>
                      <p className="text-foreground">Desenvolvimento web</p>
                      <p className="text-xs text-muted-foreground">com foco em performance</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <span className="text-primary">03</span>
                    <div>
                      <p className="text-foreground">Consultoria técnica</p>
                      <p className="text-xs text-muted-foreground">produto, processos e qualidade</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">RETORNO INICIAL</span>
                    <span className="text-primary">24H</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-20">
        <div className="h-full w-full" style={{
          backgroundImage: `
            linear-gradient(to right, var(--border) 1px, transparent 1px),
            linear-gradient(to bottom, var(--border) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }} />
      </div>
    </section>
  )
}
