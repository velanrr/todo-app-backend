import { formatDate, getCatColor, getCatLabel, isOverdue } from '../utils';

const EditIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6M14 11v6"/>
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
  </svg>
);

export default function TaskCard({ todo, onEdit, onDelete, onToggle }) {
  const dated   = formatDate(todo.dueDate);
  const overdue = isOverdue(todo.dueDate) && !todo.completed;
  const catColor = getCatColor(todo.category);
  const catLabel = getCatLabel(todo.category);

  return (
    <div className={`task-card ${todo.completed ? 'completed' : ''}`}>
      <div className={`task-priority-strip ${todo.priority || 'MEDIUM'}`} />

      <div className="task-body">
        <div className="task-main-row">
          <button
            className={`task-check ${todo.completed ? 'checked' : ''}`}
            onClick={() => onToggle(todo)}
            title={todo.completed ? 'Mark incomplete' : 'Mark complete'}
          />

          <div className="task-text">
            <div className={`task-title ${todo.completed ? 'done' : ''}`}>{todo.title}</div>
            {todo.description && (
              <div className="task-desc">{todo.description}</div>
            )}
          </div>

          <div className="task-actions">
            <button className="task-action-btn" onClick={() => onEdit(todo)} title="Edit">
              <EditIcon />
            </button>
            <button className="task-action-btn del" onClick={() => onDelete(todo.id)} title="Delete">
              <TrashIcon />
            </button>
          </div>
        </div>

        <div className="task-meta-row">
          {dated && (
            <span className={`task-chip date ${overdue ? 'overdue' : ''}`}>
              {overdue ? '⚠️' : '📅'} {dated}
            </span>
          )}

          <span
            className="task-chip cat"
            style={{ background: `${catColor}18`, color: catColor }}
          >
            {catLabel}
          </span>

          <span className={`task-chip priority ${todo.priority || 'MEDIUM'}`}>
            {todo.priority || 'MEDIUM'}
          </span>

          {todo.reminderTime && (
            <span className="task-chip reminder" title={`Reminder: ${formatDate(todo.reminderTime)}`}>
              🔔 Reminder set
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
