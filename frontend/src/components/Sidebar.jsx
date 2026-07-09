import { CATEGORIES, isToday, isOverdue } from '../utils';

const NAV_ITEMS = [
  { key: 'today',     label: 'Today',     emoji: '📋' },
  { key: 'upcoming',  label: 'Upcoming',  emoji: '📅' },
  { key: 'overdue',   label: 'Overdue',   emoji: '⚠️' },
  { key: 'completed', label: 'Completed', emoji: '✅' },
];

export default function Sidebar({ activeFilter, onFilter, todos }) {
  const pending   = todos.filter(t => !t.completed);
  const completed = todos.filter(t =>  t.completed);

  const counts = {
    today:     pending.filter(t => isToday(t.dueDate) || !t.dueDate).length,
    upcoming:  pending.filter(t => { const d = new Date(t.dueDate); const ed = new Date(); ed.setHours(23,59,59,999); return t.dueDate && d > ed; }).length,
    overdue:   pending.filter(t => isOverdue(t.dueDate)).length,
    completed: completed.length,
  };

  // Today's progress
  const todayAll  = todos.filter(t => isToday(t.dueDate) || !t.dueDate);
  const todayDone = todayAll.filter(t => t.completed).length;
  const pct = todayAll.length > 0 ? Math.round((todayDone / todayAll.length) * 100) : 0;

  // Per-category counts (pending)
  const catCount = (key) => pending.filter(t => (t.category || '').toUpperCase() === key).length;

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">✓</div>
        <div className="sidebar-logo-text">Task<span>Flow</span></div>
      </div>

      {/* Main Nav */}
      <div className="sidebar-section">
        <div className="sidebar-section-label">Menu</div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map(({ key, label, emoji }) => (
            <button
              key={key}
              className={`sidebar-nav-item ${activeFilter === key ? 'active' : ''}`}
              onClick={() => onFilter(key)}
            >
              <span>{emoji}</span>
              <span>{label}</span>
              <span className={`sidebar-nav-count ${key === 'overdue' && counts.overdue > 0 ? 'danger' : ''}`}>
                {counts[key]}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Categories */}
      <div className="sidebar-section">
        <div className="sidebar-section-label">Categories</div>
        <nav className="sidebar-nav">
          {CATEGORIES.map(({ key, label, color }) => (
            <button
              key={key}
              className={`sidebar-nav-item ${activeFilter === `cat-${key}` ? 'active' : ''}`}
              onClick={() => onFilter(`cat-${key}`)}
            >
              <span className="cat-dot" style={{ background: color }} />
              <span>{label}</span>
              <span className="sidebar-nav-count">{catCount(key)}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Today's Progress */}
      <div className="sidebar-progress">
        <div className="sidebar-progress-label">
          <span className="sidebar-progress-title">Today's Progress</span>
          <span className="sidebar-progress-pct">{pct}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="progress-sub">{todayDone} of {todayAll.length} tasks done</div>
      </div>
    </aside>
  );
}
