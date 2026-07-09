import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import TopBar from './components/TopBar';
import StatsCards from './components/StatsCards';
import TaskList from './components/TaskList';
import AddTaskModal from './components/AddTaskModal';
import { getTodos, createTodo, updateTodo, deleteTodo } from './services/todoService';
import { isToday, isOverdue } from './utils';
import './App.css';

const FILTER_LABELS = {
  today:     'Today',
  upcoming:  'Upcoming',
  overdue:   'Overdue',
  completed: 'Completed',
};
const FILTER_TABS = ['today', 'upcoming', 'overdue', 'completed'];

function ToastContainer({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className="toast">{t.msg}</div>
      ))}
    </div>
  );
}

export default function App() {
  const [todos,        setTodos]        = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [activeFilter, setActiveFilter] = useState('today');
  const [showModal,    setShowModal]    = useState(false);
  const [editingTodo,  setEditingTodo]  = useState(null);
  const [toasts,       setToasts]       = useState([]);
  const toastId = useRef(0);

  const addToast = useCallback((msg) => {
    const id = ++toastId.current;
    setToasts(prev => [...prev, { id, msg }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  }, []);

  const fetchTodos = useCallback(async () => {
    try {
      const res = await getTodos();
      setTodos(res.data);
    } catch (e) {
      console.error(e);
      addToast('Could not load tasks. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => { fetchTodos(); }, [fetchTodos]);

  const filteredTodos = useMemo(() => {
    switch (activeFilter) {
      case 'today':
        return todos.filter(t => !t.completed && (isToday(t.dueDate) || !t.dueDate));
      case 'upcoming': {
        const ed = new Date(); ed.setHours(23, 59, 59, 999);
        return todos.filter(t => !t.completed && t.dueDate && new Date(t.dueDate) > ed);
      }
      case 'overdue':
        return todos.filter(t => !t.completed && isOverdue(t.dueDate));
      case 'completed':
        return todos.filter(t => t.completed);
      default:
        return todos;
    }
  }, [todos, activeFilter]);

  const handleSave = async (data) => {
    try {
      if (editingTodo?.id) {
        await updateTodo(editingTodo.id, { ...editingTodo, ...data });
        addToast('Task updated.');
      } else {
        await createTodo(data);
        addToast('Task added.');
      }
      await fetchTodos();
      setShowModal(false);
    } catch (e) {
      console.error(e);
      addToast('Something went wrong.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      await fetchTodos();
      addToast('Task deleted.');
    } catch (e) {
      console.error(e);
    }
  };

  const handleToggle = async (todo) => {
    try {
      await updateTodo(todo.id, { ...todo, completed: !todo.completed });
      await fetchTodos();
    } catch (e) {
      console.error(e);
    }
  };

  const handleEdit = (todo) => { setEditingTodo(todo); setShowModal(true); };
  const handleAdd  = ()     => { setEditingTodo(null); setShowModal(true); };

  return (
    <div className="app">
      <TopBar title={FILTER_LABELS[activeFilter] ?? 'Tasks'} onAdd={handleAdd} />

      <div className="content">
        <StatsCards todos={todos} />

        <div className="filter-tabs">
          {FILTER_TABS.map(tab => (
            <button
              key={tab}
              className={`filter-tab ${activeFilter === tab ? 'active' : ''}`}
              onClick={() => setActiveFilter(tab)}
            >
              {FILTER_LABELS[tab]}
            </button>
          ))}
        </div>

        <TaskList
          todos={filteredTodos}
          loading={loading}
          filter={activeFilter}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggle={handleToggle}
        />
      </div>

      {showModal && (
        <AddTaskModal
          todo={editingTodo}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
        />
      )}

      <ToastContainer toasts={toasts} />
    </div>
  );
}
