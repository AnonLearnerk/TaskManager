import { useState, useEffect, useMemo } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import TaskFilters from "./components/TaskFilters";
import TaskStats from "./components/TaskStats";
import {
  createTask,
  sortTasks,
  filterTasks,
  SORT_OPTIONS,
  FILTER_OPTIONS,
} from "./utils/taskUtils";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterBy, setFilterBy] = useState(FILTER_OPTIONS.ALL.value);
  const [sortBy, setSortBy] = useState(SORT_OPTIONS.CREATED_DATE.value);
  const [storageStatus, setStorageStatus] = useState("checking");

  // Check localStorage availability
  const isLocalStorageAvailable = () => {
    try {
      const test = "test";
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (e) {
      console.error("localStorage check failed:", e);
      return false;
    }
  };

  // Load tasks from localStorage on component mount
  useEffect(() => {
    console.log("🔄 App starting - loading tasks from storage...");

    if (!isLocalStorageAvailable()) {
      console.error("❌ localStorage not available");
      setStorageStatus("unavailable");
      return;
    }

    try {
      const savedTasks = localStorage.getItem("tasks");
      console.log("📦 Retrieved from localStorage:", savedTasks);

      if (
        savedTasks &&
        savedTasks !== "null" &&
        savedTasks !== "undefined" &&
        savedTasks !== "[]"
      ) {
        const parsedTasks = JSON.parse(savedTasks);
        console.log("📋 Parsed tasks:", parsedTasks);

        if (Array.isArray(parsedTasks) && parsedTasks.length > 0) {
          setTasks(parsedTasks);
          setStorageStatus("loaded");
          console.log("✅ Successfully loaded", parsedTasks.length, "tasks");
        } else {
          console.log("ℹ️ No valid tasks found");
          setStorageStatus("empty");
        }
      } else {
        console.log("ℹ️ No saved data found");
        setStorageStatus("empty");
      }
    } catch (error) {
      console.error("❌ Error loading tasks:", error);
      setStorageStatus("error");
      setTasks([]);
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    // Skip saving on initial load (when tasks is empty array)
    if (tasks.length === 0 && storageStatus === "checking") {
      console.log("⏭️ Skipping initial empty save");
      return;
    }

    console.log("💾 Saving tasks to localStorage:", tasks.length, "tasks");
    console.log("📦 Tasks to save:", tasks);

    if (!isLocalStorageAvailable()) {
      console.error("❌ Cannot save - localStorage not available");
      setStorageStatus("error");
      return;
    }

    try {
      const tasksJson = JSON.stringify(tasks);
      localStorage.setItem("tasks", tasksJson);
      console.log("✅ Successfully saved to localStorage");
      console.log("📦 Saved JSON:", tasksJson);
      setStorageStatus("saved");

      // Verify the save worked
      const verify = localStorage.getItem("tasks");
      console.log("🔍 Verification - retrieved after save:", verify);
    } catch (error) {
      console.error("❌ Error saving tasks:", error);
      setStorageStatus("error");
    }
  }, [tasks, storageStatus]);

  // Process and filter tasks
  const processedTasks = useMemo(() => {
    const filtered = filterTasks(tasks, filterBy, searchQuery);
    return sortTasks(filtered, sortBy, false);
  }, [tasks, filterBy, searchQuery, sortBy]);

  const addTask = (text, options = {}) => {
    const newTask = createTask(text, options);
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  const toggleComplete = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id === taskId) {
          return {
            ...task,
            completed: !task.completed,
            completedAt: !task.completed ? new Date().toISOString() : null,
            updatedAt: new Date().toISOString(),
          };
        }
        return task;
      })
    );
  };

  const updateTask = (taskId, updates) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? { ...task, ...updates, updatedAt: new Date().toISOString() }
          : task
      )
    );
  };

  const deleteTask = (taskId) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  const bulkDeleteCompleted = () => {
    setTasks((prevTasks) => prevTasks.filter((task) => !task.completed));
  };

  const bulkMarkCompleted = () => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        !task.completed
          ? {
              ...task,
              completed: true,
              completedAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            }
          : task
      )
    );
  };

  // Manual save function as backup
  const manualSave = () => {
    try {
      localStorage.setItem("tasks", JSON.stringify(tasks));
      console.log("💾 Manual save successful:", tasks.length, "tasks");
      alert(`Successfully saved ${tasks.length} tasks!`);
    } catch (error) {
      console.error("❌ Manual save failed:", error);
      alert("Save failed! Check console for details.");
    }
  };

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1 className="app-title">Task Manager</h1>
        </header>

        <div className="app-content">
          <div className="main-section">
            <TaskInput onAddTask={addTask} />

            <TaskFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              filterBy={filterBy}
              onFilterChange={setFilterBy}
              sortBy={sortBy}
              onSortChange={setSortBy}
              taskCount={processedTasks.length}
            />

            <TaskList
              tasks={processedTasks}
              onToggleComplete={toggleComplete}
              onDelete={deleteTask}
              onUpdate={updateTask}
              searchQuery={searchQuery}
              filterBy={filterBy}
            />
          </div>

          <div className="sidebar">
            <TaskStats tasks={tasks} />

            {tasks.length > 0 && (
              <div className="bulk-actions">
                <h4>Bulk Actions</h4>
                <div className="bulk-buttons">
                  <button
                    onClick={bulkMarkCompleted}
                    className="bulk-button success"
                    disabled={tasks.every((task) => task.completed)}
                  >
                    ✓ Mark All Complete
                  </button>
                  <button
                    onClick={bulkDeleteCompleted}
                    className="bulk-button danger"
                    disabled={!tasks.some((task) => task.completed)}
                  >
                    🗑️ Delete Completed
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
