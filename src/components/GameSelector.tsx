import { useState } from 'react'
import { useCardStore } from '../store/useCardStore'
import { SymbolIcon } from './SymbolPicker'

export default function GameSelector() {
  const { games, addGame, deleteGame, selectGame, cards } = useCardStore()
  const [newName, setNewName] = useState('')
  const [creating, setCreating] = useState(false)

  const handleCreate = () => {
    const name = newName.trim() || 'Untitled Game'
    const id = addGame(name)
    setNewName('')
    setCreating(false)
    selectGame(id)
  }

  const cardCountForGame = (gameId: string) => cards.filter((c) => c.gameId === gameId).length

  return (
    <div className="flex flex-col items-center justify-start min-h-full px-8 py-12">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">My Games</h1>
            <p className="text-gray-400 text-sm mt-1">Select a game to continue designing, or create a new one</p>
          </div>
          <button
            onClick={() => setCreating(true)}
            className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-5 py-2.5 rounded-xl transition-colors flex items-center gap-2"
          >
            <span className="text-xl leading-none">+</span> New Game
          </button>
        </div>

        {/* Create form */}
        {creating && (
          <div className="mb-6 bg-gray-800 border border-gray-700 rounded-xl p-4 flex gap-3 items-center">
            <input
              autoFocus
              className="flex-1 bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
              placeholder="Game name…"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCreate()
                if (e.key === 'Escape') setCreating(false)
              }}
            />
            <button
              onClick={handleCreate}
              className="bg-blue-600 hover:bg-blue-500 text-white text-sm px-4 py-2 rounded-lg transition-colors"
            >
              Create
            </button>
            <button
              onClick={() => setCreating(false)}
              className="text-gray-400 hover:text-white text-sm px-3 py-2 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        )}

        {/* Games grid */}
        {games.length === 0 && !creating ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-6xl mb-4 opacity-20">🎮</div>
            <p className="text-gray-400 text-lg">No games yet</p>
            <p className="text-gray-600 text-sm mt-1">Click "New Game" to start designing your first card game</p>
            <button
              onClick={() => setCreating(true)}
              className="mt-6 bg-blue-600 hover:bg-blue-500 text-white font-medium px-6 py-3 rounded-xl transition-colors"
            >
              Create First Game
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {games.map((game) => {
              const count = cardCountForGame(game.id)
              return (
                <div
                  key={game.id}
                  onClick={() => selectGame(game.id)}
                  className="group relative bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-gray-600 rounded-xl p-5 cursor-pointer transition-all"
                >
                  {/* Faction color swatches */}
                  <div className="flex gap-1.5 mb-4 flex-wrap">
                    {game.factions.length === 0 ? (
                      <span className="text-xs text-gray-600">No factions yet</span>
                    ) : (
                      game.factions.map((f) => (
                        <div key={f.id} className="flex items-center gap-1" title={f.name}>
                          <div
                            className="w-5 h-5 rounded-full border border-gray-700 flex items-center justify-center"
                            style={{ background: f.color }}
                          >
                            <SymbolIcon symbolId={f.symbolId} customUrl={f.customSymbolUrl} color="#fff" size={11} />
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  <h3 className="text-white font-semibold text-base mb-1">{game.name}</h3>
                  <p className="text-gray-500 text-xs">
                    {game.factions.length} faction{game.factions.length !== 1 ? 's' : ''} ·{' '}
                    {count} card{count !== 1 ? 's' : ''}
                  </p>

                  {/* Delete button */}
                  <button
                    className="absolute top-3 right-3 w-6 h-6 bg-gray-800 hover:bg-red-700 text-gray-500 hover:text-white rounded opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center text-xs"
                    onClick={(e) => {
                      e.stopPropagation()
                      if (confirm(`Delete "${game.name}" and all its cards?`)) deleteGame(game.id)
                    }}
                    title="Delete game"
                  >
                    ✕
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
