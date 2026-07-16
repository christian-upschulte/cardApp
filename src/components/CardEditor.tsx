import { useRef, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { Card, CardIcon, Rarity } from '../types/card'
import { useCardStore } from '../store/useCardStore'
import CardPreview from './CardPreview'
import SymbolPicker, { SymbolIcon } from './SymbolPicker'

const ART_COLOR_PRESETS = [
  '#d1d5db', '#bfdbfe', '#bbf7d0', '#fde68a',
  '#fecaca', '#e9d5ff', '#fed7aa', '#cffafe',
]

const ICON_POSITIONS: CardIcon['position'][] = ['top-left', 'top-right', 'bottom-left', 'bottom-right']
const ICON_SIZES: CardIcon['size'][] = ['sm', 'md', 'lg']

export default function CardEditor() {
  const { cards, selectedCardId, updateCard, currentGame, getFaction } = useCardStore()
  const card = cards.find((c) => c.id === selectedCardId)
  const game = currentGame()
  const fileRef = useRef<HTMLInputElement>(null)

  const faction = card ? getFaction(card.gameId, card.factionId) : undefined

  const patch = useCallback(
    (p: Partial<Card>) => { if (card) updateCard(card.id, p) },
    [card, updateCard]
  )

  const handleArtUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    patch({ artUrl: URL.createObjectURL(file) })
  }

  const updateStat = (index: number, field: 'label' | 'value', value: string) => {
    if (!card) return
    patch({ stats: card.stats.map((s, i) => (i === index ? { ...s, [field]: value } : s)) })
  }

  const addIcon = () => {
    if (!card || card.icons.length >= 4) return
    const usedPositions = new Set(card.icons.map((ic) => ic.position))
    const pos = ICON_POSITIONS.find((p) => !usedPositions.has(p)) ?? 'top-right'
    patch({
      icons: [
        ...card.icons,
        { id: uuidv4(), symbolId: 'star', position: pos, size: 'sm', color: faction?.color ?? '#374151' },
      ],
    })
  }

  const updateIcon = (id: string, p: Partial<CardIcon>) => {
    if (!card) return
    patch({ icons: card.icons.map((ic) => (ic.id === id ? { ...ic, ...p } : ic)) })
  }

  const removeIcon = (id: string) => {
    if (!card) return
    patch({ icons: card.icons.filter((ic) => ic.id !== id) })
  }

  if (!card) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500 text-lg">
        Select a card from the Library to edit it
      </div>
    )
  }

  return (
    <div className="flex gap-8 h-full overflow-hidden p-6">
      {/* Form */}
      <div className="flex-1 overflow-y-auto space-y-5 pr-2">

        <section>
          <h3 className="section-label">Identity</h3>
          <div className="space-y-3">
            <Field label="Card Name">
              <input className="field-input" value={card.name} onChange={(e) => patch({ name: e.target.value })} />
            </Field>

            {/* Faction */}
            <Field label="Faction">
              {game && game.factions.length > 0 ? (
                <div className="flex gap-2 flex-wrap">
                  <button
                    onClick={() => patch({ factionId: '' })}
                    className={`px-3 py-1.5 rounded-lg border text-sm transition-colors ${
                      !card.factionId
                        ? 'border-gray-400 bg-gray-700 text-white'
                        : 'border-gray-700 text-gray-500 hover:border-gray-500'
                    }`}
                  >
                    None
                  </button>
                  {game.factions.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => patch({ factionId: f.id })}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm transition-colors ${
                        card.factionId === f.id
                          ? 'text-white'
                          : 'border-gray-700 text-gray-400 hover:border-gray-500'
                      }`}
                      style={
                        card.factionId === f.id
                          ? { borderColor: f.color, background: f.color + '22', color: f.color }
                          : {}
                      }
                    >
                      <SymbolIcon symbolId={f.symbolId} customUrl={f.customSymbolUrl} color={card.factionId === f.id ? f.color : '#6b7280'} size={13} />
                      {f.name}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 text-xs">No factions defined. Add them in Game Settings.</p>
              )}
            </Field>

            <div className="flex gap-3">
              <Field label="Cost" className="w-20">
                <input className="field-input" value={card.cost} onChange={(e) => patch({ cost: e.target.value })} />
              </Field>
              <Field label="Rarity" className="flex-1">
                <select className="field-input" value={card.rarity} onChange={(e) => patch({ rarity: e.target.value as Rarity })}>
                  {(['common', 'uncommon', 'rare', 'legendary'] as Rarity[]).map((r) => (
                    <option key={r} value={r}>{r.charAt(0).toUpperCase() + r.slice(1)}</option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="flex gap-3">
              <Field label="Type" className="flex-1">
                <input className="field-input" value={card.type} onChange={(e) => patch({ type: e.target.value })} />
              </Field>
              <Field label="Subtype" className="flex-1">
                <input className="field-input" value={card.subtype} onChange={(e) => patch({ subtype: e.target.value })} />
              </Field>
            </div>

            <Field label="Set Number">
              <input className="field-input w-32" value={card.setNumber} onChange={(e) => patch({ setNumber: e.target.value })} />
            </Field>
          </div>
        </section>

        <section>
          <h3 className="section-label">Art</h3>
          <div className="space-y-3">
            <div className="flex gap-2 items-center">
              <button onClick={() => fileRef.current?.click()} className="btn-secondary">Upload Image</button>
              {card.artUrl && (
                <button onClick={() => patch({ artUrl: '' })} className="text-red-400 hover:text-red-300 text-sm transition-colors">Remove</button>
              )}
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleArtUpload} />
            </div>
            <Field label="Art Fill Color">
              <div className="flex gap-2 items-center flex-wrap">
                {ART_COLOR_PRESETS.map((c) => (
                  <button
                    key={c}
                    onClick={() => patch({ artColor: c })}
                    style={{ background: c }}
                    className={`w-6 h-6 rounded-full border-2 transition-all ${card.artColor === c ? 'border-gray-200 scale-110' : 'border-transparent'}`}
                  />
                ))}
                <input type="color" value={card.artColor} onChange={(e) => patch({ artColor: e.target.value })}
                  className="w-6 h-6 rounded cursor-pointer bg-transparent border-0 p-0" />
              </div>
            </Field>
          </div>
        </section>

        <section>
          <h3 className="section-label">Text</h3>
          <div className="space-y-3">
            <Field label="Description">
              <textarea className="field-input resize-none" rows={3} value={card.description}
                onChange={(e) => patch({ description: e.target.value })} />
            </Field>
            <Field label="Flavor Text">
              <textarea className="field-input resize-none" rows={2} value={card.flavorText}
                onChange={(e) => patch({ flavorText: e.target.value })} />
            </Field>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="section-label mb-0">Stats</h3>
            {card.stats.length < 3 && (
              <button onClick={() => patch({ stats: [...card.stats, { label: 'ATK', value: '0' }] })}
                className="text-xs text-blue-400 hover:text-blue-300 transition-colors">+ Add Stat</button>
            )}
          </div>
          <div className="space-y-2">
            {card.stats.map((stat, i) => (
              <div key={i} className="flex gap-2 items-center">
                <input className="field-input w-20" placeholder="Label" value={stat.label}
                  onChange={(e) => updateStat(i, 'label', e.target.value)} />
                <input className="field-input flex-1" placeholder="Value" value={stat.value}
                  onChange={(e) => updateStat(i, 'value', e.target.value)} />
                <button onClick={() => patch({ stats: card.stats.filter((_, j) => j !== i) })}
                  className="text-gray-500 hover:text-red-400 transition-colors text-lg leading-none">×</button>
              </div>
            ))}
            {card.stats.length === 0 && (
              <p className="text-gray-600 text-xs">No stats yet. Click "+ Add Stat" to add up to 3.</p>
            )}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="section-label mb-0">Icon Overlays</h3>
            {card.icons.length < 4 && (
              <button onClick={addIcon} className="text-xs text-blue-400 hover:text-blue-300 transition-colors">+ Add Icon</button>
            )}
          </div>
          <div className="space-y-3">
            {card.icons.map((icon) => (
              <div key={icon.id} className="bg-gray-800/50 rounded-lg p-3 space-y-2">
                <div className="flex items-center gap-2">
                  <SymbolPicker
                    value={icon.symbolId}
                    customUrl={icon.customUrl}
                    color={icon.color}
                    onSelect={(symbolId, customUrl) => updateIcon(icon.id, { symbolId, customUrl })}
                    size={16}
                  />
                  <select className="field-input flex-1 text-xs py-1" value={icon.position}
                    onChange={(e) => updateIcon(icon.id, { position: e.target.value as CardIcon['position'] })}>
                    {ICON_POSITIONS.map((p) => <option key={p} value={p}>{p}</option>)}
                  </select>
                  <select className="field-input w-16 text-xs py-1" value={icon.size}
                    onChange={(e) => updateIcon(icon.id, { size: e.target.value as CardIcon['size'] })}>
                    {ICON_SIZES.map((s) => <option key={s} value={s}>{s.toUpperCase()}</option>)}
                  </select>
                  <input type="color" value={icon.color} onChange={(e) => updateIcon(icon.id, { color: e.target.value })}
                    className="w-6 h-6 rounded cursor-pointer bg-transparent border-0 p-0" />
                  <button onClick={() => removeIcon(icon.id)}
                    className="text-gray-500 hover:text-red-400 transition-colors text-lg leading-none">×</button>
                </div>
              </div>
            ))}
            {card.icons.length === 0 && (
              <p className="text-gray-600 text-xs">No icons yet. Add up to 4 icon overlays to the card corners.</p>
            )}
          </div>
        </section>

      </div>

      {/* Preview */}
      <div className="flex-shrink-0 flex flex-col items-center gap-4">
        <p className="text-xs text-gray-500 uppercase tracking-widest">Live Preview</p>
        <CardPreview card={card} faction={faction} scale={0.52} />
        <div className="flex gap-2 items-center">
          {faction && (
            <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: faction.color + '22', color: faction.color, border: `1px solid ${faction.color}44` }}>
              {faction.name}
            </span>
          )}
          <p className="text-xs text-gray-600">2.5" × 3.5" at print</p>
        </div>
      </div>
    </div>
  )
}

function Field({ label, children, className = '' }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label className="block text-xs text-gray-400 mb-1">{label}</label>
      {children}
    </div>
  )
}
