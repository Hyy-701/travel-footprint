import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import MapView from '../components/MapView'
import PlaceDetail from '../components/PlaceDetail'
import SearchBox from '../components/SearchBox'
import type { TravelRecord } from '../hooks/useTravels'

export default function Home() {
  const [records, setRecords] = useState<TravelRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<TravelRecord | null>(null)
  const [flyTo, setFlyTo] = useState<{ lat: number; lng: number } | null>(null)

  useEffect(() => {
    supabase
      .from('travel_records')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setRecords(data ?? [])
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="h-[calc(100vh-3.5rem)] flex items-center justify-center bg-primary-50">
        <p className="text-gray-400">加载地图中...</p>
      </div>
    )
  }

  return (
    <div className="h-[calc(100vh-3.5rem)] relative">
      <MapView
        records={records}
        center={[20, 0]}
        flyTo={flyTo}
        onSelect={setSelected}
      />

      <div className="absolute top-4 left-4 z-[500]">
        <SearchBox
          onSelect={(result) => setFlyTo({ lat: result.lat, lng: result.lng })}
        />
      </div>

      {records.length === 0 && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur rounded-xl p-6 shadow-lg text-center pointer-events-none">
          <p className="text-gray-500 text-lg">世界地图已就绪</p>
          <p className="text-gray-400 text-sm mt-1">添加你的第一条旅行记录，点亮地图吧</p>
        </div>
      )}

      {selected && (
        <>
          <div
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setSelected(null)}
          />
          <PlaceDetail
            record={selected}
            onClose={() => setSelected(null)}
          />
        </>
      )}
    </div>
  )
}
