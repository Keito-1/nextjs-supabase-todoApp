'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

export default function CreateTodo() {
  const [title, setTitle] = useState('')
  const router = useRouter()

  const handleSubmit = async () => {
    if (title.trim().length < 3) {
      alert('タイトルは3文字以上で入力してください')
      return
    }

    const { error } = await supabase.from('todos').insert({
      title,
      is_done: false,
    })

    if (!error) {
      router.push('/')
    }
  }

  return (
    <main className="p-4 max-w-xl mx-auto">
      <h1 className="text-xl font-bold mb-4">TODO新規作成</h1>
      <div className="flex gap-2">
        <input
          type="text"
          className="border p-2 flex-1 rounded"
          placeholder="TODOのタイトル"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          disabled={!title.trim()}
          className={`px-4 py-2 rounded text-white ${title.trim() ? 'bg-blue-500' : 'bg-gray-400 cursor-not-allowed'}`}
          onClick={handleSubmit}
        >
          作成
        </button>

      </div>
    </main>
  )
}
