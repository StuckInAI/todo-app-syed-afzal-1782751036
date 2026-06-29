import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useTodos } from '@/hooks/useTodos';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import TodoFooter from '@/components/TodoFooter';

function HomePage() {
  const { todos, addTodo, toggleTodo, deleteTodo, clearCompleted, remainingCount, completedCount } = useTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-start justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-indigo-600 tracking-tight">To-Do</h1>
          <p className="text-slate-400 mt-1 text-sm">Stay organized, get things done</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl shadow-indigo-200/40 overflow-hidden">
          <TodoInput onAdd={addTodo} />

          <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />

          <TodoFooter remainingCount={remainingCount} completedCount={completedCount} onClearCompleted={clearCompleted} />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}
