import { useState } from 'react'
import { useCardStore } from './store/useCardStore'
import GameSelector from './components/GameSelector'
import CardLibrary from './components/CardLibrary'
import CardEditor from './components/CardEditor'
import GameSettings from './components/GameSettings'
import PrintExport from './components/PrintExport'

const TABS = [
  { key: 'library',  label: 'Library' },
  { key: 'editor',   label: 'Editor' },
  { key: 'settings', label: 'Settings' },
  { key: 'print',    label: 'Print' },
] as const

export default function App() {
  const { selectedGameId, editorTab, setEditorTab, selectGame, currentGame } = useCardStore()
  const [gameMenuOpen, setGameMenuOpen] = useState(false)
  const game = currentGame()

  return (
    <div className="flex flex-col h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="flex items-center gap-4 px-5 py-2.5 bg-gray-900 border-b border-gray-800 shrink-0">
        {/* Logo */}
        <div className="flex items-center gap-2 mr-1">
          <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center text-sm font-bold">C</div>
          <span className="font-semibold text-white tracking-tight text-sm">Card Designer</span>
        </div>

        {selectedGameId && game ? (
          <>
            {/* Separator */}
            <span className="text-gray-700 text-lg select-none">›</span>

            {/* Game selector button */}
            <div className="relative">
              <button
                onClick={() => setGameMenuOpen((o) => !o)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors text-sm"
              >
                <div className="flex gap-1">
                  {game.factions.slice(0, 4).map((f) => (
                    <div key={f.id} className="w-2.5 h-2.5 rounded-full" style={{ background: f.color }} />
                  ))}
                </div>
                <span className="text-white font-medium">{game.name}</span>
                <span className="text-gray-500 text-xs">▾</span>
              </button>

              {gameMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setGameMenuOpen(false)} />
                  <div className="absolute z-50 top-full mt-1 left-0 bg-gray-800 border border-gray-700 rounded-xl shadow-2xl py-1 min-w-40">
                    <button
                      onClick={() => { selectGame(null); setGameMenuOpen(false) }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition-colors"
                    >
                      ← All Games
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Tabs */}
            <nav className="flex gap-0.5 ml-2">
              {TABS.map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setEditorTab(key)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    editorTab === key
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  {label}
                </button>
              ))}
            </nav>
          </>
        ) : null}
      </header>

      {/* Main */}
      <main className="flex-1 overflow-hidden">
        {!selectedGameId ? (
          <GameSelector />
        ) : (
          <>
            {editorTab === 'library'  && <CardLibrary />}
            {editorTab === 'editor'   && <CardEditor />}
            {editorTab === 'settings' && <GameSettings />}
            {editorTab === 'print'    && <PrintExport />}
          </>
        )}
      </main>
    </div>
  )
}
