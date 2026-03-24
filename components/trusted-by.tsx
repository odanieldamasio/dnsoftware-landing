import Image from "next/image"

export function TrustedBy() {
  return (
    <section className="border-b border-border bg-card py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            EMPRESAS QUE CONFIAM NO NOSSO TRABALHO
          </span>
          <div className="flex items-center justify-center">
            <Image
              src="/client-logo-ademicon.png"
              alt="Logo da Ademicon"
              width={180}
              height={48}
              className="h-auto w-[160px] opacity-80 transition-opacity hover:opacity-100 sm:w-[180px]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
