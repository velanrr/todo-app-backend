// Date helpers

export function formatDate(dt) {
  if (!dt) return null;
  const d = new Date(dt);
  if (isNaN(d)) return null;
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function toInputValue(dt) {
  if (!dt) return '';
  const d = new Date(dt);
  if (isNaN(d)) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const startOfDay = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const endOfDay   = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return d; };

export const isToday   = (dt) => { if (!dt) return false; const d = new Date(dt); return d >= startOfDay() && d <= endOfDay(); };
export const isOverdue = (dt) => { if (!dt) return false; return new Date(dt) < startOfDay(); };