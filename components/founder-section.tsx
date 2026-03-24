const skills = [
  "ARQUITETURA BACKEND",
  "DESIGN DE APIS",
  "INFRAESTRUTURA CLOUD",
  "SISTEMAS ESCALÁVEIS",
  "CONSULTORIA TÉCNICA",
]

export function FounderSection() {
  return (
    <section id="sobre" className="border-b border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <span className="font-mono text-xs text-primary">[03] // FUNDADOR</span>
            <h2 className="mt-4 font-sans text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
              DANIEL <span className="text-primary">DAMASIO</span>
            </h2>
            <p className="mt-2 font-mono text-sm uppercase tracking-wide text-muted-foreground">
              ARQUITETURA E SISTEMAS ESCALÁVEIS
            </p>
            
            <p className="mt-6 font-mono text-sm uppercase leading-relaxed tracking-wide text-muted-foreground">
              ENGENHEIRO DE SOFTWARE ESPECIALIZADO EM BACKEND E ARQUITETURA, FOCADO EM CONSTRUIR PLATAFORMAS DIGITAIS ESCALÁVEIS, CONFIÁVEIS E PRONTAS PARA CRESCER.
            </p>

            <div className="mt-8">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-foreground">
                ÁREAS DE ESPECIALIZAÇÃO
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <span
                    key={i}
                    className="border border-border bg-card px-3 py-1 font-mono text-xs uppercase tracking-wide text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative h-80 w-80 border border-border bg-card">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <span className="font-mono text-6xl font-bold text-primary">9+</span>
                  <p className="mt-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    ANOS DE EXPERIÊNCIA
                  </p>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 border-t border-border pt-4">
                <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
                  <span>STATUS</span>
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 animate-pulse bg-green-500" />
                    DISPONÍVEL
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
