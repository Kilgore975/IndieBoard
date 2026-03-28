import type { ReactNode } from 'react'

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 px-8 py-16 text-center">
      {icon ? <div className="text-zinc-500">{icon}</div> : null}
      <div>
        <h3 className="text-lg font-semibold text-zinc-200">{title}</h3>
        {description ? (
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-500">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  )
}
