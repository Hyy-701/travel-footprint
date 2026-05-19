import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

interface CommentRow {
  id: number
  content: string
  created_at: string
  user_id: string
  profiles: { username: string } | { username: string }[] | null
}

function getUsername(comment: CommentRow): string {
  if (!comment.profiles) return '匿名用户'
  if (Array.isArray(comment.profiles)) return comment.profiles[0]?.username ?? '匿名用户'
  return comment.profiles.username
}

export default function CommentList({ recordId, refreshKey }: { recordId: number; refreshKey: number }) {
  const [comments, setComments] = useState<CommentRow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    supabase
      .from('comments')
      .select('id, content, created_at, user_id, profiles(username)')
      .eq('travel_record_id', recordId)
      .order('created_at', { ascending: true })
      .then(({ data }) => {
        setComments(data ?? [])
        setLoading(false)
      })
  }, [recordId, refreshKey])

  if (loading) {
    return <p className="text-sm text-gray-400">加载评论中...</p>
  }

  if (comments.length === 0) {
    return <p className="text-sm text-gray-400">暂无评论，来写第一条吧</p>
  }

  return (
    <div className="space-y-3">
      {comments.map(comment => (
        <div key={comment.id} className="bg-gray-50 rounded-lg p-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-gray-700">
              {getUsername(comment)}
            </span>
            <span className="text-xs text-gray-400">
              {new Date(comment.created_at).toLocaleDateString('zh-CN')}
            </span>
          </div>
          <p className="text-sm text-gray-600">{comment.content}</p>
        </div>
      ))}
    </div>
  )
}
