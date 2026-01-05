'use client'

import { useState } from 'react'
import { Todo } from '@/types/todo'
import Link from 'next/link'

type Props = {
  todo: Todo
  onUpdate: (id: string, newTitle: string) => void
  onDelete: (id: string) => void
}

export default function TodoItem({ todo, onUpdate, onDelete }: Props) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(todo.title)

  const handleUpdate = () => {
    if (editTitle.trim()) {
      onUpdate(todo.id, editTitle)
      setIsEditing(false)
    }
  }

  return (
    <li className="border p-2 rounded">
      {isEditing ? (
        <div className="flex gap-2">
          <input
            type="text"
            className="border p-1 flex-1 rounded"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <button className="bg-green-500 text-white px-2 rounded" onClick={handleUpdate}>
            更新
          </button>
          <button className="bg-gray-300 px-2 rounded" onClick={() => setIsEditing(false)}>
            キャンセル
          </button>
        </div>
      ) : (
        <div className="flex justify-between items-center">
          <div>
            <Link href={`/todos/${todo.id}`} className="font-medium hover:underline">
              {todo.title}
            </Link>
            <span className="text-sm text-gray-500 ml-2">
              [{todo.is_done ? '完了' : '未完了'}]
            </span>
          </div>
          <div className="flex gap-3">
            <button className="text-blue-600 underline" onClick={() => setIsEditing(true)}>
              編集
            </button>
            <button className="text-red-600 underline" onClick={() => onDelete(todo.id)}>
              削除
            </button>
          </div>
        </div>
      )}
    </li>
  )
}
