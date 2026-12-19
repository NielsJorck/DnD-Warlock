// Nolan Turn's equipment. The `owned` items are the starting kit the DM
// approved (the campaign allows one uncommon item, no +1 weapons or armor), and
// the sheet's numbers use them; the wishlist suggests items that would suit
// him later. Mundane gear comes
// from the Ranger's and the Criminal's equipment packages plus what the 200 gp
// bought; `gold` keeps the sums. Rules text is paraphrased from the 2024 books.
// No paintings yet.

import { type Item, groupBySlot } from '../item-types'

export const mundaneGear = [
  { name: 'Studded leather armor', where: 'Worn', note: 'AC 12 + DEX, no Stealth penalty. Ranger package' },
  { name: 'Longbow', where: 'Held', note: '1d8 piercing, range 150/600 ft, two-handed, Slow mastery. Ranger package' },
  { name: 'Scimitar', where: 'Belt', note: '1d6 slashing, finesse, light, Nick mastery. Ranger package' },
  { name: 'Shortsword', where: 'Belt', note: '1d6 piercing, finesse, light: the scimitar’s partner. Ranger package' },
  { name: 'Daggers ×2', where: 'Belt', note: '1d4 piercing, finesse, light, thrown 20/60 ft. Criminal package' },
  { name: 'Arrows ×60', where: 'Quivers', note: '20 from the Ranger package and 40 bought. Three quivers of 20: one from the package, two bought' },
  { name: 'Druidic focus', where: 'Belt', note: 'A sprig of mistletoe: the focus for ranger spells. Ranger package' },
  { name: 'Thieves’ tools', where: 'Belt', note: 'DEX + proficiency, +6: locks and traps. Criminal package' },
  { name: 'Crowbar', where: 'Pack', note: 'Advantage on Strength checks where its leverage applies: stuck doors, lids, grates. Criminal package' },
  { name: 'Explorer’s pack', where: 'Pack', note: 'Backpack, bedroll, oil, rations, rope, tinderbox, torches and a waterskin. Ranger package' },
  { name: 'Traveler’s clothes, 2 pouches', where: 'Pack', note: 'Criminal package' },
  { name: 'Climber’s kit', where: 'Pack', note: 'Bought, 25 gp. Pitons, boot tips, gloves and a harness: anchored, a fall stops 25 ft below the anchor' },
  { name: 'Healer’s kit', where: 'Pack', note: 'Bought, 5 gp. Ten uses: stabilize a dying creature without a Medicine check' },
  { name: 'Caltrops', where: 'Pouch', note: 'Bought, 1 gp. A 5-ft square: DC 15 DEX or 1 piercing and speed 0 until its next turn' }
]

// Where the starting gold came from and went. Prices from the 2024 Player's Handbook.
export const gold = {
  sources: [
    { name: 'The patron’s purse, after travel', gp: 200 },
    { name: 'Ranger equipment, package A', gp: 7 },
    { name: 'Criminal equipment, package A', gp: 16 }
  ],
  purchases: [
    { name: 'Potions of Healing ×2', gp: 100, note: 'Three in all with the DM’s one' },
    { name: 'Climber’s kit', gp: 25, note: 'Shafts, cliffs and the mountain passes' },
    { name: 'Healer’s kit', gp: 5, note: 'Stabilizing without a roll: there is no Healing Word to fall back on' },
    { name: 'Arrows ×40', gp: 2, note: 'Sixty in all' },
    { name: 'Quivers ×2', gp: 2, note: 'A 2024 quiver holds 20 arrows' },
    { name: 'Caltrops', gp: 1, note: 'To slow a chase down a corridor' }
  ],
  reserveNote: 'Kept back for arrows, another potion after the first delve, or toward the 200-gp acorn Summon Beast needs at level 5.'
}
export const goldTotal = gold.sources.reduce((sum, s) => sum + s.gp, 0)
export const goldSpent = gold.purchases.reduce((sum, p) => sum + p.gp, 0)
export const goldLeft = goldTotal - goldSpent

export const items: Item[] = [
  {
    slug: 'bracers-of-archery',
    name: 'Bracers of Archery',
    group: 'owned',
    source: 'XDMG',
    rarity: 'Uncommon',
    type: 'Wondrous item (bracers)',
    slot: 'bracers',
    attunement: 'Required',
    role: 'The one uncommon item: two more damage on every arrow',
    effect: 'Proficiency with longbows and shortbows, and +2 damage on ranged attacks made with them',
    rules: [
      'While wearing them, you have proficiency with the longbow and the shortbow.',
      'You gain a +2 bonus to damage rolls on ranged attacks made with those weapons.',
      'They need attunement, one of the three slots the 2024 rules allow.'
    ],
    forCharacter:
      'Every arrow is 1d8 + 6. With Extra Attack at level 5 that is +4 a round, and it never runs out the way Dreadful Strike and Hunter’s Mark casts do. The proficiency is wasted on a ranger; the damage is the point. The sheet counts them.',
    glyph: '➶'
  },
  {
    slug: 'potion-of-healing',
    name: 'Potion of Healing',
    group: 'owned',
    source: 'XPHB',
    rarity: 'Common',
    type: 'Potion',
    slot: 'carried',
    quantity: 3,
    role: 'One from the DM, two bought',
    effect: 'Regain 2d4 + 2 hit points. Drinking it, or giving it to someone within 5 ft, is a bonus action',
    rules: [
      'A creature that drinks it regains 2d4 + 2 hit points.',
      'In the 2024 rules drinking a potion, or administering it to a creature within 5 ft, takes a bonus action.',
      '50 gp each in the Player’s Handbook.'
    ],
    forCharacter: 'A bonus action means he can still shoot on the turn he drinks. It competes with Hunter’s Mark for that bonus action.',
    glyph: '⚗'
  },
  // Suggestions: magic items that would suit him later, found, bought or given.
  // Rules text from the 2024 DMG (the free rules' magic items, Nature's Mantle
  // aside); the Repeating Longbow is from Eberron: Forge of the Artificer.
  {
    slug: 'natures-mantle',
    name: 'Nature’s Mantle',
    group: 'wishlist',
    source: 'XDMG',
    rarity: 'Uncommon',
    type: 'Wondrous item (cloak)',
    slot: 'cloak',
    attunement: 'Required, by a druid or ranger',
    role: 'Hides as a bonus action in dim light',
    effect: 'A spellcasting focus for ranger spells, and in a lightly obscured area he can Hide as a bonus action, even while watched',
    rules: [
      'You can use the cloak as a spellcasting focus for your druid and ranger spells.',
      'While you are in a lightly obscured area, you can take the Hide action as a bonus action, even if you are being directly observed.'
    ],
    forCharacter:
      'Umbral Sight works only in darkness; the mantle takes over at its edge. Dim light is lightly obscured, so the outer 20 ft of a torch’s light, a brazier’s glow or a misty cavern is enough: a bonus action to Hide (Stealth +6 against DC 15), and a hidden archer is Invisible, so the next arrow has advantage. The cost is the bonus action, which Hunter’s Mark wants on the first turn and whenever the mark moves. It also replaces the mistletoe sprig as his focus.',
    glyph: '❦'
  },
  {
    slug: 'cloak-of-elvenkind',
    name: 'Cloak of Elvenkind',
    group: 'wishlist',
    source: 'XDMG',
    rarity: 'Uncommon',
    type: 'Wondrous item (cloak)',
    slot: 'cloak',
    attunement: 'Required',
    role: 'Harder to spot, and Stealth with advantage',
    effect: 'Wisdom (Perception) checks to perceive him have disadvantage, and he has advantage on Stealth checks',
    rules: ['While you wear it, Wisdom (Perception) checks made to perceive you have disadvantage, and you have advantage on Dexterity (Stealth) checks.'],
    forCharacter:
      'Umbral Sight covers the dark; the cloak covers everything else, including the creatures that don’t rely on darkvision and the rooms with light. Stealth +6 with advantage like the boots, and watchers roll Perception with disadvantage on top (about −5 to a passive score). The 2024 version has no hood to keep up: it works whenever it is worn. It wants the cloak slot, like Nature’s Mantle and the Cloak of the Bat.',
    glyph: '◭'
  },
  {
    slug: 'cloak-of-the-bat',
    name: 'Cloak of the Bat',
    group: 'wishlist',
    source: 'XDMG',
    rarity: 'Rare',
    type: 'Wondrous item (cloak)',
    slot: 'cloak',
    attunement: 'Required',
    role: 'Flies in the dark, and becomes a bat once a day',
    effect: 'Advantage on Stealth checks. In dim light or darkness, a 40-ft fly speed while gripping its edges, and once a day Polymorph into a bat',
    rules: [
      'While wearing the cloak, you have advantage on Dexterity (Stealth) checks.',
      'In an area of dim light or darkness, you can grip the edges of the cloak to gain a fly speed of 40 ft. The flight ends if you let go or leave the dim light or darkness.',
      'While in dim light or darkness, you can also cast Polymorph on yourself to become a bat, keeping your Intelligence, Wisdom and Charisma. This use comes back at the next dawn.'
    ],
    forCharacter:
      'The Gloom Stalker’s cloak: everything it does, it does in the dark he already keeps to. Flight crosses chasms, reaches ledges and gets him out of a melee; his hands are on the cloak while he flies, so it is for getting into position, not for shooting. The bat is a scout with blindsight, flying down a passage nobody should walk into first; Polymorph is concentration, so it ends Hunter’s Mark. The Stealth advantage overlaps the boots’.',
    glyph: '☾'
  },
  {
    slug: 'boots-of-elvenkind',
    name: 'Boots of Elvenkind',
    group: 'wishlist',
    source: 'XDMG',
    rarity: 'Uncommon',
    type: 'Wondrous item (boots)',
    slot: 'feet',
    role: 'Silent steps, and Stealth with advantage',
    effect: 'Silent steps on any surface, and advantage on Stealth checks',
    rules: ['While you wear them, your steps make no sound, whatever the surface you are moving across.', 'You have advantage on Dexterity (Stealth) checks.'],
    forCharacter:
      'Always on, with nothing to switch on and no attunement. Stealth +6 with advantage takes the 2024 Hide action’s DC 15 from a 60% chance to about 84%. Umbral Sight already hides him in the dark from anything using darkvision, and Pass without Trace adds +10 from level 5, so the boots count most at levels 3 and 4, in lit rooms, and against creatures that don’t see by darkvision. They go on the feet, so they pair with Nature’s Mantle: every bonus-action Hide at advantage.',
    glyph: '⟫'
  },
  {
    slug: 'glamoured-studded-leather',
    name: 'Glamoured Studded Leather',
    group: 'wishlist',
    source: 'XDMG',
    rarity: 'Rare',
    type: 'Armor (studded leather)',
    slot: 'armor',
    role: 'His armor, one better, and it passes for traveler’s clothes',
    effect: '+1 AC, and a bonus action makes it look like ordinary clothing or other armor',
    rules: [
      'While wearing this armor, you gain a +1 bonus to Armor Class.',
      'As a bonus action, you can make the armor look like a normal set of clothing or some other kind of armor. You decide what it looks like, but its bulk and weight don’t change. The illusion lasts until you use this property again or take the armor off.'
    ],
    forCharacter:
      'The armor he already wears, one better: AC 17, and 18 once Skulker takes DEX to 20 at level 8. No attunement. The glamour is a smuggler’s armor: into a town where the watch knows the face as a plain traveler, with Disguise Self for the face itself.',
    glyph: '◈'
  },
  {
    slug: 'mithral-half-plate',
    name: 'Mithral Half Plate',
    group: 'wishlist',
    source: 'XDMG',
    rarity: 'Uncommon',
    type: 'Armor (half plate)',
    slot: 'armor',
    role: 'AC 17 without the Stealth penalty',
    effect: 'Half plate with no disadvantage on Stealth checks and no Strength requirement',
    rules: [
      'Mithral is a light, flexible metal, and mithral armor can be worn under normal clothes.',
      'If the armor normally gives disadvantage on Dexterity (Stealth) checks, the mithral version doesn’t, and it has no Strength requirement either.',
      'It can be any medium or heavy armor except hide; for him, half plate.'
    ],
    forCharacter:
      'Rangers wear medium armor, and half plate is the best of it: 15 + DEX (at most +2), AC 17, one more than now, but normally with disadvantage on Stealth. Mithral takes that away. The same AC as Glamoured Studded Leather at uncommon instead of rare, no attunement, and it hides under ordinary clothes. It pays until level 8: once Skulker takes DEX to 20, studded leather is AC 17 by itself, while medium armor still stops at +2.',
    glyph: '◇'
  },
  {
    slug: 'quiver-of-ehlonna',
    name: 'Quiver of Ehlonna',
    group: 'wishlist',
    source: 'XDMG',
    rarity: 'Uncommon',
    type: 'Wondrous item',
    slot: 'worn',
    role: 'Every arrow on one hip',
    effect: 'Three compartments: 60 arrows, 18 javelins and 6 long objects such as bows, always weighing 2 lb',
    rules: [
      'Each of its three compartments connects to an extradimensional space: one holds up to sixty arrows or bolts, one up to eighteen javelins, one up to six long objects such as bows, quarterstaffs or spears.',
      'You can draw any item it holds as you would from a normal quiver or scabbard.'
    ],
    forCharacter: 'Comfort more than power: all sixty arrows in one quiver instead of three, and the longbow stowed when the blades come out. No attunement.',
    glyph: '⇶'
  },
  {
    slug: 'eyes-of-the-eagle',
    name: 'Eyes of the Eagle',
    group: 'wishlist',
    source: 'XDMG',
    rarity: 'Uncommon',
    type: 'Wondrous item (lenses)',
    slot: 'worn',
    role: 'Sees everything first',
    effect: 'Advantage on Wisdom (Perception) checks that rely on sight; in clear visibility, fine detail at great distance',
    rules: [
      'While you wear these crystal lenses, you have advantage on Wisdom (Perception) checks that rely on sight.',
      'In conditions of clear visibility, you can make out details of even extremely distant creatures and objects as small as 2 ft across.'
    ],
    forCharacter: 'Perception is already +7 with Expertise; advantage would add 5 to the passive, 22. Spotting the ambush is the other half of springing one. In a dark dungeon the distance part rarely matters. No attunement in the 2024 version.',
    glyph: '◉'
  },
  {
    slug: 'gloves-of-thievery',
    name: 'Gloves of Thievery',
    group: 'wishlist',
    source: 'XDMG',
    rarity: 'Uncommon',
    type: 'Wondrous item (gloves)',
    slot: 'worn',
    role: 'Light fingers nobody sees',
    effect: '+5 to Dexterity (Sleight of Hand) checks, and nobody can perceive the gloves while he wears them',
    rules: ['The gloves are imperceptible while worn.', 'While wearing them, you have a +5 bonus to Dexterity (Sleight of Hand) checks.'],
    forCharacter:
      'Sleight of Hand goes from +6 to +11: a key lifted from a guard’s belt, a gem palmed off an altar, contraband slipped past a search. The 2024 gloves no longer help with locks, which are a thieves’ tools check (+6); the 2014 version did. A smuggler’s item more than a fighter’s, with no attunement.',
    glyph: '☌'
  },
  {
    slug: 'vicious-longbow',
    name: 'Vicious Longbow',
    group: 'wishlist',
    source: 'XDMG',
    rarity: 'Rare',
    type: 'Weapon (longbow)',
    slot: 'held',
    role: 'Two more dice on every arrow',
    effect: 'A hit deals an extra 2d6 piercing damage',
    rules: [
      'A creature hit with this magic weapon takes an extra 2d6 damage, of the weapon’s own type: piercing, for a longbow.',
      'No attunement. Any simple or martial weapon can be vicious; this is the longbow.'
    ],
    forCharacter:
      'An arrow becomes 1d8 + 2d6 + 6, about 17.5 instead of 10.5, on every hit and with no uses to run out; the bracers still add their +2. With Extra Attack at level 5 that is 14 more a round, as much as Hunter’s Mark and a Dreadful Strike together, without the bonus action or the daily uses. The attack stays +8: vicious isn’t +1.',
    glyph: '✶'
  },
  {
    slug: 'magic-longbow',
    name: 'Longbow, +1, +2 or +3',
    group: 'wishlist',
    source: 'XDMG',
    rarity: 'Varies',
    type: 'Weapon (longbow)',
    slot: 'held',
    role: 'Hits more often, and harder',
    effect: '+1, +2 or +3 to attack and damage rolls made with it',
    rules: [
      'You have a bonus to attack and damage rolls made with this magic weapon. The bonus depends on its rarity: +1 uncommon, +2 rare, +3 very rare.',
      'No attunement. Any simple or martial weapon can have the bonus; this is the longbow.'
    ],
    forCharacter:
      'A +1 longbow hits at +9 for 1d8 + 7, a +2 at +10 for 1d8 + 8, a +3 at +11 for 1d8 + 9, with the bracers on top. Less damage than the vicious bow, but the attack bonus counts against armored targets. The campaign’s no +1 weapons rule was about the starting item.',
    glyph: '⊕'
  },
  {
    slug: 'repeating-longbow',
    name: 'Repeating Longbow',
    group: 'wishlist',
    source: 'EFA',
    rarity: 'Uncommon',
    type: 'Weapon (longbow)',
    slot: 'held',
    attunement: 'Required',
    role: 'A +1 bow that never runs out of arrows',
    effect: '+1 to attack and damage rolls on ranged attacks, and it makes its own arrow when he has none',
    rules: [
      'You have a +1 bonus to attack and damage rolls made with this magic weapon when you use it for a ranged attack. It ignores the Loading property, which a longbow doesn’t have anyway.',
      'If you have no ammunition for it, it creates one piece of magic ammunition each time you make a ranged attack roll with it. That ammunition vanishes right after it hits or misses.'
    ],
    forCharacter:
      'The same +9 to hit and 1d8 + 7 as a +1 longbow, at the same rarity, for an attunement slot (two of three with the bracers). What it adds is that he never runs out: when the quivers are empty deep in a dungeon it makes its own arrows, and they vanish after the shot, so there is nothing to gather up either.',
    caveat: 'From Eberron: Forge of the Artificer, not the core books: the campaign takes other books only with the DM’s approval.',
    glyph: '↻'
  },
  {
    slug: 'oathbow',
    name: 'Oathbow',
    group: 'wishlist',
    source: 'XDMG',
    rarity: 'Very Rare',
    type: 'Weapon (longbow or shortbow)',
    slot: 'held',
    attunement: 'Required',
    role: 'An elven bow that swears death on one enemy',
    effect: 'Name a sworn enemy: advantage against it, no cover or long-range penalties, and an extra 3d6 piercing damage on a hit',
    rules: [
      'When you nock an arrow on it, the bow whispers in Elvish.',
      'When you make a ranged attack with it, you can speak or sign its command phrase, “Swift death to you who have wronged me,” to make the target your sworn enemy until it dies or seven dawns pass. You have one sworn enemy at a time; when it dies, you can choose a new one after the next dawn.',
      'Your ranged attacks with the bow against your sworn enemy have advantage, the target gains no benefit from half or three-quarters cover, and long range doesn’t give you disadvantage. A hit deals an extra 3d6 piercing damage.',
      'While your sworn enemy lives, you have disadvantage on attack rolls with every other weapon.'
    ],
    forCharacter:
      'A bow made for him: elven, whispering in his first language, built to kill one thing. Against the sworn enemy every arrow has advantage and deals 1d8 + 3d6 + 6, about 21, before Hunter’s Mark or Dreadful Strike. One enemy a day at most, so it is for the boss, or for whatever hunted the crew in the tunnels. Sharpshooter, planned for level 4, already ignores cover and long range; the advantage and the 3d6 are what the bow adds. The disadvantage only matters when the blades come out. Very rare: a goal for the higher levels.',
    glyph: '✧'
  },
  {
    slug: 'magic-arrows',
    name: 'Arrows, +1, +2 or +3',
    group: 'wishlist',
    source: 'XDMG',
    rarity: 'Varies',
    type: 'Ammunition (arrows)',
    slot: 'carried',
    role: 'A few better arrows for the fight that matters',
    effect: '+1, +2 or +3 to attack and damage rolls with each arrow',
    rules: [
      'You have a bonus to attack and damage rolls made with this magic ammunition. The bonus depends on its rarity: +1 uncommon, +2 rare, +3 very rare.',
      'Once it hits a target, it is no longer magical.',
      'It is usually found in lots of 10 or 20.'
    ],
    forCharacter:
      'Ten +1 arrows are ten shots at +9 for 1d8 + 7, kept in their own quiver for the fight that needs them. Weaker than a magic bow, since each one is spent on a hit, but no attunement, and they turn up in lots.',
    glyph: '➹'
  },
  {
    slug: 'arrow-of-slaying',
    name: 'Arrow of Slaying',
    group: 'wishlist',
    source: 'XDMG',
    rarity: 'Very Rare',
    type: 'Ammunition (arrow)',
    slot: 'carried',
    role: 'One arrow made for one kind of creature',
    effect: 'Against its creature type: a DC 17 Constitution save, or 6d10 extra force damage (half on a success)',
    rules: [
      'The 2024 book calls it Ammunition of Slaying; this one is an arrow. Each is made for one creature type, which the DM chooses or rolls: aberrations, dragons, fiends, undead and the rest.',
      'When a creature of that type takes damage from it, the creature makes a DC 17 Constitution saving throw, taking an extra 6d10 force damage on a failure, or half as much on a success.',
      'Once it has dealt the extra damage, it is no longer magical.'
    ],
    forCharacter:
      'About 33 more damage on one arrow, 16 on a save, on top of the hit: the shot that ends a dragon or a beholder. The DM picks the type, so it is loot rather than something to buy, kept for the creature it was made for. An arrow made for whatever hunted his crew in the dark would be a story of its own. No attunement.',
    glyph: '➵'
  },
  {
    slug: 'bag-of-holding',
    name: 'Bag of Holding',
    group: 'wishlist',
    source: 'XDMG',
    rarity: 'Uncommon',
    type: 'Wondrous item',
    slot: 'carried',
    role: 'A smuggler’s hold: 500 lb in a 5-lb bag',
    effect: 'Holds up to 500 lb, not more than 64 cubic feet, and always weighs 5 lb',
    rules: [
      'Its inside is far larger than its outside, about 2 ft square and 4 ft deep. It holds up to 500 lb, not more than 64 cubic feet, and weighs 5 lb whatever is in it.',
      'Taking an item out of the bag takes a Utilize action.',
      'Overloaded, pierced or torn, it is destroyed, and what was in it is scattered in the Astral Plane. Turned inside out, it spills its contents unharmed and has to be put right before it works again.',
      'Putting it into a Portable Hole, a Handy Haversack or a similar extradimensional space destroys both and opens a gate to the Astral Plane.'
    ],
    forCharacter:
      'What every smuggler wants: a cart’s worth of cargo in one bag on his hip. In a dungeon it carries the treasure out, along with the spare arrows, rope and rations. Getting something out is a Utilize action, so potions stay on the belt. If he also has the Quiver of Ehlonna, keep the two apart: the quiver is extradimensional too. No attunement.',
    glyph: '▣'
  },
  {
    slug: 'dust-of-disappearance',
    name: 'Dust of Disappearance',
    group: 'wishlist',
    source: 'XDMG',
    rarity: 'Uncommon',
    type: 'Wondrous item (dust)',
    slot: 'carried',
    role: 'The whole party invisible, once',
    effect: 'He and everything within 10 ft turn Invisible for 2d4 minutes; one use',
    rules: [
      'There is enough for one use. As a Utilize action, you throw it into the air: you and each creature and object in a 10-ft emanation around you have the Invisible condition for 2d4 minutes, the same for all of them.',
      'For each creature, the invisibility ends right after it makes an attack roll, deals damage or casts a spell.'
    ],
    forCharacter:
      'The party’s ambush, or the party’s escape. Everyone close to him goes Invisible: past the guard post unseen, or into position with advantage on initiative and on each first attack. Pass without Trace from level 5 only helps their Stealth checks; the dust makes them unseen outright, in light as well as dark. No attunement.',
    glyph: '⁘'
  },
  {
    slug: 'immovable-rod',
    name: 'Immovable Rod',
    group: 'wishlist',
    source: 'XDMG',
    rarity: 'Uncommon',
    type: 'Rod',
    slot: 'carried',
    role: 'A fixed point anywhere, holding 8,000 lb',
    effect: 'Press the button and it stays where it is, even in midair, holding up to 8,000 lb',
    rules: [
      'A Utilize action presses the button on one end, and the rod is fixed in place, even if that defies gravity. Pressing the button again (a Utilize action) frees it.',
      'It holds up to 8,000 lb. More than that and it switches off and falls.',
      'A creature can take a Utilize action to make a DC 30 Strength (Athletics) check and move the fixed rod up to 10 ft.'
    ],
    forCharacter:
      'The classic dungeon tool: a bar across a door nothing gets through, a portcullis held up, an anchor for the climbing rope over a shaft, a step in midair. In a dungeon crawl it comes up more than most magic. No attunement.',
    glyph: '⟂'
  },
  {
    slug: 'sending-stones',
    name: 'Sending Stones',
    group: 'wishlist',
    source: 'XDMG',
    rarity: 'Uncommon',
    type: 'Wondrous item (pair)',
    slot: 'carried',
    role: 'A word back to the party from wherever he is scouting',
    effect: 'A pair: whoever holds one can cast Sending to whoever holds the other, once a day',
    rules: [
      'They come as a pair carved to match. While touching one, you can cast Sending from it, with the bearer of the other stone as the target. If nobody carries the other stone, you know it as soon as you try, and no spell is cast.',
      'Once Sending is cast with either stone, neither works again until the next dawn.',
      'If one stone is destroyed, the other stops being magical.'
    ],
    forCharacter:
      'He scouts ahead in the dark alone; the stones let him say what he found, or call for help, without walking back, and the other end can answer. One message a day for the pair. No attunement.',
    glyph: '◎'
  }
]

export const owned = items.filter(i => i.group === 'owned')
export const bySlot = (list: Item[]) => groupBySlot(list, owned)
export const itemBySlug = Object.fromEntries(items.map(i => [i.slug, i]))
