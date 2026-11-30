import { useEffect, useState } from "react";
import "./App.css";

async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.json();
}

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    request("/api/tasks")
      .then(setTasks)
      .catch((requestError) => setError(requestError.message));
  }, []);

  async function addTask(event) {
    event.preventDefault();
    setError("");
    try {
      const task = await request("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, priority, due_date: dueDate }),
      });
      setTasks((currentTasks) => [task, ...currentTasks]);
      setTitle("");
      setPriority("medium");
      setDueDate("");
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function toggleDone(task) {
    setError("");
    try {
      const updated = await request(`/api/tasks/${task.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: task.title,
          priority: task.priority,
          due_date: task.due_date,
          done: !task.done,
        }),
      });
      setTasks((currentTasks) =>
        currentTasks.map((item) => (item.id === updated.id ? updated : item)),
      );
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function saveEdit(task) {
    setError("");
    try {
      const updated = await request(`/api/tasks/${task.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editTitle,
          priority: task.priority,
          due_date: task.due_date,
          done: task.done,
        }),
      });
      setTasks((currentTasks) =>
        currentTasks.map((item) => (item.id === updated.id ? updated : item)),
      );
      setEditingId(null);
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function deleteTask(id) {
    setError("");
    try {
      await request(`/api/tasks/${id}`, { method: "DELETE" });
      setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
      setDeleteId(null);
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  const pendingCount = tasks.filter((task) => !task.done).length;
  const completedCount = tasks.length - pendingCount;
  const shownTasks = tasks.filter((task) => {
    if (filter === "active") return !task.done;
    if (filter === "done") return task.done;
    return true;
  });

  return (
    <main className="app">
      <h1>Task tracker</h1>

      <section className="summary-cards" aria-label="Task summary">
        <article className="summary-card">
          <span className="summary-label">Total</span>
          <strong className="summary-number">{tasks.length}</strong>
        </article>
        <article className="summary-card pending-card">
          <span className="summary-label">Pending</span>
          <strong className="summary-number">{pendingCount}</strong>
        </article>
        <article className="summary-card completed-card">
          <span className="summary-label">Completed</span>
          <strong className="summary-number">{completedCount}</strong>
        </article>
      </section>

      <form className="add-form" onSubmit={addTask}>
        <input
          aria-label="Task"
          className="task-input"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Task"
        />
        <select
          aria-label="Priority"
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
        >
          <option value="low">Low priority</option>
          <option value="medium">Medium priority</option>
          <option value="high">High priority</option>
        </select>
        <input
          aria-label="Due date"
          type="date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
        />
        <button className="button button-primary add-button" type="submit">
          Add
        </button>
      </form>

      <nav className="filters" aria-label="Filter tasks">
        {[
          ["all", "All"],
          ["active", "Active"],
          ["done", "Done"],
        ].map(([value, label]) => (
          <button
            aria-pressed={filter === value}
            className={`filter-button${filter === value ? " is-active" : ""}`}
            key={value}
            onClick={() => setFilter(value)}
            type="button"
          >
            {label}
          </button>
        ))}
      </nav>

      {error && <p className="error-message" role="alert">{error}</p>}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th scope="col">Task</th>
              <th scope="col">Priority</th>
              <th scope="col">Due</th>
              <th scope="col">Status</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {shownTasks.map((task) => {
              const isEditing = editingId === task.id;
              const isConfirmingDelete = deleteId === task.id;
              const rowClassName = [
                task.done ? "is-completed" : "",
                isEditing ? "is-editing" : "",
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <TaskRow
                  key={task.id}
                  task={task}
                  rowClassName={rowClassName}
                  isEditing={isEditing}
                  isConfirmingDelete={isConfirmingDelete}
                  editTitle={editTitle}
                  setEditTitle={setEditTitle}
                  saveEdit={saveEdit}
                  cancelEdit={() => setEditingId(null)}
                  startEdit={() => {
                    setDeleteId(null);
                    setEditingId(task.id);
                    setEditTitle(task.title);
                  }}
                  toggleDone={() => toggleDone(task)}
                  askDelete={() => setDeleteId(task.id)}
                  confirmDelete={() => deleteTask(task.id)}
                  cancelDelete={() => setDeleteId(null)}
                />
              );
            })}
          </tbody>
        </table>
        {shownTasks.length === 0 && <p className="empty-state">No tasks to show.</p>}
      </div>
    </main>
  );
}

function TaskRow({
  task,
  rowClassName,
  isEditing,
  isConfirmingDelete,
  editTitle,
  setEditTitle,
  saveEdit,
  cancelEdit,
  startEdit,
  toggleDone,
  askDelete,
  confirmDelete,
  cancelDelete,
}) {
  if (isConfirmingDelete) {
    return (
      <tr className="delete-confirmation-row">
        <td colSpan="5">
          <div className="delete-confirmation">
            <span>Delete this task?</span>
            <button className="button button-danger" onClick={confirmDelete} type="button">
              Yes
            </button>
            <button className="button button-neutral" onClick={cancelDelete} type="button">
              No
            </button>
          </div>
        </td>
      </tr>
    );
  }

  return (
    <tr className={rowClassName}>
      <td className="task-cell">
        {isEditing ? (
          <input
            aria-label={`Edit ${task.title}`}
            autoFocus
            className="edit-input"
            value={editTitle}
            onChange={(event) => setEditTitle(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                saveEdit(task);
              }
              if (event.key === "Escape") cancelEdit();
            }}
          />
        ) : (
          task.title
        )}
      </td>
      <td>
        <span className={`priority priority-${task.priority}`}>{task.priority}</span>
      </td>
      <td>{task.due_date || "—"}</td>
      <td>
        <span className={`status-badge ${task.done ? "status-completed" : "status-pending"}`}>
          {task.done ? "Completed" : "Pending"}
        </span>
      </td>
      <td>
        <div className="row-actions">
          {isEditing ? (
            <>
              <button className="button button-primary" onClick={() => saveEdit(task)} type="button">
                Save
              </button>
              <button className="button button-neutral" onClick={cancelEdit} type="button">
                Cancel
              </button>
            </>
          ) : (
            <>
              <button className="button button-neutral" onClick={startEdit} type="button">
                Edit
              </button>
              <button className="button button-neutral" onClick={toggleDone} type="button">
                {task.done ? "Reopen" : "Complete"}
              </button>
              <button className="button button-delete" onClick={askDelete} type="button">
                <svg aria-hidden="true" viewBox="0 0 16 16">
                  <path d="M3 4.5h10M6 4.5V3h4v1.5m2 0-.5 8h-7l-.5-8m3 2v3.5m2-3.5V10" />
                </svg>
                Delete
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
}
