export type Rarity = 'common' | 'uncommon' | 'rare' | 'legendary'

export interface CardStat {
  label: string
  value: string
}

export interface CardIcon {
  id: string
  symbolId: string
  customUrl?: string
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  size: 'sm' | 'md' | 'lg'
  color: string
}

export interface Card {
  id: string
  gameId: string
  factionId: string
  name: string
  cost: string
  type: string
  subtype: string
  artUrl: string
  artColor: string
  description: string
  flavorText: string
  stats: CardStat[]
  rarity: Rarity
  setNumber: string
  icons: CardIcon[]
}

export interface Faction {
  id: string
  name: string
  color: string
  symbolId: string
  customSymbolUrl?: string
}

export interface Game {
  id: string
  name: string
  factions: Faction[]
  createdAt: number
}

export const RARITY_COLORS: Record<Rarity, string> = {
  common: '#9ca3af',
  uncommon: '#34d399',
  rare: '#60a5fa',
  legendary: '#fbbf24',
}

export const DEFAULT_CARD: Omit<Card, 'id' | 'gameId'> = {
  factionId: '',
  name: 'New Card',
  cost: '3',
  type: 'Creature',
  subtype: '',
  artUrl: '',
  artColor: '#d1d5db',
  description: 'Enter card description here.',
  flavorText: '',
  stats: [],
  rarity: 'common',
  setNumber: '001',
  icons: [],
}

export const DEFAULT_FACTION: Omit<Faction, 'id'> = {
  name: 'New Faction',
  color: '#3b82f6',
  symbolId: 'star',
}
