export type ObjectType =
  | 'character'
  | 'item'
  | 'location'
  | 'mechanic'
  | 'quest'
  | 'audio'
  | 'art_reference'
  | 'lore'
  | 'level'
  | 'custom'

export interface CustomField {
  id: string
  label: string
  value: string
  fieldType: 'text' | 'number' | 'select' | 'boolean'
}

export interface GameObject {
  id: string
  type: ObjectType
  name: string
  description: string
  fields: CustomField[]
  tags: string[]
  pillarIds: string[]
  linkedObjectIds: string[]
  imageUrl: string
  color: string
  createdAt: string
  updatedAt: string
}

export interface DesignPillar {
  id: string
  name: string
  description: string
  color: string
}

export interface Project {
  id: string
  name: string
  description: string
  genre: string
  targetPlatform: string
  objects: GameObject[]
  pillars: DesignPillar[]
  createdAt: string
  updatedAt: string
}
