import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskFilter from './components/TaskFilter';
import TaskList from './components/TaskList';
import * as api from './services/api';
import { isOverdue } from './components/TaskItem';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [overdueOnly, setOverdueOnly] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    api
      .getTasks()
      .then(setTasks)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleSave(data) {
    try {
      if (editing) {
        const updated = await api.updateTask(editing.id, data);
        setTasks(prev => prev.map(t => (t.id === updated.id ? updated : t)));
        setEditing(null);
      } else {
        const created = await api.createTask(data);
        setTasks(prev => [...prev, created]);
      }
      setError('');
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function handleToggle(id) {
    try {
      const updated = await api.toggleTask(id);
      setTasks(prev => prev.map(t => (t.id === id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try {
      await api.deleteTask(task.id);
      setTasks(prev => prev.filter(t => t.id !== task.id));
      if (editing?.id === task.id) setEditing(null);
    } catch (err) {
      setError(err.message);
    }
  }

  function handleEdit(task) {
    setEditing(task);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const visibleTasks = tasks.filter(task => {
    if (statusFilter === 'completed' && !task.completed) return false;
    if (statusFilter === 'pending' && task.completed) return false;
    if (priorityFilter !== 'all' && task.priority !== priorityFilter) return false;
    if (overdueOnly && !isOverdue(task)) return false;
    return true;
  });

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p>{tasks.filter(t => !t.completed).length} tasks left</p>
      </header>

      {error ? (
        <div className="error-banner">
          <span>{error}</span>
          <button onClick={() => setError('')} aria-label="Dismiss">×</button>
        </div>
      ) : null}

      <TaskForm
        key={editing ? editing.id : 'new'}
        initialTask={editing}
        onSubmit={handleSave}
        onCancel={() => setEditing(null)}
      />

      <TaskFilter
        status={statusFilter}
        priority={priorityFilter}
        onStatusChange={setStatusFilter}
        onPriorityChange={setPriorityFilter}
        overdueOnly={overdueOnly}
        onOverdueChange={setOverdueOnly}
      />

      {loading ? (
        <p className="loading">Loading tasks...</p>
      ) : (
        <TaskList
          key={statusFilter + priorityFilter + overdueOnly}
          tasks={visibleTasks}
          isEditing={editing !== null}
          onToggle={handleToggle}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default App;
