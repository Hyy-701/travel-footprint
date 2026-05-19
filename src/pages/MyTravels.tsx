import { useAuth } from '../hooks/useAuth'

export default function MyTravels() {
  const { profile } = useAuth()

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        {profile?.username ?? '我'}的足迹
      </h2>
      <p className="text-gray-500">旅行记录管理功能即将上线。</p>
    </div>
  )
}
