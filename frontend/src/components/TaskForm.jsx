import { useState } from 'react';

function TaskForm({ initialTask, onSubmit, onCancel }) {
  const [title, setTitle] = useState(initialTask?.title || '');
  const [description, setDescription] = useState(initialTask?.description || '');
  const [priority, setPriority] = useState(initialTask?.priority || 'medium');
  const [dueDate, setDueDate] = useState(initialTask?.dueDate || '');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const isEditing = Boolean(initialTask);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required');
      return;
    }

    setSaving(true);
    const ok = await onSubmit({ title, description, priority, dueDate: dueDate || null });
    setSaving(false);

    if (ok && !isEditing) {
      setTitle('');
      setDescription('');
      setPriority('medium');
      setDueDate('');
    }
  }

  return (
    <form className={`task-form ${isEditing ? 'editing' : ''}`} onSubmit={handleSubmit}>
      <h2>{isEditing ? 'Edit task' : 'New task'}</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        maxLength={100}
        onChange={e => {
          setTitle(e.target.value);
          setError('');
        }}
      />
      {error ? <p className="form-error">{error}</p> : null}

      <textarea
        placeholder="Details (optional)"
        rows={3}
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <div className="form-row">
        <select value={priority} style={{flex: 1}} onChange={e => setPriority(e.target.value)}>
          <option value="low" className="priority-low">Low priority</option>
          <option value="medium" className="priority-medium">Medium priority</option>
          <option value="high" className="priority-high">High priority</option>
        </select>

        <label className="due-label" style={{ flex: 1 }}>
          Due date (optional)
          <input
            type="date"
            className="due-input"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
          />
        </label>

        <div className="form-buttons">
          {isEditing ? (
            <button type="button" className="btn-secondary" onClick={onCancel}>
              Cancel
            </button>
          ) : null}
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? 'Saving...' : isEditing ? 'Save' : 'Add task'}
          </button>
        </div>
      </div>
    </form>
  );
}

export default TaskForm;
