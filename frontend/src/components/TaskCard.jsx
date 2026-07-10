import { Pencil, Trash2 } from 'lucide-react';
import { formatDate, isOverdue } from '../utils';

export default function TaskCard({ todo, onEdit, onDelete, onToggle }) {
  const dated   = formatDate(todo.dueDate);
  const overdue = isOverdue(todo.dueDate) && !todo.completed;

  return (
    <div className={`task-card ${todo.completed ? 'completed' : ''}`}>
      <div className="task-body">

        <div className="task-main-row">
          <button
            className={`task-check ${todo.completed ? 'checked' : ''}`}
            onClick={() => onToggle(todo)}
            title={todo.completed ? 'Mark incomplete' : 'Mark complete'}
          />

          <div className="task-text">
            <div className={`task-title ${todo.completed ? 'done' : ''}`}>
              {todo.title}
            </div>
            {todo.description && (
              <div className="task-desc">{todo.description}</div>
            )}
          </div>

          <div className="task-actions">
            <button className="task-action-btn" onClick={() => onEdit(todo)} title="Edit">
              <Pencil size={15} />
            </button>
            <button className="task-action-btn del" onClick={() => onDelete(todo.id)} title="Delete">
              <Trash2 size={15} />
            </button>
          </div>
        </div>

        {dated && (
          <div className="task-meta-row">
            <span className={`task-tag ${overdue ? 'overdue' : ''}`}>
              {overdue ? 'Overdue · ' : ''}{dated}
            </span>
          </div>
        )}

      </div>
    </div>
  );
}