'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

export default function EditTodo() {
  const params = useParams()
  const todoId = params.id as string
  const router = useRouter()

  const [title, setTitle] = useState('')

  useEffect(() => {
    const fetchTodo = async () => {
      const { data } = await supabase.from('todos').select('*').eq('id', todoId).single()
      if (data) setTitle(data.title)
    }
    fetchTodo()
  }, [todoId])

  const handleUpdate = async () => {
    if (title.trim().length < 3) {
      alert('タイトルは3文字以上で入力してください')
      return
    }

    const { error } = await supabase
      .from('todos')
      .update({ title })
      .eq('id', todoId)

    if (!error) {
      router.push('/')
    }
  }


  return (
    <main className="p-4 max-w-xl mx-auto">
      <h1 className="text-xl font-bold mb-4">TODO編集</h1>
      <div className="flex gap-2">
        <input
          type="text"
          className="border p-2 flex-1 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          className="bg-green-500 text-white px-4 py-2 rounded"
          onClick={handleUpdate}
        >
          更新
        </button>
      </div>
    </main>
  )
}
