import type { ReactNode } from 'react'

export function PitchSection({
  id,
  title,
  kicker,
  accentColor,
  children,
}: {
  id?: string
  title: string
  kicker?: string
  accentColor?: string
  children: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-8 py-16 first:pt-8">
      {kicker ? (
        <p
          className="font-mono text-[11px] font-medium uppercase tracking-[0.2em]"
          style={{ color: accentColor ?? '#a78bfa' }}
        >
          {kicker}
        </p>
      ) : null}
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-50">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  )
}
