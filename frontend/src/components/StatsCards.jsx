import { isOverdue } from '../utils';

export default function StatsCards({ todos }) {
  const pending   = todos.filter(t => !t.completed);
  const completed = todos.filter(t =>  t.completed);
  const overdue   = pending.filter(t => isOverdue(t.dueDate));

  return (
    <div className="stats-row">
      <div className="stat-card">
        <div className="stat-value">{todos.length}</div>
        <div className="stat-label">Total</div>
      </div>
      <div className="stat-card">
        <div className="stat-value">{completed.length}</div>
        <div className="stat-label">Completed</div>
      </div>
      <div className="stat-card">
        <div className="stat-value danger">{overdue.length}</div>
        <div className="stat-label">Overdue</div>
      </div>
    </div>
  );
}
