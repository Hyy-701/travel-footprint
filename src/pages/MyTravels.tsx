import { useState } from 'react'
import { useTravels, type TravelRecord, type TravelInput } from '../hooks/useTravels'
import { useAuth } from '../hooks/useAuth'
import TravelForm from '../components/TravelForm'

export default function MyTravels() {
  const { profile } = useAuth()
  const { records, loading, addRecord, updateRecord, deleteRecord } = useTravels()
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<TravelRecord | null>(null)
  const [deleting, setDeleting] = useState<number | null>(null)

  const handleAdd = async (input: TravelInput) => {
    await addRecord(input)
    setShowForm(false)
  }

  const handleUpdate = async (input: TravelInput) => {
    if (!editing) return
    await updateRecord(editing.id, input)
    setEditing(null)
  }

  const handleDelete = async (id: number) => {
    await deleteRecord(id)
    setDeleting(null)
  }

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center">
        <p className="text-gray-400">加载中...</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          {profile?.username ?? '我'}的足迹
          <span className="text-base font-normal text-gray-400 ml-2">{records.length} 个地点</span>
        </h2>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="bg-primary-500 text-white px-4 py-2 rounded-md hover:bg-primary-600 transition-colors cursor-pointer"
          >
            + 添加足迹
          </button>
        )}
      </div>

      {showForm && (
        <div className="mb-6">
          <TravelForm
            onSave={handleAdd}
            onCancel={() => setShowForm(false)}
          />
        </div>
      )}

      {editing && (
        <div className="mb-6">
          <TravelForm
            initial={{
              place_name: editing.place_name,
              lat: editing.lat,
              lng: editing.lng,
              description: editing.description,
              visit_date: editing.visit_date,
              photos: editing.photos,
            }}
            onSave={handleUpdate}
            onCancel={() => setEditing(null)}
          />
        </div>
      )}

      {records.length === 0 && !showForm ? (
        <div className="text-center py-20">
          <p className="text-6xl mb-4">🗺️</p>
          <p className="text-gray-400 text-lg mb-4">还没有旅行记录</p>
          <button
            onClick={() => setShowForm(true)}
            className="bg-primary-500 text-white px-6 py-2 rounded-md hover:bg-primary-600 transition-colors cursor-pointer"
          >
            记录你的第一个足迹
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {records.map(record => (
            <div
              key={record.id}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">{record.place_name}</h3>
                  <p className="text-sm text-gray-400">{record.visit_date}</p>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => setEditing(record)}
                    className="text-xs text-gray-400 hover:text-primary-600 px-2 py-1 cursor-pointer"
                  >
                    编辑
                  </button>
                  <button
                    onClick={() => setDeleting(record.id)}
                    className="text-xs text-gray-400 hover:text-red-500 px-2 py-1 cursor-pointer"
                  >
                    删除
                  </button>
                </div>
              </div>

              {record.description && (
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{record.description}</p>
              )}

              {record.photos.length > 0 && (
                <div className="flex gap-1 overflow-hidden rounded-md">
                  {record.photos.slice(0, 3).map((url, i) => (
                    <img
                      key={i}
                      src={url}
                      alt=""
                      className="w-20 h-20 object-cover rounded"
                    />
                  ))}
                  {record.photos.length > 3 && (
                    <div className="w-20 h-20 bg-gray-100 rounded flex items-center justify-center text-sm text-gray-400">
                      +{record.photos.length - 3}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {deleting !== null && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 shadow-lg max-w-sm w-full mx-4">
            <h3 className="text-lg font-bold text-gray-800 mb-2">确认删除</h3>
            <p className="text-gray-500 text-sm mb-6">删除后无法恢复，确定要删除这条旅行记录吗？</p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setDeleting(null)}
                className="text-gray-500 px-4 py-2 rounded-md hover:bg-gray-100 transition-colors cursor-pointer"
              >
                取消
              </button>
              <button
                onClick={() => handleDelete(deleting)}
                className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors cursor-pointer"
              >
                删除
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
