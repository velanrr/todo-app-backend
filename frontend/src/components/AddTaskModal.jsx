import { useState, useEffect } from 'react';
import { CATEGORIES, toInputValue } from '../utils';

const PRIORITIES = ['HIGH', 'MEDIUM', 'LOW'];
const PRIORITY_ICONS = { HIGH: '🔴', MEDIUM: '🟠', LOW: '🟢' };

export default function AddTaskModal({ todo, onSave, onClose }) {
  const isEdit = !!todo?.id;
  const [title, setTitle]             = useState(todo?.title || '');
  const [description, setDescription] = useState(todo?.description || '');
  const [dueDate, setDueDate]         = useState(toInputValue(todo?.dueDate));
  const [reminderTime, setReminder]   = useState(toInputValue(todo?.reminderTime));
  const [priority, setPriority]       = useState(todo?.priority || 'MEDIUM');
  const [category, setCategory]       = useState(todo?.category || 'PERSONAL');
  const [error, setError]             = useState('');

  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) { setError('Title is required.'); return; }
    onSave({
      title: title.trim(),
      description: description.trim() || null,
      dueDate: dueDate || null,
      reminderTime: reminderTime || null,
      priority,
      category,
      completed: todo?.completed || false,
    });
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{isEdit ? 'Edit Task' : 'New Task'}</h2>
          <button className="modal-close" onClick={onClose}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Title *</label>
            <input
              className="form-input"
              type="text"
              placeholder="What needs to be done?"
              value={title}
              onChange={e => { setTitle(e.target.value); setError(''); }}
              autoFocus
            />
            {error && <p className="field-error">{error}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              placeholder="Add more details... (optional)"
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          <div className="form-group form-row">
            <div>
              <label className="form-label">Due Date & Time</label>
              <input className="form-input" type="datetime-local" value={dueDate} onChange={e => setDueDate(e.target.value)} />
            </div>
            <div>
              <label className="form-label">🔔 Reminder</label>
              <input className="form-input" type="datetime-local" value={reminderTime} onChange={e => setReminder(e.target.value)} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Priority</label>
            <div className="seg-group">
              {PRIORITIES.map(p => (
                <button
                  key={p}
                  type="button"
                  className={`seg-btn ${priority === p ? `active-${p}` : ''}`}
                  onClick={() => setPriority(p)}
                >
                  {PRIORITY_ICONS[p]} {p}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Category</label>
            <select className="form-select" value={category} onChange={e => setCategory(e.target.value)}>
              {CATEGORIES.map(c => (
                <option key={c.key} value={c.key}>{c.label}</option>
              ))}
            </select>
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
