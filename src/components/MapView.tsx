import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import type { TravelRecord } from '../hooks/useTravels'

function FlyTo({ lat, lng, zoom }: { lat: number; lng: number; zoom: number }) {
  const map = useMap()

  useEffect(() => {
    if (lat && lng) {
      map.flyTo([lat, lng], zoom, { duration: 1.5 })
    }
  }, [lat, lng, zoom, map])

  return null
}

function MapCenter({ center }: { center: [number, number] }) {
  const map = useMap()
  map.setView(center, map.getZoom())
  return null
}

interface Props {
  records: TravelRecord[]
  center: [number, number]
  flyTo?: { lat: number; lng: number } | null
  onSelect: (record: TravelRecord) => void
}

export default function MapView({ records, center, flyTo, onSelect }: Props) {
  return (
    <MapContainer
      center={center}
      zoom={3}
      scrollWheelZoom={true}
      className="w-full h-full rounded-lg z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapCenter center={center} />
      {flyTo && <FlyTo lat={flyTo.lat} lng={flyTo.lng} zoom={14} />}
      {records.map(record => (
        <Marker
          key={record.id}
          position={[record.lat, record.lng]}
          eventHandlers={{ click: () => onSelect(record) }}
        >
          <Popup>
            <div className="min-w-[160px]">
              <h3 className="font-bold text-sm text-gray-800">{record.place_name}</h3>
              <p className="text-xs text-gray-400">{record.visit_date}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
