import TaskCard from './TaskCard';

const EMPTY_MESSAGES = {
  today:     { title: 'No tasks for today',     sub: 'Add a task to get started.' },
  upcoming:  { title: 'No upcoming tasks',      sub: 'Your schedule is clear.' },
  overdue:   { title: 'Nothing overdue',        sub: 'Great job staying on track.' },
  completed: { title: 'No completed tasks yet', sub: 'Start checking things off.' },
  default:   { title: 'No tasks here',          sub: 'Add your first task above.' },
};

export default function TaskList({ todos, loading, filter, onEdit, onDelete, onToggle }) {
  if (loading) return (
    <div className="empty-state">
      <div className="empty-title">Loading tasks...</div>
    </div>
  );

  if (todos.length === 0) {
    const em = EMPTY_MESSAGES[filter] ?? EMPTY_MESSAGES.default;
    return (
      <div className="empty-state">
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
