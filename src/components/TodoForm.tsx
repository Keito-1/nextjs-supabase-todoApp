'use client'

import { useState } from 'react'
import useCurrentUser from '../hooks/useCurrentUser'

type Props = {
  onAdd: (title: string, user_id: string) => void
}

export default function TodoForm({ onAdd }: Props) {
  const [title, setTitle] = useState('')

  const user = useCurrentUser() 

  const handleSubmit = () => {
    if (title.trim().length < 3) {
      alert('タイトルは3文字以上で入力してください')
      return
    }

    if (!user) {
      alert('ログインが必要です')
      return
    }

    onAdd(title, user.id)
    setTitle('')
  }

  return (
    <div className="mb-6 flex gap-2">
      <input
        type="text"
        className="border p-2 flex-1 rounded"
        placeholder="新しいTODOを入力"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button
        disabled={!title.trim()}
        className={`px-4 py-2 rounded text-white ${
          title.trim() ? 'bg-blue-500' : 'bg-gray-400 cursor-not-allowed'
        }`}
        onClick={handleSubmit}
      >
        追加
      </button>
    </div>
  )
}
