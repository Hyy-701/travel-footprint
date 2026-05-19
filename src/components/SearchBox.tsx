import { useState, useEffect, useRef } from 'react'

interface SearchResult {
  lat: number
  lng: number
  displayName: string
}

interface Props {
  onSelect: (result: SearchResult) => void
}

export default function SearchBox({ onSelect }: Props) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [searching, setSearching] = useState(false)
  const [open, setOpen] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      setOpen(false)
      return
    }

    setSearching(true)
    if (timerRef.current) clearTimeout(timerRef.current)

    timerRef.current = setTimeout(async () => {
      try {
        const q = encodeURIComponent(query.trim())
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${q}&format=json&limit=5`
        )
        const data = await res.json()
        setResults(
          data.map((item: { lat: string; lon: string; display_name: string }) => ({
            lat: parseFloat(item.lat),
            lng: parseFloat(item.lon),
            displayName: item.display_name,
          }))
        )
        setOpen(true)
      } catch {
        setResults([])
      }
      setSearching(false)
    }, 400)

    return () => { if (timerRef.current) clearTimeout(timerRef.current) }
  }, [query])

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const handleSelect = (result: SearchResult) => {
    onSelect(result)
    setQuery(result.displayName)
    setOpen(false)
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <input
        type="text"
        value={query}
        onChange={e => setQuery(e.target.value)}
        onFocus={() => results.length > 0 && setOpen(true)}
        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-400 bg-white"
        placeholder="搜索地名..."
      />
      {searching && (
        <span className="absolute right-3 top-2.5 text-gray-400 text-xs">搜索中...</span>
      )}
      {open && results.length > 0 && (
        <ul className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-[1000] max-h-64 overflow-y-auto">
          {results.map((r, i) => (
            <li
              key={i}
              onClick={() => handleSelect(r)}
              className="px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 cursor-pointer border-b border-gray-50 last:border-0"
            >
              {r.displayName}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
