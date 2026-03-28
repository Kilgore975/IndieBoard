import type { CSSProperties } from 'react'
import type { ObjectType } from '../../lib/types'
import { TYPE_ICONS } from '../../lib/constants'

export function TypeIcon({
  type,
  className,
  style,
  size = 18,
}: {
  type: ObjectType
  className?: string
  style?: CSSProperties
  size?: number
}) {
  const Icon = TYPE_ICONS[type]
  return <Icon className={className} style={style} size={size} aria-hidden />
}
