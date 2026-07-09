import { useEffect, useRef } from 'react';

export default function useReminder(todos, onToast) {
  const notifiedRef = useRef(
    new Set(JSON.parse(localStorage.getItem('_todoReminders') || '[]'))
  );

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    const check = () => {
      const now = new Date();
      todos.forEach(todo => {
        if (!todo.reminderTime || todo.completed) return;
        const key = `${todo.id}::${todo.reminderTime}`;
        if (notifiedRef.current.has(key)) return;

        const reminderDate = new Date(todo.reminderTime);
        if (reminderDate <= now) {
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('🔔 Todo Reminder', {
              body: todo.title,
              icon: '/favicon.ico',
            });
          }
          if (onToast) onToast(`🔔 Reminder: ${todo.title}`);
          notifiedRef.current.add(key);
          try {
            localStorage.setItem('_todoReminders', JSON.stringify([...notifiedRef.current]));
          } catch (err) {
            console.warn('Failed to persist reminder state:', err);
          }
        }
      });
    };

    check();
    const interval = setInterval(check, 30_000);
    return () => clearInterval(interval);
  }, [todos, onToast]);
}