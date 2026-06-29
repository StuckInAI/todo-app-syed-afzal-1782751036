interface TodoFooterProps {
  remainingCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

export default function TodoFooter({ remainingCount, completedCount, onClearCompleted }: TodoFooterProps) {
  return (
    <div className="px-5 py-4 border-t border-slate-100 flex items-center justify-between">
      <span className="text-sm text-slate-400">
        {remainingCount} {remainingCount === 1 ? 'task' : 'tasks'} remaining
      </span>
      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-sm text-slate-400 hover:text-red-500 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-all"
        >
          Clear completed
        </button>
      )}
    </div>
  );
}
