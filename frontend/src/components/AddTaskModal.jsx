import { useState, useEffect } from 'react';
import { toInputValue } from '../utils';

export default function AddTaskModal({ todo, onSave, onClose }) {
  const isEdit = !!todo?.id;

  const [title,       setTitle]       = useState(todo?.title       || '');
  const [description, setDescription] = useState(todo?.description || '');
  const [dueDate,     setDueDate]     = useState(toInputValue(todo?.dueDate));
  const [error,       setError]       = useState('');

  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) { setError('Title is required.'); return; }
    onSave({
      title:       title.trim(),
      description: description.trim() || null,
      dueDate:     dueDate ? `${dueDate}T00:00:00` : null,
      completed:   todo?.completed || false,
    });
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">

        <div className="modal-header">
          <h2 className="modal-title">{isEdit ? 'Edit Task' : 'New Task'}</h2>
          <button className="modal-close" onClick={onClose} title="Close">×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Title *</label>
            <input
              className="form-input"
              type="text"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => { setTitle(e.target.value); setError(''); }}
              autoFocus
            />
            {error && <p className="field-error">{error}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              placeholder="Add details... (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Due Date</label>
            <input
              className="form-input"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-save">{isEdit ? 'Save Changes' : 'Add Task'}</button>
          </div>
        </form>

      </div>
    </div>
  );
}