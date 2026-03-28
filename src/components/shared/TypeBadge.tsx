import { TYPE_COLORS, TYPE_LABELS } from '../../lib/constants'
import type { ObjectType } from '../../lib/types'
import { TypeIcon } from './TypeIcon'

export function TypeBadge({ type }: { type: ObjectType }) {
  const c = TYPE_COLORS[type]
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-xs font-medium uppercase tracking-wide"
      style={{
        borderColor: `${c}55`,
        backgroundColor: `${c}18`,
        color: c,
      }}
    >
      <TypeIcon type={type} size={14} />
      {TYPE_LABELS[type]}
    </span>
  )
}
