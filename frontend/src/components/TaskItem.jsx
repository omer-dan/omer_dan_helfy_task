// dates are 'YYYY-MM-DD' strings so they can be compared directly
export function isOverdue(task) {
  if (!task.dueDate || task.completed) return false;
  const today = new Date().toLocaleDateString('en-CA');
  return task.dueDate < today;
}

function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const date = new Date(task.createdAt).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
  });

  const overdue = isOverdue(task);

  let dueText = '';
  if (task.dueDate) {
    // stored as YYYY-MM-DD, shown as DD-MM-YYYY
    const [year, month, day] = task.dueDate.split('-');
    const due = `${day}-${month}-${year}`;
    dueText = overdue ? `Overdue · ${due}` : `Due ${due}`;
  }

  return (
    <div
      className={`task-item priority-${task.priority} ${task.completed ? 'done' : ''} ${
        overdue ? 'overdue' : ''
      }`}
    >
      <div className="task-top">
        <span className="badge">{task.priority}</span>
        <span >{task.completed ? 'done' : null}</span>
        <span className="task-date">{date}</span>
      </div>

      <h3>{task.title}</h3>
      {task.description ? <p className="task-desc">{task.description}</p> : null}
      {dueText ? <p className="task-due">{dueText}</p> : null}

      <div className="task-actions">
        <label className="task-check">
          <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
          {task.completed ? 'Done' : 'Mark done'}
        </label>
        <div>
          <button onClick={() => onEdit(task)}>Edit</button>
          <button className="delete" onClick={() => onDelete(task)}>🗑️</button>
        </div>
      </div>
    </div>
  );
}

export default TaskItem;
