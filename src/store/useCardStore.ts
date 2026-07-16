import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid'
import type { Card, Game, Faction } from '../types/card'
import { DEFAULT_CARD, DEFAULT_FACTION } from '../types/card'

type EditorTab = 'library' | 'editor' | 'settings' | 'print'

interface CardStore {
  games: Game[]
  selectedGameId: string | null
  cards: Card[]
  selectedCardId: string | null
  editorTab: EditorTab

  // Game actions
  addGame: (name: string) => string
  updateGame: (id: string, patch: Partial<Pick<Game, 'name'>>) => void
  deleteGame: (id: string) => void
  selectGame: (id: string | null) => void

  // Faction actions
  addFaction: (gameId: string) => void
  updateFaction: (gameId: string, factionId: string, patch: Partial<Omit<Faction, 'id'>>) => void
  deleteFaction: (gameId: string, factionId: string) => void

  // Card actions
  addCard: () => string
  updateCard: (id: string, patch: Partial<Card>) => void
  duplicateCard: (id: string) => void
  deleteCard: (id: string) => void
  selectCard: (id: string | null) => void

  setEditorTab: (tab: EditorTab) => void

  // Helpers
  currentGame: () => Game | undefined
  currentCards: () => Card[]
  getFaction: (gameId: string, factionId: string) => Faction | undefined
}

export const useCardStore = create<CardStore>()(
  persist(
    (set, get) => ({
      games: [],
      selectedGameId: null,
      cards: [],
      selectedCardId: null,
      editorTab: 'library',

      // --- Game ---
      addGame: (name) => {
        const id = uuidv4()
        set((s) => ({
          games: [...s.games, { id, name, factions: [], createdAt: Date.now() }],
        }))
        return id
      },

      updateGame: (id, patch) =>
        set((s) => ({
          games: s.games.map((g) => (g.id === id ? { ...g, ...patch } : g)),
        })),

      deleteGame: (id) =>
        set((s) => ({
          games: s.games.filter((g) => g.id !== id),
          cards: s.cards.filter((c) => c.gameId !== id),
          selectedGameId: s.selectedGameId === id ? null : s.selectedGameId,
          selectedCardId: s.cards.find((c) => c.gameId === id && c.id === s.selectedCardId)
            ? null
            : s.selectedCardId,
        })),

      selectGame: (id) =>
        set({ selectedGameId: id, selectedCardId: null, editorTab: 'library' }),

      // --- Faction ---
      addFaction: (gameId) => {
        const id = uuidv4()
        set((s) => ({
          games: s.games.map((g) =>
            g.id === gameId
              ? { ...g, factions: [...g.factions, { ...DEFAULT_FACTION, id }] }
              : g
          ),
        }))
      },

      updateFaction: (gameId, factionId, patch) =>
        set((s) => ({
          games: s.games.map((g) =>
            g.id === gameId
              ? {
                  ...g,
                  factions: g.factions.map((f) =>
                    f.id === factionId ? { ...f, ...patch } : f
                  ),
                }
              : g
          ),
        })),

      deleteFaction: (gameId, factionId) =>
        set((s) => ({
          games: s.games.map((g) =>
            g.id === gameId
              ? { ...g, factions: g.factions.filter((f) => f.id !== factionId) }
              : g
          ),
          cards: s.cards.map((c) =>
            c.gameId === gameId && c.factionId === factionId
              ? { ...c, factionId: '' }
              : c
          ),
        })),

      // --- Card ---
      addCard: () => {
        const { selectedGameId } = get()
        if (!selectedGameId) return ''
        const id = uuidv4()
        set((s) => ({
          cards: [...s.cards, { ...DEFAULT_CARD, id, gameId: selectedGameId }],
        }))
        return id
      },

      updateCard: (id, patch) =>
        set((s) => ({
          cards: s.cards.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        })),

      duplicateCard: (id) => {
        const card = get().cards.find((c) => c.id === id)
        if (!card) return
        const newId = uuidv4()
        set((s) => ({
          cards: [...s.cards, { ...card, id: newId, name: card.name + ' (copy)' }],
        }))
      },

      deleteCard: (id) =>
        set((s) => ({
          cards: s.cards.filter((c) => c.id !== id),
          selectedCardId: s.selectedCardId === id ? null : s.selectedCardId,
        })),

      selectCard: (id) => set({ selectedCardId: id }),

      setEditorTab: (tab) => set({ editorTab: tab }),

      // --- Helpers ---
      currentGame: () => {
        const { games, selectedGameId } = get()
        return games.find((g) => g.id === selectedGameId)
      },

      currentCards: () => {
        const { cards, selectedGameId } = get()
        return cards.filter((c) => c.gameId === selectedGameId)
      },

      getFaction: (gameId, factionId) => {
        const game = get().games.find((g) => g.id === gameId)
        return game?.factions.find((f) => f.id === factionId)
      },
    }),
    { name: 'card-designer-store-v2' }
  )
)
