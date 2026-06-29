import { useState } from 'react';

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [value, setValue] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    onAdd(value);
    setValue('');
  }

  return (
    <form onSubmit={handleSubmit} className="p-5 border-b border-slate-100">
      <div className="flex gap-3">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="What needs to be done?"
          className="flex-1 h-12 px-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 placeholder-slate-400 outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all"
        />
        <button
          type="submit"
          className="h-12 px-6 rounded-xl bg-indigo-500 text-white font-semibold hover:bg-indigo-600 active:scale-95 transition-all shadow-md shadow-indigo-200"
        >
          Add
        </button>
      </div>
    </form>
  );
}
