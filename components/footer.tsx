import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* CTA Section */}
        <div className="mb-16 flex flex-col items-center justify-between gap-6 border border-border bg-background p-8 sm:flex-row">
          <div>
            <h3 className="font-sans text-2xl font-bold uppercase text-foreground">
              PRONTO PARA <span className="text-primary">COMEÇAR</span>?
            </h3>
            <p className="mt-2 font-mono text-xs uppercase tracking-wide text-muted-foreground">
              VAMOS TRANSFORMAR SUA IDEIA EM REALIDADE.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="#contato"
              className="inline-flex items-center justify-center gap-2 border border-primary bg-primary px-6 py-3 font-mono text-xs uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90"
            >
              INICIAR PROJETO
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0G-scp7yFkKanvv2FulwOMUMZTJxxkVz6ygdt1f3zmwohyH5dY6gYik_3o9esZiib2C8_xXein"
              className="inline-flex items-center justify-center gap-2 border border-border px-6 py-3 font-mono text-xs uppercase tracking-wider text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              AGENDAR DEMO
            </Link>
          </div>
        </div>

        {/* Footer Links */}
        <div className="grid gap-8 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center border border-primary bg-primary">
                <span className="font-mono text-sm font-bold text-primary-foreground">DN</span>
              </div>
              <span className="font-mono text-xs uppercase tracking-widest text-foreground">
                SOFTWARE DEV
              </span>
            </div>
            <p className="mt-4 font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">
              CONSULTORIA E DESENVOLVIMENTO DE SOFTWARE COM FOCO EM ARQUITETURA ESCALÁVEL.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-mono text-xs uppercase tracking-wider text-foreground">SERVIÇOS</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#servicos" className="font-mono text-xs uppercase tracking-wide text-muted-foreground hover:text-primary">
                  CONSULTORIA TÉCNICA
                </Link>
              </li>
              <li>
                <Link href="#servicos" className="font-mono text-xs uppercase tracking-wide text-muted-foreground hover:text-primary">
                  DESIGN UI/UX
                </Link>
              </li>
              <li>
                <Link href="#servicos" className="font-mono text-xs uppercase tracking-wide text-muted-foreground hover:text-primary">
                  DESENVOLVIMENTO
                </Link>
              </li>
              <li>
                <Link href="#servicos" className="font-mono text-xs uppercase tracking-wide text-muted-foreground hover:text-primary">
                  MANUTENÇÃO
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-mono text-xs uppercase tracking-wider text-foreground">EMPRESA</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#sobre" className="font-mono text-xs uppercase tracking-wide text-muted-foreground hover:text-primary">
                  SOBRE
                </Link>
              </li>
              <li>
                <Link href="#processo" className="font-mono text-xs uppercase tracking-wide text-muted-foreground hover:text-primary">
                  PROCESSO
                </Link>
              </li>
              <li>
                <Link href="#contato" className="font-mono text-xs uppercase tracking-wide text-muted-foreground hover:text-primary">
                  CONTATO
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-mono text-xs uppercase tracking-wider text-foreground">CONTATO</h4>
            <ul className="space-y-2">
              <li className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
                damasio.dan7@gmail.com
              </li>
              <li className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
                RESPOSTA EM 24H
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
            © {new Date().getFullYear()} DN SOFTWARE DEVELOPMENT. TODOS OS DIREITOS RESERVADOS.
          </p>
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
              FEITO COM PRECISÃO
            </span>
            <span className="font-mono text-xs text-primary">[BRASIL]</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
