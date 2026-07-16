import { useState, useRef, useCallback } from 'react'
import { useCardStore } from '../store/useCardStore'
import CardPreview from './CardPreview'
import { captureCardElement, exportToPDF, PAGE_LAYOUTS } from '../utils/printUtils'
import type { PageSize } from '../utils/printUtils'

export default function PrintExport() {
  const { currentCards, getFaction } = useCardStore()
  const cards = currentCards()
  const [pageSize, setPageSize] = useState<PageSize>('8.5x11')
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [exporting, setExporting] = useState(false)
  const [progress, setProgress] = useState('')
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({})

  const getQty = (id: string) => quantities[id] ?? 0
  const setQty = (id: string, val: number) =>
    setQuantities((q) => ({ ...q, [id]: Math.max(0, Math.min(9, val)) }))

  const totalCards = Object.values(quantities).reduce((a, b) => a + b, 0)
  const layout = PAGE_LAYOUTS[pageSize]
  const perPage = layout.cols * layout.rows
  const sheets = Math.ceil(totalCards / perPage)

  const handleExport = useCallback(async () => {
    if (totalCards === 0) return
    setExporting(true)
    try {
      const dataUrls: string[] = []
      const cardList = cards.flatMap((card) => {
        const qty = getQty(card.id)
        return Array(qty).fill(card)
      })

      for (let i = 0; i < cardList.length; i++) {
        const card = cardList[i]
        setProgress(`Rendering card ${i + 1} of ${cardList.length}…`)
        const el = cardRefs.current[card.id]
        if (!el) continue
        const url = await captureCardElement(el)
        dataUrls.push(url)
      }

      setProgress('Building PDF…')
      await exportToPDF(dataUrls, pageSize)
      setProgress('')
    } finally {
      setExporting(false)
    }
  }, [cards, quantities, pageSize, totalCards])

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Controls */}
      <div className="px-6 py-4 border-b border-gray-800 flex flex-wrap gap-6 items-start">
        <div>
          <label className="text-xs text-gray-400 uppercase tracking-widest block mb-2">Page Size</label>
          <div className="flex gap-2">
            {(Object.entries(PAGE_LAYOUTS) as [PageSize, typeof PAGE_LAYOUTS[PageSize]][]).map(([key, layout]) => (
              <button
                key={key}
                onClick={() => setPageSize(key)}
                className={`text-sm px-4 py-2 rounded-lg border transition-colors ${
                  pageSize === key
                    ? 'border-blue-500 bg-blue-900/30 text-blue-300'
                    : 'border-gray-700 text-gray-400 hover:border-gray-500'
                }`}
              >
                {layout.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 flex items-end justify-end gap-4">
          <div className="text-right">
            <p className="text-sm text-gray-400">
              <span className="text-white font-medium">{totalCards}</span> cards selected
              {sheets > 0 && (
                <> · <span className="text-white font-medium">{sheets}</span> sheet{sheets !== 1 ? 's' : ''}</>
              )}
            </p>
            {progress && <p className="text-xs text-blue-400 mt-1">{progress}</p>}
          </div>
          <button
            onClick={handleExport}
            disabled={totalCards === 0 || exporting}
            className="bg-green-600 hover:bg-green-500 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed text-white font-medium px-5 py-2 rounded-lg transition-colors"
          >
            {exporting ? 'Exporting…' : 'Export PDF'}
          </button>
        </div>
      </div>

      {/* Card selection grid */}
      <div className="flex-1 overflow-y-auto p-6">
        {cards.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-500">
            No cards in your library yet. Create some in the Editor first.
          </div>
        ) : (
          <div className="grid gap-6" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))' }}>
            {cards.map((card) => {
              const qty = getQty(card.id)
              return (
                <div
                  key={card.id}
                  className={`flex flex-col items-center gap-3 p-3 rounded-xl border transition-all ${
                    qty > 0 ? 'border-blue-500 bg-blue-900/20' : 'border-gray-800 bg-gray-900/30'
                  }`}
                >
                  <CardPreview card={card} faction={getFaction(card.gameId, card.factionId)} scale={0.3} ref={(el) => { cardRefs.current[card.id] = el }} />
                  <p className="text-xs text-gray-300 truncate w-full text-center">{card.name}</p>

                  {/* Quantity control */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setQty(card.id, qty - 1)}
                      disabled={qty === 0}
                      className="w-7 h-7 bg-gray-700 hover:bg-gray-600 disabled:opacity-30 rounded text-white font-medium transition-colors"
                    >
                      −
                    </button>
                    <span className="text-white font-medium w-5 text-center text-sm">{qty}</span>
                    <button
                      onClick={() => setQty(card.id, qty + 1)}
                      disabled={qty >= 9}
                      className="w-7 h-7 bg-gray-700 hover:bg-gray-600 disabled:opacity-30 rounded text-white font-medium transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Hidden high-res render targets for PDF capture */}
      <div style={{ position: 'fixed', left: -9999, top: -9999, pointerEvents: 'none', opacity: 0 }}>
        {cards.map((card) => (
          <CardPreview
            key={card.id}
            card={card}
            faction={getFaction(card.gameId, card.factionId)}
            scale={1}
            ref={(el) => { cardRefs.current[card.id] = el }}
          />
        ))}
      </div>
    </div>
  )
}
