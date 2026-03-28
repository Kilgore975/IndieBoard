import { DEFAULT_FIELDS_BY_TYPE, TYPE_COLORS } from '../lib/constants'
import type { CustomField, DesignPillar, GameObject, Project } from '../lib/types'
import { generateId, nowIso } from '../lib/utils'

const P1 = 'pillar-explore'
const P2 = 'pillar-npc'
const P3 = 'pillar-sound'

const pillars: DesignPillar[] = [
  {
    id: P1,
    name: 'Exploration over combat',
    description: 'The world rewards curiosity more than skill.',
    color: '#10B981',
  },
  {
    id: P2,
    name: 'Every NPC has a secret',
    description: 'No character is filler. Each has a hidden motivation.',
    color: '#8B5CF6',
  },
  {
    id: P3,
    name: 'Sound tells the story',
    description: 'Audio cues guide the player before visuals do.',
    color: '#EC4899',
  },
]

function fieldsFor(
  type: GameObject['type'],
  overrides: Record<string, string>,
): CustomField[] {
  return DEFAULT_FIELDS_BY_TYPE[type].map((f) => ({
    id: generateId(),
    label: f.label,
    fieldType: f.fieldType,
    value: overrides[f.label] ?? f.value,
  }))
}

const t = nowIso()

const objects: GameObject[] = [
  {
    id: 'obj-kira',
    type: 'character',
    name: 'Kira',
    description:
      'The protagonist — a sharp-witted **scout** from the outer settlements. Haunted by fragments of [[The Forgetting]] she cannot fully recall.\n\nLinked to quest [[Whispers Below]] and location [[The Sunken Library]].',
    fields: fieldsFor('character', {
      Role: 'Protagonist / Scout',
      Faction: 'Outer settlements',
      Health: '100',
      Abilities: 'Echo sense, climbing, stealth',
      Personality: 'Curious, stubborn, compassionate',
      Backstory: 'Lost family in the Forgetting; seeks truth underground.',
    }),
    tags: ['playable', 'main'],
    pillarIds: [P1, P2],
    linkedObjectIds: [
      'obj-whispers',
      'obj-library',
      'obj-forgetting',
      'obj-echo-shard',
      'obj-memory-echo',
    ],
    imageUrl: '',
    color: TYPE_COLORS.character,
    createdAt: t,
    updatedAt: t,
  },
  {
    id: 'obj-warden',
    type: 'character',
    name: 'The Warden',
    description:
      'Antagonist and **guardian of the old world**. Speaks in low cadence; presence tied to [[Warden\'s Theme]].',
    fields: fieldsFor('character', {
      Role: 'Antagonist',
      Faction: 'Old world custodians',
      Health: '???',
      Abilities: 'Territorial control, echo suppression',
      Personality: 'Cold, dutiful, tragic',
      Backstory: 'Chose to seal the truth rather than let it spread.',
    }),
    tags: ['boss', 'antagonist'],
    pillarIds: [P2, P3],
    linkedObjectIds: [
      'obj-silence',
      'obj-sigil',
      'obj-warden-theme',
      'obj-whispers',
    ],
    imageUrl: '',
    color: TYPE_COLORS.character,
    createdAt: t,
    updatedAt: t,
  },
  {
    id: 'obj-milo',
    type: 'character',
    name: 'Milo',
    description:
      'A **merchant** at [[Thornfield Market]] — cheerful, quick with prices. Secretly a spy feeding information to unknown patrons.',
    fields: fieldsFor('character', {
      Role: 'Merchant (cover: spy)',
      Faction: 'Independent',
      Health: '80',
      Abilities: 'Negotiation, forgery, street networks',
      Personality: 'Charming, evasive',
      Backstory: 'Owes a debt that forces him to gather intel on travelers.',
    }),
    tags: ['npc', 'side-quest'],
    pillarIds: [P2],
    linkedObjectIds: ['obj-market', 'obj-milos-bargain', 'obj-kira'],
    imageUrl: '',
    color: TYPE_COLORS.character,
    createdAt: t,
    updatedAt: t,
  },
  {
    id: 'obj-library',
    type: 'location',
    name: 'The Sunken Library',
    description:
      'Underground ruins where **lore** pools like water. Drip echoes and distant hum — see [[Library Ambience]]. Central to [[Whispers Below]].',
    fields: fieldsFor('location', {
      Biome: 'Subterranean archive',
      Region: 'Old capital underlayers',
      Climate: 'Damp, cold',
      'Key Features': 'Flooded stacks, echo-sensitive murals',
      'Enemies Present': 'Scrap wraiths (optional)',
    }),
    tags: ['dungeon', 'lore'],
    pillarIds: [P1, P3],
    linkedObjectIds: [
      'obj-whispers',
      'obj-kira',
      'obj-echo-shard',
      'obj-library-ambience',
      'obj-forgetting',
    ],
    imageUrl: '',
    color: TYPE_COLORS.location,
    createdAt: t,
    updatedAt: t,
  },
  {
    id: 'obj-market',
    type: 'location',
    name: 'Thornfield Market',
    description:
      'Bustling **trading hub** where rumors and goods change hands. Milo\'s stall is always busiest at dusk.',
    fields: fieldsFor('location', {
      Biome: 'Urban bazaar',
      Region: 'Thornfield',
      Climate: 'Temperate',
      'Key Features': 'Lantern rows, black market corner',
      'Enemies Present': 'None (safe zone)',
    }),
    tags: ['hub', 'social'],
    pillarIds: [P2],
    linkedObjectIds: ['obj-milo', 'obj-milos-bargain', 'obj-kira'],
    imageUrl: '',
    color: TYPE_COLORS.location,
    createdAt: t,
    updatedAt: t,
  },
  {
    id: 'obj-silence',
    type: 'location',
    name: 'The Silence',
    description:
      'Endgame region where **ambient sound dies**. Tests [[Sound Navigation]] in reverse — only absence guides you.',
    fields: fieldsFor('location', {
      Biome: 'Void-touched plateau',
      Region: 'Far north',
      Climate: 'Still, airless',
      'Key Features': 'Anti-audio field, Warden\'s threshold',
      'Enemies Present': 'The Warden',
    }),
    tags: ['endgame', 'atmospheric'],
    pillarIds: [P1, P3],
    linkedObjectIds: ['obj-warden', 'obj-sound-nav', 'obj-warden-theme'],
    imageUrl: '',
    color: TYPE_COLORS.location,
    createdAt: t,
    updatedAt: t,
  },
  {
    id: 'obj-echo-shard',
    type: 'item',
    name: 'Echo Shard',
    description:
      'Key item that **replays memories** when focused. Powers the [[Memory Echo]] mechanic.',
    fields: fieldsFor('item', {
      'Item Type': 'Key / narrative',
      Rarity: 'Unique',
      Effect: 'Triggers memory playback vignettes',
      'Equip Slot': 'Quest',
      Value: '0',
    }),
    tags: ['key-item', 'lore'],
    pillarIds: [P1, P3],
    linkedObjectIds: ['obj-memory-echo', 'obj-kira', 'obj-library', 'obj-whispers'],
    imageUrl: '',
    color: TYPE_COLORS.item,
    createdAt: t,
    updatedAt: t,
  },
  {
    id: 'obj-sigil',
    type: 'item',
    name: "Warden's Sigil",
    description: 'Boss drop from **The Warden**. Unlocks the path toward [[The Silence]].',
    fields: fieldsFor('item', {
      'Item Type': 'Trophy / key',
      Rarity: 'Legendary',
      Effect: 'Opens silence gate',
      'Equip Slot': 'Quest',
      Value: '0',
    }),
    tags: ['boss-drop'],
    pillarIds: [P1],
    linkedObjectIds: ['obj-warden', 'obj-silence', 'obj-whispers'],
    imageUrl: '',
    color: TYPE_COLORS.item,
    createdAt: t,
    updatedAt: t,
  },
  {
    id: 'obj-whispers',
    type: 'quest',
    name: 'Whispers Below',
    description:
      '**Main quest** — explore [[The Sunken Library]] with [[Kira]], uncover the Echo Shard, confront whispers of [[The Forgetting]].',
    fields: fieldsFor('quest', {
      'Quest Type': 'main',
      Giver: 'Kira (self-driven)',
      Reward: 'Echo Shard, library access',
      Prerequisites: 'Reach capital outskirts',
    }),
    tags: ['main', 'story'],
    pillarIds: [P1, P3],
    linkedObjectIds: [
      'obj-library',
      'obj-kira',
      'obj-echo-shard',
      'obj-forgetting',
      'obj-memory-echo',
      'obj-sigil',
    ],
    imageUrl: '',
    color: TYPE_COLORS.quest,
    createdAt: t,
    updatedAt: t,
  },
  {
    id: 'obj-milos-bargain',
    type: 'quest',
    name: "Milo's Bargain",
    description:
      '**Side quest** at [[Thornfield Market]] — follow leads to prove [[Milo]]\'s double life.',
    fields: fieldsFor('quest', {
      'Quest Type': 'side',
      Giver: 'Suspicious guard captain',
      Reward: 'Rare trade route map',
      Prerequisites: 'Visit market once',
    }),
    tags: ['side', 'intrigue'],
    pillarIds: [P2],
    linkedObjectIds: ['obj-milo', 'obj-market', 'obj-kira'],
    imageUrl: '',
    color: TYPE_COLORS.quest,
    createdAt: t,
    updatedAt: t,
  },
  {
    id: 'obj-memory-echo',
    type: 'mechanic',
    name: 'Memory Echo',
    description:
      'Interact with [[Echo Shard]] nodes to **see the past**. Affected objects: shards, murals, NPC echoes.',
    fields: fieldsFor('mechanic', {
      Category: 'puzzle',
      Input: 'Focus / interact',
      Behavior: 'Playback vignette, world state hints',
      'Affected Objects': 'Echo Shard, library murals',
    }),
    tags: ['core-loop'],
    pillarIds: [P1, P3],
    linkedObjectIds: ['obj-echo-shard', 'obj-library', 'obj-kira', 'obj-whispers'],
    imageUrl: '',
    color: TYPE_COLORS.mechanic,
    createdAt: t,
    updatedAt: t,
  },
  {
    id: 'obj-sound-nav',
    type: 'mechanic',
    name: 'Sound Navigation',
    description:
      'Follow **audio cues** to find hidden paths. Inverted in [[The Silence]] where absence is the cue.',
    fields: fieldsFor('mechanic', {
      Category: 'movement',
      Input: 'Listen / spatial audio',
      Behavior: 'Highlights paths via SFX and music stems',
      'Affected Objects': 'All locations with ambient layers',
    }),
    tags: ['audio-design'],
    pillarIds: [P3],
    linkedObjectIds: ['obj-library-ambience', 'obj-silence', 'obj-warden-theme'],
    imageUrl: '',
    color: TYPE_COLORS.mechanic,
    createdAt: t,
    updatedAt: t,
  },
  {
    id: 'obj-library-ambience',
    type: 'audio',
    name: 'Library Ambience',
    description:
      '**Dripping water**, distant hum, heavy reverb. Sells scale of [[The Sunken Library]].',
    fields: fieldsFor('audio', {
      'Audio Type': 'ambient',
      Mood: 'Melancholic, vast',
      BPM: '0',
      Loop: 'true',
      'Trigger Condition': 'Player inside library zones',
    }),
    tags: ['ambient', 'location'],
    pillarIds: [P3],
    linkedObjectIds: ['obj-library', 'obj-sound-nav'],
    imageUrl: '',
    color: TYPE_COLORS.audio,
    createdAt: t,
    updatedAt: t,
  },
  {
    id: 'obj-warden-theme',
    type: 'audio',
    name: "Warden's Theme",
    description:
      '**Low brass**, ~80 BPM, menacing. Leitmotif for [[The Warden]] and [[The Silence]] approach.',
    fields: fieldsFor('audio', {
      'Audio Type': 'music',
      Mood: 'Oppressive, ceremonial',
      BPM: '80',
      Loop: 'true',
      'Trigger Condition': 'Warden presence or Silence threshold',
    }),
    tags: ['boss', 'music'],
    pillarIds: [P3],
    linkedObjectIds: ['obj-warden', 'obj-silence', 'obj-sound-nav'],
    imageUrl: '',
    color: TYPE_COLORS.audio,
    createdAt: t,
    updatedAt: t,
  },
  {
    id: 'obj-forgetting',
    type: 'lore',
    name: 'The Forgetting',
    description:
      'Cataclysmic event that **erased collective memory**. History survives only in echoes — tying [[Kira]]\'s arc to [[The Sunken Library]].',
    fields: fieldsFor('lore', {
      Era: 'Pre-collapse',
      Category: 'history',
      'Canon Status': 'Absolute canon',
    }),
    tags: ['world', 'backstory'],
    pillarIds: [P1, P2],
    linkedObjectIds: ['obj-kira', 'obj-library', 'obj-whispers', 'obj-echo-shard'],
    imageUrl: '',
    color: TYPE_COLORS.lore,
    createdAt: t,
    updatedAt: t,
  },
]

function ensureBidirectionalLinks(list: GameObject[]): GameObject[] {
  const byId = new Map<string, GameObject>()
  for (const o of list) {
    byId.set(o.id, { ...o, linkedObjectIds: [...o.linkedObjectIds] })
  }
  for (const o of list) {
    for (const lid of o.linkedObjectIds) {
      const other = byId.get(lid)
      if (other && !other.linkedObjectIds.includes(o.id)) {
        other.linkedObjectIds.push(o.id)
      }
    }
  }
  return Array.from(byId.values())
}

export function createSeedProject(): Project {
  const now = nowIso()
  return {
    id: generateId(),
    name: 'Echoes of the Forgotten',
    description:
      'An action RPG where sound and memory shape the world. Explore sunken archives, unravel every NPC\'s secret, and follow echoes where combat is optional but truth is not.',
    genre: 'Action RPG',
    targetPlatform: 'PC / Console',
    objects: ensureBidirectionalLinks(objects),
    pillars,
    createdAt: now,
    updatedAt: now,
  }
}
