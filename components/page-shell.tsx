import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export function PageShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string
  title: React.ReactNode
  intro?: string
  children: React.ReactNode
}) {
  return (
    <>
      <SiteHeader solid />
      <main id="main" className="bg-paper pb-24 pt-32 sm:pt-40 print:p-0">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 print:hidden">
          <p className="eyebrow text-brass">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-light leading-[1.05] tracking-[-0.015em] text-balance sm:text-6xl">
            {title}
          </h1>
          {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted text-pretty">{intro}</p>}
        </div>
        <div className="mx-auto mt-12 max-w-7xl px-5 sm:mt-16 sm:px-8 lg:px-10 print:m-0 print:max-w-none print:p-0">
          {children}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
