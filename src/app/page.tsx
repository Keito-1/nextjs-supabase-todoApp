'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { Todo } from '@/types/todo'
import Link from 'next/link'

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTitle, setNewTitle] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [filterStatus, setFilterStatus] = useState<'all' | 'done' | 'undone'>('all')
  const [searchKeyword, setSearchKeyword] = useState('')


  const fetchTodos = async () => {
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .order('created_at', { ascending: sortOrder === 'asc' })

    if (error) {
      console.error('データ取得エラー:', error)
    } else {
      setTodos(data as Todo[])
    }
  }

  useEffect(() => {
    fetchTodos()
  }, [sortOrder])

  // ソート・フィルター・検索適用後のTODOリスト
  const filteredTodos = todos
    .filter((todo) => {
      if (filterStatus === 'done') return todo.is_done
      if (filterStatus === 'undone') return !todo.is_done
      return true
    })
    .filter((todo) =>
      todo.title.toLowerCase().includes(searchKeyword.toLowerCase())
    )

  // TODO追加関数
  const addTodo = async () => {
    if (!newTitle.trim()) return

    const { error } = await supabase.from('todos').insert({
      title: newTitle,
      is_done: false,
    })

    if (error) {
      console.error('追加エラー:', error)
    } else {
      setNewTitle('')
      fetchTodos()
    }
  }

  // TODO更新関数
  const startEdit = (todo: Todo) => {
    setEditingId(todo.id)
    setEditTitle(todo.title)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditTitle('')
  }

  const updateTodo = async () => {
    if (!editTitle.trim() || !editingId) return

    const { error } = await supabase
      .from('todos')
      .update({ title: editTitle, updated_at: new Date().toISOString() })
      .eq('id', editingId)

    if (error) {
      console.error('更新エラー:', error)
    } else {
      setEditingId(null)
      setEditTitle('')
      fetchTodos()
    }
  }

  // TODO削除関数
  const deleteTodo = async (id: string) => {
    const { error } = await supabase.from('todos').delete().eq('id', id)

    if (error) {
      console.error('削除エラー:', error)
    } else {
      fetchTodos()
    }
  }

  return (
    <main className="p-4 max-w-xl mx-auto">
      <Link
        href="/todos/create"
        className="inline-block mb-4 text-blue-600 underline"
      >
        新規TODOを作成する
      </Link>
      <div className="mb-4 flex flex-wrap gap-2 items-center">
        {/* ソート */}
        <select
          className="border p-2 rounded"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
        >
          <option value="desc">新しい順</option>
          <option value="asc">古い順</option>
        </select>

        {/* フィルター */}
        <select
          className="border p-2 rounded"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as 'all' | 'done' | 'undone')}
        >
          <option value="all">すべて</option>
          <option value="done">完了のみ</option>
          <option value="undone">未完了のみ</option>
        </select>

        {/* 検索 */}
        <input
          type="text"
          className="border p-2 rounded"
          placeholder="キーワード検索"
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
        />
      </div>

      <h1 className="text-xl font-bold mb-4">TODO一覧</h1>

      {/* 追加フォーム */}
      <div className="mb-6 flex gap-2">
        <input
          type="text"
          className="border p-2 flex-1 rounded"
          placeholder="新しいTODOを入力"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={addTodo}
        >
          追加
        </button>
      </div>

      {/* TODOリスト */}
      <ul className="space-y-2">
        {filteredTodos.map((todo) => (
          <li key={todo.id} className="border p-2 rounded">
            {editingId === todo.id ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  className="border p-1 flex-1 rounded"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <button
                  className="bg-green-500 text-white px-2 rounded"
                  onClick={updateTodo}
                >
                  更新
                </button>
                <button
                  className="bg-gray-300 px-2 rounded"
                  onClick={cancelEdit}
                >
                  キャンセル
                </button>
              </div>
            ) : (
              <div className="flex justify-between items-center">
                <div>
                  <Link href={`/todos/${todo.id}`} className="font-medium hover:underline">
                    {todo.title}
                  </Link>
                  <span className="text-sm text-gray-500">
                    [{todo.is_done ? '完了' : '未完了'}]
                  </span>
                </div>
                <div className='flex gap-3'>
                  <button
                    className="text-blue-600 underline"
                    onClick={() => startEdit(todo)}
                  >
                    編集
                  </button>
                  <button
                    className="text-red-600 underline"
                    onClick={() => deleteTodo(todo.id)}
                  >
                    削除
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </main>
  )
}
