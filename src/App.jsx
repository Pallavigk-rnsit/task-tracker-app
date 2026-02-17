import { useState, useEffect } from "react";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    console.log("Tasks updated:", tasks);
  }, [tasks]);

  useEffect(() => {
    console.log("Dark mode:", darkMode);
  }, [darkMode]);

  const addTask = () => {
    if (input.trim() === "") return;
    setTasks([
      ...tasks,
      { id: Date.now(), text: input, completed: false },
    ]);
    setInput("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <div className="container">

        <div className="top-bar">
          <h1>📝 Task Tracker</h1>
          <button className="dark-toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        <div className="input-area">
          <input
            type="text"
            placeholder="Enter a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button className="add-btn" onClick={addTask}>Add Task</button>
        </div>

        <p className="summary">
          Total: {tasks.length} | Completed: {tasks.filter((t) => t.completed).length}
        </p>

        <TaskList tasks={tasks} onToggle={toggleTask} />

      </div>
    </div>
  );
}

export default App;