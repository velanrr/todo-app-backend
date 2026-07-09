import { isOverdue } from '../utils';

export default function StatsCards({ todos }) {
  const pending   = todos.filter(t => !t.completed);
  const completed = todos.filter(t =>  t.completed);
  const overdue   = pending.filter(t => isOverdue(t.dueDate));

  return (
    <div className="stats-row">
      <div className="stat-card">
        <div className="stat-icon purple">📋</div>
        <div>
          <div className="stat-value">{todos.length}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon green">✅</div>
        <div>
          <div className="stat-value">{completed.length}</div>
          <div className="stat-label">Completed</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon red">⚠️</div>
        <div>
          <div className="stat-value" style={{ color: overdue.length > 0 ? 'var(--danger)' : 'inherit' }}>
            {overdue.length}
          </div>
          <div className="stat-label">Overdue</div>
        </div>
      </div>
    </div>
  );
}
