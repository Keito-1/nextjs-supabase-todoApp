'use client'

import { Todo } from '@/types/todo'
import TodoItem from './TodoItem'

type Props = {
  todos: Todo[]
  onUpdate: (id: string, newTitle: string) => void
  onDelete: (id: string) => void
}

export default function TodoList({ todos, onUpdate, onDelete }: Props) {
  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
