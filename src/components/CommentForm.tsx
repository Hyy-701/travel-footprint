import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../hooks/useAuth'

export default function CommentForm({ recordId, onComment }: { recordId: number; onComment: () => void }) {
  const { user } = useAuth()
  const [content, setContent] = useState('')
  const [sending, setSending] = useState(false)

  if (!user) {
    return (
      <p className="text-sm text-gray-400">
        请先登录后再发表评论
      </p>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return

    setSending(true)
    await supabase.from('comments').insert({
      travel_record_id: recordId,
      user_id: user.id,
      content: content.trim(),
    })
    setContent('')
    setSending(false)
    onComment()
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={content}
        onChange={e => setContent(e.target.value)}
        required
        className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
        placeholder="写下你的评论..."
      />
      <button
        type="submit"
        disabled={sending || !content.trim()}
        className="bg-primary-500 text-white px-4 py-2 rounded-md text-sm hover:bg-primary-600 transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap"
      >
        {sending ? '发送中' : '发送'}
      </button>
    </form>
  )
}
