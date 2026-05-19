import { useState } from 'react'
import ImageUpload from './ImageUpload'
import type { TravelInput } from '../hooks/useTravels'

interface Props {
  initial?: TravelInput & { id?: number }
  onSave: (input: TravelInput) => Promise<void>
  onCancel: () => void
}

export default function TravelForm({ initial, onSave, onCancel }: Props) {
  const [placeName, setPlaceName] = useState(initial?.place_name ?? '')
  const [lat, setLat] = useState(initial?.lat ?? 0)
  const [lng, setLng] = useState(initial?.lng ?? 0)
  const [visitDate, setVisitDate] = useState(initial?.visit_date ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [photos, setPhotos] = useState<string[]>(initial?.photos ?? [])
  const [saving, setSaving] = useState(false)
  const [locating, setLocating] = useState(false)
  const [error, setError] = useState('')

  const handleLocate = async () => {
    if (!placeName.trim()) return
    setLocating(true)
    setError('')

    try {
      const q = encodeURIComponent(placeName.trim())
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${q}&format=json&limit=1`
      )
      const results = await res.json()
      if (results.length === 0) {
        setError('未找到该地点，请尝试更具体的地名')
      } else {
        setLat(parseFloat(results[0].lat))
        setLng(parseFloat(results[0].lon))
        setError('')
      }
    } catch {
      setError('地理编码请求失败，请重试')
    }
    setLocating(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!placeName.trim() || !visitDate) return
    if (lat === 0 && lng === 0) {
      setError('请先点击"定位"按钮获取地理位置')
      return
    }

    setSaving(true)
    setError('')
    try {
      await onSave({
        place_name: placeName.trim(),
        lat,
        lng,
        description,
        visit_date: visitDate,
        photos,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : '保存失败')
    }
    setSaving(false)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      <h3 className="text-lg font-bold text-gray-800 mb-4">
        {initial ? '编辑旅行记录' : '添加旅行记录'}
      </h3>

      {error && (
        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-md mb-4">{error}</div>
      )}

      <div className="flex gap-2 mb-4">
        <div className="flex-1">
          <label className="block text-sm text-gray-600 mb-1">地点名称</label>
          <input
            type="text"
            value={placeName}
            onChange={e => setPlaceName(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-400"
            placeholder="例如：东京塔"
          />
        </div>
        <div className="flex items-end">
          <button
            type="button"
            onClick={handleLocate}
            disabled={locating || !placeName.trim()}
            className="bg-primary-100 text-primary-700 px-4 py-2 rounded-md hover:bg-primary-200 transition-colors disabled:opacity-50 cursor-pointer text-sm"
          >
            {locating ? '定位中...' : '📍 定位'}
          </button>
        </div>
      </div>

      {lat !== 0 && lng !== 0 && (
        <p className="text-xs text-gray-400 mb-4">坐标：{lat.toFixed(4)}, {lng.toFixed(4)}</p>
      )}

      <label className="block text-sm text-gray-600 mb-1">旅行日期</label>
      <input
        type="date"
        value={visitDate}
        onChange={e => setVisitDate(e.target.value)}
        required
        className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-primary-400"
      />

      <label className="block text-sm text-gray-600 mb-1">描述</label>
      <textarea
        value={description}
        onChange={e => setDescription(e.target.value)}
        rows={3}
        className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-primary-400 resize-none"
        placeholder="记录下你在这里的回忆..."
      />

      <label className="block text-sm text-gray-600 mb-1">照片</label>
      <ImageUpload photos={photos} onChange={setPhotos} />

      <div className="flex gap-3 mt-6">
        <button
          type="submit"
          disabled={saving}
          className="bg-primary-500 text-white px-6 py-2 rounded-md hover:bg-primary-600 transition-colors disabled:opacity-50 cursor-pointer"
        >
          {saving ? '保存中...' : '保存'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="text-gray-500 px-6 py-2 rounded-md hover:bg-gray-100 transition-colors cursor-pointer"
        >
          取消
        </button>
      </div>
    </form>
  )
}
