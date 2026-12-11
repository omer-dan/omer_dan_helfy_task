function TaskFilter({ status, priority, overdueOnly, onStatusChange, onPriorityChange, onOverdueChange }) {
  return (
    <div className="task-filter">
      <select value={status} onChange={e => onStatusChange(e.target.value)}>
        <option value="all">All tasks</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>

      <select value={priority} onChange={e => onPriorityChange(e.target.value)}>
        <option value="all">Any priority</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>

      <label className="overdue-check">
        <input
          type="checkbox"
          checked={overdueOnly}
          onChange={e => onOverdueChange(e.target.checked)}
        />
        Overdue only
      </label>
    </div>
  );
}

export default TaskFilter;
