import React from "react";

import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks") || "[]");
  });

  const [taskInput, setTaskInput] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();

    if (!taskInput.trim()) return;

    const newTask = {
      id: Date.now(),
      title: taskInput.trim(),
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTaskInput("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Completed") return task.completed;
    if (filter === "Pending") return !task.completed;
    return true;
  });

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <div className="dashboard">
      <header>
        <h1>Task Manager</h1>
        <p>Organize your work. Achieve your goals.</p>
      </header>

      <main className="task-container">
        <div className="stats">
          <div>
            <h2>{tasks.length}</h2>
            <p>Total Tasks</p>
          </div>

          <div>
            <h2>{completedCount}</h2>
            <p>Completed</p>
          </div>

          <div>
            <h2>{tasks.length - completedCount}</h2>
            <p>Pending</p>
          </div>
        </div>

        <form onSubmit={addTask} className="task-form">
          <input
            type="text"
            placeholder="Enter a new task..."
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
          />

          <button type="submit">+ Add Task</button>
        </form>

        <div className="filters">
          {["All", "Pending", "Completed"].map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="task-list">
          {filteredTasks.length === 0 ? (
            <p className="empty">
              No tasks found. Add a new task!
            </p>
          ) : (
            filteredTasks.map((task) => (
              <div className="task-item" key={task.id}>
                <div className="task-info">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />

                  <span className={task.completed ? "done" : ""}>
                    {task.title}
                  </span>
                </div>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
