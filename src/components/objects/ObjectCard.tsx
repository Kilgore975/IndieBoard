import type { ReactNode } from 'react'

export function ObjectCard({
  title,
  subtitle,
  description,
  imageUrl,
  accentColor,
  footer,
}: {
  title: string
  subtitle?: string
  description?: string
  imageUrl?: string
  accentColor?: string
  footer?: ReactNode
}) {
  return (
    <article
      className="overflow-hidden rounded-2xl border border-white/[0.06] bg-gf-elevated/80"
      style={{
        boxShadow: accentColor ? `0 0 0 1px ${accentColor}22` : undefined,
      }}
    >
      {imageUrl ? (
        <div
          className="aspect-[16/10] w-full overflow-hidden bg-gf-bg"
          style={{ borderBottom: accentColor ? `2px solid ${accentColor}` : undefined }}
        >
          <img src={imageUrl} alt="" className="h-full w-full object-cover" />
        </div>
      ) : null}
      <div className="p-5">
        {subtitle ? (
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">{subtitle}</p>
        ) : null}
        <h3 className="mt-1 text-lg font-semibold text-zinc-100">{title}</h3>
        {description ? (
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{description}</p>
        ) : null}
        {footer}
      </div>
    </article>
  )
}
