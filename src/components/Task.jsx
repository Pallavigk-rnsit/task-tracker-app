function Task({ task, onToggle }) {
  return (
    <div className={`task ${task.completed ? "completed" : ""}`}>
      <span>{task.text}</span>
      <button onClick={() => onToggle(task.id)}>
        {task.completed ? "✅ Done" : "Mark Done"}
      </button>
    </div>
  );
}

export default Task;