import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    if (taskName.trim() === "") {
      alert("Please enter a task");
      return;
    }

    if (editIndex === null) {
      // Create
      setTasks([...tasks, taskName]);
    } else {
      // Update
      const updatedTasks = [...tasks];
      updatedTasks[editIndex] = taskName;
      setTasks(updatedTasks);
      setEditIndex(null);
    }

    setTaskName("");
  }

  function editTask(index) {
    setTaskName(tasks[index]);
    setEditIndex(index);
  }

  function deleteTask(index) {
    const filteredTasks = tasks.filter((task, i) => i !== index);
    setTasks(filteredTasks);
  }

  return (
    <div className="container">
      <h1>React CRUD App</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter task"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />

        <button type="submit">
          {editIndex === null ? "Add Task" : "Update Task"}
        </button>
      </form>

      {tasks.length === 0 ? (
        <p>No tasks added yet</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Task Name</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{task}</td>
                <td>
                  <button className="edit-btn" onClick={() => editTask(index)}>
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;