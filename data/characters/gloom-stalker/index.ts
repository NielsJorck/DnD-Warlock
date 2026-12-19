// The Gloom Stalker's entry in the character list (data/characters/index.ts)

import type { CharacterEntry } from '..'
import { character } from './character'
import { appearance, houseRules, questions, rulings } from './lore'

export const gloomStalker: CharacterEntry = {
  slug: 'gloom-stalker',
  name: character.name,
  tagline: `Gloom Stalker · ${character.className} ${character.level}`,
  summary: `Level ${character.level} ${character.species} ${character.className}: ${character.subclass}, a ${character.background.toLowerCase()} who smuggled goods through the tunnels under the Sword Mountains. ${character.concept} On the Sword Mountains expedition, with the Bracers of Archery.`,
  ruleset: character.ruleset,
  epithet: character.epithet,
  motto: character.motto,
  portrait: appearance.portrait,
  nav: [
    { to: '/gloom-stalker', label: 'Sheet', exact: true },
    { to: '/gloom-stalker/session', label: 'Session', primary: true },
    { to: '/gloom-stalker/spells', label: 'Spells' },
    { to: '/gloom-stalker/items', label: 'Items' },
    { to: '/gloom-stalker/lore', label: 'Lore' },
    { to: '/gloom-stalker/levels', label: 'Levels' }
  ],
  rules: { houseRules, rulings, questions }
}
