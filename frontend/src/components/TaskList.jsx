import TaskCard from './TaskCard';

const EMPTY_MESSAGES = {
  today:     { icon: '🌅', title: 'No tasks for today',    sub: 'Add a task to get started!' },
  upcoming:  { icon: '📅', title: 'No upcoming tasks',     sub: 'Your schedule is clear ahead.' },
  overdue:   { icon: '🎉', title: 'Nothing overdue!',      sub: 'Great job staying on track.' },
  completed: { icon: '🚀', title: 'No completed tasks yet', sub: 'Start checking things off!' },
  search:    { icon: '🔍', title: 'No results found',      sub: 'Try a different search term.' },
  default:   { icon: '📋', title: 'No tasks here',         sub: 'Add your first task above.' },
};

export default function TaskList({ todos, loading, filter, onEdit, onDelete, onToggle, isSearch }) {
  if (loading) return (
    <div className="empty-state">
      <div className="empty-icon">⏳</div>
      <div className="empty-title">Loading tasks...</div>
    </div>
  );

  if (todos.length === 0) {
    const em = isSearch ? EMPTY_MESSAGES.search : (EMPTY_MESSAGES[filter] ?? EMPTY_MESSAGES.default);
    return (
      <div className="empty-state">
        <div className="empty-icon">{em.icon}</div>
        <div className="empty-title">{em.title}</div>
        <div className="empty-sub">{em.sub}</div>
      </div>
    );
  }

  return (
    <div className="task-list">
      {todos.map(todo => (
        <TaskCard
          key={todo.id}
          todo={todo}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}
