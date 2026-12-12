
import { useState, useEffect } from "react";
import "./App.css";

function App() {

  // Input box mein likhe task ko store karega
  const [task, setTask] = useState("");

  // Local Storage se purane tasks load karega
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // Add Task Function
  function addTask() {

    // Empty task check
    if (task.trim() === "") {
      alert("Please enter a task!");
      return;
    }

    // Duplicate task check
    const alreadyExists = tasks.some(
      (item) =>
        item.text.toLowerCase() === task.trim().toLowerCase()
    );

    if (alreadyExists) {
      alert("This task already exists!");
      return;
    }

    // New task object
    const newTask = {
      id: Date.now(),
      text: task.trim(),
      completed: false
    };

    // Task list mein new task add karo
    setTasks([...tasks, newTask]);

    // Input box empty karo
    setTask("");
  }

  // Complete / Incomplete Task Function
  function toggleComplete(id) {

    const updatedTasks = tasks.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          completed: !item.completed
        };
      }

      return item;
    });

    setTasks(updatedTasks);
  }

  // Delete Task Function
  function deleteTask(id) {

    const updatedTasks = tasks.filter(
      (item) => item.id !== id
    );

    setTasks(updatedTasks);
  }

  // Local Storage mein tasks save karega
  useEffect(() => {

    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );

  }, [tasks]);

  return (
    <div className="app">
      <div className="todo-container">

        <h1>My Todo App</h1>

        <p className="subtitle">
          Manage your daily tasks
        </p>

        {/* Input Section */}
        <div className="todo-input">

          <input
            type="text"
            placeholder="Enter your task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addTask();
              }
            }}
          />

          <button onClick={addTask}>
            Add Task
          </button>

        </div>

        {/* Task List */}
        <div className="task-list">

          {tasks.length === 0 ? (
            <p>No tasks yet. Add your first task!</p>
          ) : (
            tasks.map((item) => (
              <div className="task-item" key={item.id}>

                <span
                  onClick={() => toggleComplete(item.id)}
                  style={{
                    textDecoration: item.completed
                      ? "line-through"
                      : "none",
                    cursor: "pointer",
                    color: item.completed ? "gray" : "black"
                  }}
                >
                  {item.completed ? "☑" : "☐"} {item.text}
                </span>

                <button onClick={() => deleteTask(item.id)}>
                  Delete
                </button>

              </div>
            ))
          )}

        </div>

      </div>
    </div>
  );
}

export default App;
