import type { LucideIcon } from 'lucide-react'
import {
  BookOpen,
  Box,
  Cog,
  Layers,
  MapPin,
  Music,
  Package,
  Palette,
  Scroll,
  Sword,
  User,
} from 'lucide-react'
import type { CustomField, ObjectType } from './types'

export const TYPE_COLORS: Record<ObjectType, string> = {
  character: '#8B5CF6',
  item: '#F59E0B',
  location: '#10B981',
  mechanic: '#3B82F6',
  quest: '#EF4444',
  audio: '#EC4899',
  art_reference: '#F97316',
  lore: '#6366F1',
  level: '#14B8A6',
  custom: '#6B7280',
}

export const TYPE_LABELS: Record<ObjectType, string> = {
  character: 'Character',
  item: 'Item',
  location: 'Location',
  mechanic: 'Mechanic',
  quest: 'Quest',
  audio: 'Audio',
  art_reference: 'Art reference',
  lore: 'Lore',
  level: 'Level',
  custom: 'Custom',
}

export const TYPE_ICONS: Record<ObjectType, LucideIcon> = {
  character: User,
  item: Sword,
  location: MapPin,
  mechanic: Cog,
  quest: Scroll,
  audio: Music,
  art_reference: Palette,
  lore: BookOpen,
  level: Layers,
  custom: Box,
}

/** Item type uses Sword per spec; Package available as alt */
export const TYPE_ICON_FALLBACK = Package

const field = (
  label: string,
  value: string,
  fieldType: CustomField['fieldType'] = 'text',
): Omit<CustomField, 'id'> => ({ label, value, fieldType })

export const DEFAULT_FIELDS_BY_TYPE: Record<ObjectType, Omit<CustomField, 'id'>[]> = {
  character: [
    field('Role', ''),
    field('Faction', ''),
    field('Health', '', 'number'),
    field('Abilities', ''),
    field('Personality', ''),
    field('Backstory', ''),
  ],
  item: [
    field('Item Type', ''),
    field('Rarity', ''),
    field('Effect', ''),
    field('Equip Slot', ''),
    field('Value', '', 'number'),
  ],
  location: [
    field('Biome', ''),
    field('Region', ''),
    field('Climate', ''),
    field('Key Features', ''),
    field('Enemies Present', ''),
  ],
  mechanic: [
    field('Category', 'combat'),
    field('Input', ''),
    field('Behavior', ''),
    field('Affected Objects', ''),
  ],
  quest: [
    field('Quest Type', 'main'),
    field('Giver', ''),
    field('Reward', ''),
    field('Prerequisites', ''),
  ],
  audio: [
    field('Audio Type', 'music'),
    field('Mood', ''),
    field('BPM', '', 'number'),
    field('Loop', 'false', 'boolean'),
    field('Trigger Condition', ''),
  ],
  art_reference: [
    field('Style', ''),
    field('Medium', ''),
    field('Color Palette', ''),
    field('Resolution', ''),
    field('Usage Context', ''),
  ],
  lore: [
    field('Era', ''),
    field('Category', 'history'),
    field('Canon Status', ''),
  ],
  level: [
    field('Difficulty', ''),
    field('Estimated Duration', ''),
    field('Objective', ''),
    field('Boss', ''),
    field('Unlock Condition', ''),
  ],
  custom: [],
}

export const SURFACE_BG = '#1a1a23'
export const PAGE_BG = '#0f0f13'
export const BORDER_SUBTLE = 'rgba(255,255,255,0.06)'
