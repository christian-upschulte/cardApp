import { useCardStore } from '../store/useCardStore'
import SymbolPicker, { SymbolIcon } from './SymbolPicker'

const COLOR_PRESETS = [
  '#ef4444', '#f97316', '#eab308', '#22c55e',
  '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899',
  '#14b8a6', '#84cc16', '#f43f5e', '#6366f1',
]

export default function GameSettings() {
  const { currentGame, updateGame, addFaction, updateFaction, deleteFaction } = useCardStore()
  const game = currentGame()

  if (!game) return null

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex-1 overflow-y-auto p-6 max-w-2xl mx-auto w-full">
        {/* Game name */}
        <section className="mb-8">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Game Name</h2>
          <input
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-lg font-semibold focus:outline-none focus:border-blue-500"
            value={game.name}
            onChange={(e) => updateGame(game.id, { name: e.target.value })}
          />
        </section>

        {/* Factions */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400">Factions / Colors</h2>
              <p className="text-gray-600 text-xs mt-0.5">Each faction defines a color identity for cards in this game</p>
            </div>
            <button
              onClick={() => addFaction(game.id)}
              disabled={game.factions.length >= 8}
              className="text-sm bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 text-white px-3 py-1.5 rounded-lg transition-colors"
            >
              + Add Faction
            </button>
          </div>

          {game.factions.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed border-gray-800 rounded-xl">
              <p className="text-gray-500">No factions yet</p>
              <p className="text-gray-600 text-sm mt-1">Factions give cards a color identity and symbol</p>
              <button
                onClick={() => addFaction(game.id)}
                className="mt-4 text-sm text-blue-400 hover:text-blue-300 transition-colors"
              >
                + Add your first faction
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {game.factions.map((faction) => (
                <div
                  key={faction.id}
                  className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex flex-col gap-4"
                >
                  {/* Top row: color preview + name + delete */}
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center border-2 border-white/10"
                      style={{ background: faction.color }}
                    >
                      <SymbolIcon
                        symbolId={faction.symbolId}
                        customUrl={faction.customSymbolUrl}
                        color="#fff"
                        size={20}
                      />
                    </div>
                    <input
                      className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm font-medium focus:outline-none focus:border-blue-500"
                      value={faction.name}
                      placeholder="Faction name"
                      onChange={(e) =>
                        updateFaction(game.id, faction.id, { name: e.target.value })
                      }
                    />
                    <button
                      onClick={() => {
                        if (confirm(`Remove faction "${faction.name}"?`)) {
                          deleteFaction(game.id, faction.id)
                        }
                      }}
                      className="text-gray-600 hover:text-red-400 transition-colors text-lg leading-none px-1"
                      title="Remove faction"
                    >
                      ×
                    </button>
                  </div>

                  {/* Color picker */}
                  <div>
                    <p className="text-xs text-gray-500 mb-2">Color</p>
                    <div className="flex gap-2 flex-wrap items-center">
                      {COLOR_PRESETS.map((c) => (
                        <button
                          key={c}
                          onClick={() => updateFaction(game.id, faction.id, { color: c })}
                          style={{ background: c }}
                          className={`w-6 h-6 rounded-full border-2 transition-all ${
                            faction.color === c ? 'border-white scale-110' : 'border-transparent'
                          }`}
                        />
                      ))}
                      <input
                        type="color"
                        value={faction.color}
                        onChange={(e) =>
                          updateFaction(game.id, faction.id, { color: e.target.value })
                        }
                        className="w-6 h-6 rounded cursor-pointer bg-transparent border-0 p-0"
                        title="Custom color"
                      />
                    </div>
                  </div>

                  {/* Symbol picker */}
                  <div>
                    <p className="text-xs text-gray-500 mb-2">Symbol</p>
                    <SymbolPicker
                      value={faction.symbolId}
                      customUrl={faction.customSymbolUrl}
                      color={faction.color}
                      onSelect={(symbolId, customUrl) =>
                        updateFaction(game.id, faction.id, { symbolId, customSymbolUrl: customUrl })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
