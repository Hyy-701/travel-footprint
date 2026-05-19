import { useState } from 'react'
import type { TravelRecord } from '../hooks/useTravels'
import CommentList from './CommentList'
import CommentForm from './CommentForm'

interface Props {
  record: TravelRecord
  onClose: () => void
}

export default function PlaceDetail({ record, onClose }: Props) {
  const [refreshKey, setRefreshKey] = useState(0)

  return (
    <div className="fixed inset-y-0 right-0 w-full md:max-w-md bg-white shadow-xl z-50 flex flex-col animate-slide-in">
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <h2 className="text-lg font-bold text-gray-800">{record.place_name}</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 text-xl leading-none cursor-pointer"
        >
          x
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <p className="text-sm text-primary-600 mb-4">{record.visit_date}</p>

        {record.description && (
          <p className="text-sm text-gray-600 mb-4 leading-relaxed">{record.description}</p>
        )}

        {record.photos.length > 0 && (
          <div className="grid grid-cols-2 gap-2 mb-6">
            {record.photos.map((url, i) => (
              <img
                key={i}
                src={url}
                alt=""
                className="w-full aspect-square object-cover rounded-lg"
              />
            ))}
          </div>
        )}

        <div className="border-t border-gray-100 pt-4">
          <h3 className="text-sm font-bold text-gray-700 mb-3">评论</h3>
          <div className="mb-3">
            <CommentForm
              recordId={record.id}
              onComment={() => setRefreshKey(k => k + 1)}
            />
          </div>
          <CommentList recordId={record.id} refreshKey={refreshKey} />
        </div>
      </div>
    </div>
  )
}
