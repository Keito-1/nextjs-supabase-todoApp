'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { Todo } from '@/types/todo'
import Link from 'next/link'
import TodoList from '../components/TodoList'
import TodoForm from '../components/TodoForm'
import FilterControls from '../components/FilterControls'
import useCurrentUser from '../hooks/useCurrentUser'


export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTitle, setNewTitle] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [filterStatus, setFilterStatus] = useState<'all' | 'done' | 'undone'>('all')
  const [searchKeyword, setSearchKeyword] = useState('')

  const user = useCurrentUser()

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
      {user && (
        <div className="text-sm text-right text-white-100 mb-2">
          ログイン中：{user.email}
        </div>
      )}
      <Link
        href="/todos/create"
        className="inline-block mb-4 text-blue-600 underline"
      >
        新規TODOを作成する
      </Link>
      <FilterControls
        sortOrder={sortOrder}
        onSortChange={(val) => setSortOrder(val)}
        filterStatus={filterStatus}
        onFilterChange={(val) => setFilterStatus(val)}
        searchKeyword={searchKeyword}
        onSearchChange={(val) => setSearchKeyword(val)}
      />


      <h1 className="text-xl font-bold mb-4">TODO一覧</h1>

      {/* 追加フォーム */}
      <TodoForm
        onAdd={async (title, user_id) => {
          await supabase
          .from('todos')
          .insert({ title, user_id, is_done: false })
          fetchTodos()
        }}
      />

      {/* TODOリスト */}
      <TodoList
        todos={filteredTodos}
        onUpdate={async (id, title) => {
          await supabase.from('todos').update({ title }).eq('id', id)
          fetchTodos()
        }}
        onDelete={async (id) => {
          await supabase.from('todos').delete().eq('id', id)
          fetchTodos()
        }}
      />
    </main>
  )
}
