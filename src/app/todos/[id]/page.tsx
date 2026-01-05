'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

export default function TodoDetail() {
  const router = useRouter()
  const params = useParams()
  const todoId = params.id as string

  const [todo, setTodo] = useState<any>(null)
  const [comments, setComments] = useState<any[]>([])
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(false)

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

  const toggleStatus = async () => {
    if (!todo) return

    const { error } = await supabase
      .from('todos')
      .update({ is_done: !todo.is_done })
      .eq('id', todoId)

    if (!error) fetchTodoDetail()
  }

  const deleteTodo = async () => {
    const { error } = await supabase.from('todos').delete().eq('id', todoId)
    if (!error) router.push('/')
  }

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

  const deleteComment = async (commentId: string) => {
    const { error } = await supabase
      .from('comments')
      .delete()
      .eq('id', commentId)

    if (!error) {
      fetchComments()
    }
  }

  useEffect(() => {
    fetchTodoDetail()
    fetchComments()
  }, [todoId])

  if (!todo) return <p className="p-4">読み込み中...</p>

  return (
    <main className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">{todo.title}</h1>

      {/* ステータス表示 & 変更 */}
      <div className="mb-4">
        <span className="text-sm text-gray-600 mr-2">
          ステータス：
          {todo.is_done ? '完了' : '未完了'}
        </span>
        <button
          className="text-sm text-white px-2 py-1 rounded bg-indigo-500 hover:bg-indigo-600"
          onClick={toggleStatus}
        >
          {todo.is_done ? '未完了に戻す' : '完了にする'}
        </button>
      </div>

      {/* 詳細操作ボタン */}
      <div className="mb-6 flex gap-3">
        <button
          className="bg-red-500 text-white px-3 py-1 rounded"
          onClick={deleteTodo}
        >
          削除
        </button>
        <button
          className="bg-yellow-500 text-white px-3 py-1 rounded"
          onClick={() => router.push(`/todos/edit/${todoId}`)}
        >
          編集
        </button>
        <button
          className="bg-gray-300 text-gray-800 px-3 py-1 rounded"
          onClick={() => router.push('/')}
        >
          戻る
        </button>
      </div>

      {/* コメント一覧 */}
      <h2 className="text-lg font-semibold mb-2">コメント</h2>

      {comments.length === 0 ? (
        <p className="text-gray-500 mb-4">コメントはまだありません。</p>
      ) : (
        <ul className="space-y-2 mb-4">
          {comments.map((comment) => (
            <li
              key={comment.id}
              className="border p-2 rounded flex justify-between items-center"
            >
              <span>{comment.content}</span>

              <button
                className="text-red-500 text-sm hover:underline"
                onClick={() => deleteComment(comment.id)}
              >
                削除
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* コメント入力 */}
      <div className="flex gap-2">
        <input
          type="text"
          className="border p-2 flex-1 rounded"
          placeholder="コメントを入力"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <button
          className={`px-4 py-2 rounded text-white ${newComment.trim()
              ? 'bg-blue-500 hover:bg-blue-600'
              : 'bg-gray-400 cursor-not-allowed'
            }`}
          onClick={addComment}
          disabled={!newComment.trim() || loading}
        >
          {loading ? '投稿中...' : '投稿'}
        </button>
      </div>
    </main>
  )
}
