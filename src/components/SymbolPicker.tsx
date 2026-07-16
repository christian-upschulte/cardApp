import { useRef, useState } from 'react'
import { SYMBOL_LIBRARY, SYMBOL_IDS } from '../types/symbols'

interface Props {
  value: string
  customUrl?: string
  color?: string
  onSelect: (symbolId: string, customUrl?: string) => void
  size?: number
}

export function SymbolIcon({
  symbolId,
  customUrl,
  color = 'currentColor',
  size = 24,
}: {
  symbolId: string
  customUrl?: string
  color?: string
  size?: number
}) {
  if (symbolId === 'custom' && customUrl) {
    return <img src={customUrl} width={size} height={size} style={{ objectFit: 'contain' }} alt="custom" />
  }
  const def = SYMBOL_LIBRARY[symbolId]
  if (!def) return <span style={{ fontSize: size * 0.6, opacity: 0.4 }}>?</span>
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      dangerouslySetInnerHTML={{ __html: def.svg }}
    />
  )
}

export default function SymbolPicker({ value, customUrl, color = '#374151', onSelect, size = 20 }: Props) {
  const [open, setOpen] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleCustomUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    onSelect('custom', url)
    setOpen(false)
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-lg px-2 py-1.5 transition-colors"
        title="Choose symbol"
      >
        <SymbolIcon symbolId={value} customUrl={customUrl} color={color} size={size} />
        <span className="text-xs text-gray-400">
          {value === 'custom' ? 'Custom' : (SYMBOL_LIBRARY[value]?.name ?? 'Symbol')}
        </span>
        <span className="text-gray-500 text-xs">▾</span>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute z-50 top-full mt-1 left-0 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl p-3 w-64">
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Choose Symbol</p>
            <div className="grid grid-cols-6 gap-1 mb-2">
              {SYMBOL_IDS.map((id) => (
                <button
                  key={id}
                  type="button"
                  title={SYMBOL_LIBRARY[id].name}
                  onClick={() => { onSelect(id); setOpen(false) }}
                  className={`p-1.5 rounded-lg flex items-center justify-center transition-colors ${
                    value === id ? 'bg-blue-600' : 'hover:bg-gray-700'
                  }`}
                >
                  <SymbolIcon symbolId={id} color={value === id ? '#fff' : '#9ca3af'} size={18} />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="w-full text-xs text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-lg py-1.5 transition-colors"
            >
              Upload custom image
            </button>
            <input ref={fileRef} type="file" accept="image/*,image/svg+xml" className="hidden" onChange={handleCustomUpload} />
          </div>
        </>
      )}
    </div>
  )
}
