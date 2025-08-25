import { useState, useEffect, createContext, useContext } from "react";
import "./App.css";

// Create a Theme Context
const ThemeContext = createContext();

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [theme, setTheme] = useState("light");

  // useEffect to alert/console log whenever theme changes
  useEffect(() => {
    console.log(`Theme changed to ${theme === "light" ? "Light Mode" : "Dark Mode"}`);
    // Optionally: alert(`Theme changed to ${theme === "light" ? "Light Mode" : "Dark Mode"}`);
  }, [theme]);

  // Add a new task
  const handleAddTask = () => {
    if (newTask.trim() !== "") {
      setTasks([...tasks, newTask]);
      setNewTask("");
    }
  };

  // Delete a task
  const handleDeleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  // Toggle theme
  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={theme}>
      <div className={`app ${theme}`}>
        <h1>To-Do List</h1>

        <div className="task-input">
          <input
            type="text"
            placeholder="Add a new task"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button onClick={handleAddTask}>Add</button>
        </div>

        {tasks.length === 0 ? (
          <p className="no-tasks">No tasks yet!</p>
        ) : (
          <ul>
            {tasks.map((task, index) => (
              <li key={index}>
                {task}{" "}
                <button className="delete-btn" onClick={() => handleDeleteTask(index)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}

        <button className="toggle-theme" onClick={toggleTheme}>
          Toggle Theme
        </button>
      </div>
    </ThemeContext.Provider>
  );
};

export default App;
