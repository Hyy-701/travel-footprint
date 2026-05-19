import { useAuth } from '../hooks/useAuth'
import { Navigate } from 'react-router-dom'

export default function MyTravels() {
  const { user, loading } = useAuth()

  if (loading) return <div className="p-8 text-center text-gray-400">加载中...</div>
  if (!user) return <Navigate to="/login" />

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">我的足迹</h2>
      <p className="text-gray-500">旅行记录管理功能即将上线。</p>
    </div>
  )
}
