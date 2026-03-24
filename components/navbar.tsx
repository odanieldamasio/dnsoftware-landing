"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center border border-primary bg-primary">
              <span className="font-mono text-sm font-bold text-primary-foreground">DN</span>
            </div>
            <span className="hidden font-mono text-xs uppercase tracking-widest text-foreground sm:block">
              SOFTWARE DEV
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link href="#servicos" className="font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary">
              [SERVIÇOS]
            </Link>
            <Link href="#processo" className="font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary">
              [PROCESSO]
            </Link>
            <Link href="#sobre" className="font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary">
              [SOBRE]
            </Link>
            <Link href="#contato" className="font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary">
              [CONTATO]
            </Link>
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <Link
              href="#contato"
              className="border border-primary bg-primary px-4 py-2 font-mono text-xs uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90"
            >
              INICIAR PROJETO
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center border border-border md:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="flex flex-col gap-4 px-4 py-6">
            <Link href="#servicos" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              [SERVIÇOS]
            </Link>
            <Link href="#processo" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              [PROCESSO]
            </Link>
            <Link href="#sobre" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              [SOBRE]
            </Link>
            <Link href="#contato" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              [CONTATO]
            </Link>
            <Link
              href="#contato"
              className="mt-2 border border-primary bg-primary px-4 py-2 text-center font-mono text-xs uppercase tracking-wider text-primary-foreground"
            >
              INICIAR PROJETO
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
