import { lazy, Suspense, useEffect, useState } from 'react'

const Terminal = lazy(() => import('./Terminal'))
const CommandPalette = lazy(() => import('./CommandPalette'))

export const isTyping = (e) => e.target instanceof Element && !!e.target.closest('input, textarea, select, [contenteditable="true"]')

// The terminal (/) and search (Ctrl/Cmd K) are only downloaded the first time
// someone asks for them. Once loaded they handle their own shortcuts.
export default function KeyboardTools() {
  const [loaded, setLoaded] = useState({ terminal: false, palette: false })

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '/' && !loaded.terminal && !isTyping(e)) {
        e.preventDefault()
        setLoaded((l) => ({ ...l, terminal: true }))
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && !loaded.palette) {
        e.preventDefault()
        setLoaded((l) => ({ ...l, palette: true }))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [loaded])

  return (
    <>
      <Suspense fallback={null}>
        {loaded.terminal && <Terminal />}
        {loaded.palette && <CommandPalette />}
      </Suspense>
      {/* Shortcuts need a keyboard and hover, so the hint is desktop-only. */}
      <div className="hidden 2xl:block fixed bottom-4 right-4 z-50 text-xs text-gray-500 font-mono pointer-events-none text-right">
        <div>Press / for terminal</div>
        <div>⌘/Ctrl K to search</div>
      </div>
    </>
  )
}
