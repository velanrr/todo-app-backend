export default function TopBar({ title, onAdd }) {
  return (
    <div className="topbar">
      <div className="topbar-title">{title}</div>
      <button className="add-btn" onClick={onAdd}>Add Task</button>
    </div>
  );
}