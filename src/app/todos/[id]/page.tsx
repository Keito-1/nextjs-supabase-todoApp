'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import { notFound } from 'next/navigation'


type Props = {
  params: {
    id: string
  }
}

export default function TodoDetail() {
  const params = useParams()
  const todoId = params.id as string

  const [todo, setTodo] = useState<any>(null)
  const [comments, setComments] = useState<any[]>([])
  const [newComment, setNewComment] = useState('')

  const fetchTodoDetail = async () => {
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .eq('id', todoId)
      .single()

    if (!error) setTodo(data)
  }

  const fetchComments = async () => {
    const { data } = await supabase
      .from('comments')
      .select('*')
      .eq('todo_id', todoId)
      .order('created_at', { ascending: false })

    setComments(data || [])
  }

  const [loading, setLoading] = useState(false)

  const addComment = async () => {
    if (!newComment.trim()) return
    setLoading(true)

    const { error } = await supabase.from('comments').insert({
      todo_id: todoId,
      content: newComment,
    })

    if (!error) {
      setNewComment('')
      await fetchComments()
    }

    setLoading(false)
  }


  useEffect(() => {
    fetchTodoDetail()
    fetchComments()
  }, [todoId])

  if (!todo) return <p className="p-4">読み込み中...</p>

  return (
    <main className="p-4 max-w-xl mx-auto">
      <h1 className="text-xl font-bold mb-4">TODO詳細</h1>

      <div className="border p-4 rounded mb-6">
        <h2 className="text-lg font-semibold">{todo.title}</h2>
        <p className="text-sm text-gray-600 mt-1">
          ステータス：{todo.is_done ? '完了' : '未完了'}
        </p>
      </div>

      {comments.length === 0 ? (
        <p className="text-gray-500">コメントはまだありません。</p>
      ) : (
        <ul className="space-y-2 mb-4">
          {comments.map((comment) => (
            <li key={comment.id} className="border p-2 rounded">
              {comment.content}
            </li>
          ))}
        </ul>
      )}


      <div className="flex gap-2">
        <input
          type="text"
          className="border p-2 flex-1 rounded"
          placeholder="コメントを入力"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <button
          disabled={loading || !newComment.trim()}
          className={`px-4 py-2 rounded text-white ${newComment.trim() ? 'bg-blue-500' : 'bg-gray-400 cursor-not-allowed'}`}
          onClick={addComment}
        >
          {loading ? '投稿中...' : '投稿'}
        </button>
      </div>
    </main>
  )
}
