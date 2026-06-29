import type { Todo } from '@/types/todo';
import TodoItem from '@/components/TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="px-5 py-16 text-center">
        <div className="text-4xl mb-3">📝</div>
        <p className="text-slate-400 text-sm">No tasks yet — add one above!</p>
      </div>
    );
  }

  return (
    <div className="p-3 space-y-1">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </div>
  );
}
