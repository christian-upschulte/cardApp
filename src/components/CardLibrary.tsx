import { useCardStore } from '../store/useCardStore'
import CardPreview from './CardPreview'

export default function CardLibrary() {
  const { currentCards, currentGame, addCard, duplicateCard, deleteCard, selectCard, setEditorTab, getFaction } = useCardStore()

  const cards = currentCards()
  const game = currentGame()

  const handleNewCard = () => {
    const id = addCard()
    if (id) {
      selectCard(id)
      setEditorTab('editor')
    }
  }

  const handleEdit = (id: string) => {
    selectCard(id)
    setEditorTab('editor')
  }

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-gray-800">
        <div className="flex items-center gap-3">
          {game && (
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                {game.factions.map((f) => (
                  <div
                    key={f.id}
                    className="w-3 h-3 rounded-full"
                    style={{ background: f.color }}
                    title={f.name}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-400">{game.name}</span>
            </div>
          )}
          <span className="text-sm text-gray-600">
            {cards.length === 0 ? 'No cards yet' : `${cards.length} card${cards.length !== 1 ? 's' : ''}`}
          </span>
        </div>
        <button
          onClick={handleNewCard}
          className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
        >
          <span className="text-lg leading-none">+</span> New Card
        </button>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-6">
        {cards.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
            <div className="text-5xl opacity-20">🃏</div>
            <p className="text-gray-500">No cards in this game yet</p>
            {game && game.factions.length === 0 && (
              <p className="text-gray-600 text-sm">
                Tip:{' '}
                <button
                  className="text-blue-400 hover:text-blue-300 underline"
                  onClick={() => setEditorTab('settings')}
                >
                  add factions in Settings
                </button>{' '}
                first to give cards a color identity
              </p>
            )}
            <button
              onClick={handleNewCard}
              className="mt-2 bg-blue-600 hover:bg-blue-500 text-white font-medium px-5 py-2.5 rounded-xl transition-colors"
            >
              Create First Card
            </button>
          </div>
        ) : (
          <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))' }}>
            {cards.map((card) => {
              const faction = getFaction(card.gameId, card.factionId)
              return (
                <div
                  key={card.id}
                  className="group relative flex flex-col items-center gap-2 cursor-pointer rounded-xl p-2 transition-all hover:bg-gray-800/50"
                  onClick={() => handleEdit(card.id)}
                >
                  <CardPreview card={card} faction={faction} scale={0.26} />

                  <div className="flex items-center gap-1.5 w-full px-1">
                    {faction && (
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: faction.color }} />
                    )}
                    <p className="text-xs text-gray-300 truncate">{card.name}</p>
                  </div>

                  {/* Hover actions */}
                  <div
                    className="absolute top-1 right-1 hidden group-hover:flex gap-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      title="Duplicate"
                      onClick={() => duplicateCard(card.id)}
                      className="w-6 h-6 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded text-xs flex items-center justify-center"
                    >
                      ⧉
                    </button>
                    <button
                      title="Delete"
                      onClick={() => { if (confirm(`Delete "${card.name}"?`)) deleteCard(card.id) }}
                      className="w-6 h-6 bg-gray-700 hover:bg-red-700 text-gray-300 hover:text-white rounded text-xs flex items-center justify-center"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
