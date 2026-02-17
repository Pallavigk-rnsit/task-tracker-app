import Task from "./Task";

function TaskList({ tasks, onToggle }) {
  return (
    <div className="task-list">
      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks yet! Add one above 👆</p>
      ) : (
        tasks.map((task) => (
          <Task key={task.id} task={task} onToggle={onToggle} />
        ))
      )}
    </div>
  );
}

export default TaskList;