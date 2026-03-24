"use client"

import { useState } from "react"
import { Send, Mail, Clock } from "lucide-react"
import { toast } from "@/hooks/use-toast"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })
  const [isSending, setIsSending] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSending(true)

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const body = await res.json().catch(() => null)
        throw new Error(body?.error || "Falha ao enviar mensagem")
      }

      setFormData({ name: "", email: "", company: "", message: "" })
      toast({
        title: "✅ Mensagem enviada com sucesso!",
        description: "Obrigado pelo contato! Responderemos em até 24 horas.",
      })
    } catch (error) {
      toast({
        title: "❌ Erro ao enviar mensagem",
        description: (error as Error).message || "Ocorreu um problema. Tente novamente mais tarde.",
      })
      console.error("handleSubmit error", error)
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section id="contato" className="border-b border-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <span className="font-mono text-xs text-primary">[08] // CONTATO</span>
            <h2 className="mt-4 font-sans text-3xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
              VAMOS <span className="text-primary">CONVERSAR</span>?
            </h2>
            <p className="mt-4 font-mono text-sm uppercase leading-relaxed tracking-wide text-muted-foreground">
              CONTE O CONTEXTO DO SEU PROJETO E OS PRINCIPAIS DESAFIOS. A RESPOSTA INICIAL ACONTECE RAPIDAMENTE.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4 border border-border bg-card p-4">
                <Mail className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">EMAIL</p>
                  <a href="mailto:damasio.dan7@gmail.com" className="font-mono text-sm text-foreground hover:text-primary">
                    damasio.dan7@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-4 border border-border bg-card p-4">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">TEMPO DE RESPOSTA</p>
                  <p className="font-mono text-sm text-foreground">EM ATÉ 24 HORAS</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-border bg-card p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  NOME *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border border-border bg-background px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  placeholder="SEU NOME"
                />
              </div>

              <div>
                <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  EMAIL *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border border-border bg-background px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  placeholder="SEU@EMAIL.COM"
                />
              </div>

              <div>
                <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  EMPRESA (OPCIONAL)
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full border border-border bg-background px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  placeholder="NOME DA EMPRESA"
                />
              </div>

              <div>
                <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  MENSAGEM *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full resize-none border border-border bg-background px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  placeholder="CONTE SOBRE SEU PROJETO..."
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="flex w-full items-center justify-center gap-2 border border-primary bg-primary px-6 py-3 font-mono text-sm uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSending ? "ENVIANDO..." : "ENVIAR MENSAGEM"}
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
