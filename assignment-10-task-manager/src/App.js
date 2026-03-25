import { useState, useEffect } from "react";

// ── Single Task Item Component ──
function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 12,
      padding: "12px 16px",
      background: task.done ? "#f0fdf4" : "#fff",
      border: "1px solid",
      borderColor: task.done ? "#86efac" : "#e2e8f0",
      borderRadius: 10, marginBottom: 8,
      transition: "all .2s",
    }}>

      {/* Checkbox */}
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        style={{ width: 18, height: 18, cursor: "pointer" }}
      />

      {/* Task Text — strikethrough if done */}
      <span style={{
        flex: 1,
        textDecoration: task.done ? "line-through" : "none",
        color: task.done ? "#86efac" : "#1e293b",
        fontSize: ".95rem",
      }}>
        {task.text}
      </span>

      {/* Priority Badge */}
      <span style={{
        padding: "2px 8px", borderRadius: 10, fontSize: ".72rem", fontWeight: 600,
        background: task.priority === "high" ? "#fee2e2" : task.priority === "medium" ? "#fef9c3" : "#f0fdf4",
        color:      task.priority === "high" ? "#ef4444" : task.priority === "medium" ? "#ca8a04" : "#16a34a",
      }}>
        {task.priority}
      </span>

      {/* Delete Button */}
      <button
        onClick={() => onDelete(task.id)}
        style={{
          background: "none", border: "none",
          color: "#f87171", fontSize: "1.1rem",
          cursor: "pointer", lineHeight: 1,
        }}
        title="Delete"
      >
        ✕
      </button>
    </div>
  );
}

// ── Main App ──
export default function App() {
  // Load tasks from localStorage (or start empty)
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [inputText, setInputText]   = useState("");
  const [priority, setPriority]     = useState("medium");
  const [filter, setFilter]         = useState("all"); // "all" | "active" | "done"
  const [error, setError]           = useState("");

  // Save to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ── Add Task ──
  function addTask() {
    if (inputText.trim().length < 3) {
      setError("Task must be at least 3 characters!");
      return;
    }
    setError("");

    const newTask = {
      id:       Date.now(),
      text:     inputText.trim(),
      done:     false,
      priority: priority,
    };

    setTasks(prev => [...prev, newTask]);
    setInputText(""); // clear input
  }

  // ── Toggle Done ──
  function toggleTask(id) {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, done: !t.done } : t)
    );
  }

  // ── Delete Task ──
  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  // ── Clear Completed ──
  function clearDone() {
    setTasks(prev => prev.filter(t => !t.done));
  }

  // ── Filter Tasks ──
  const filteredTasks = tasks.filter(t => {
    if (filter === "active") return !t.done;
    if (filter === "done")   return t.done;
    return true;
  });

  const doneCount   = tasks.filter(t => t.done).length;
  const activeCount = tasks.length - doneCount;

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>📋 Task Manager</h1>

      {/* Progress bar */}
      <div style={styles.progressBar}>
        <div style={{
          ...styles.progressFill,
          width: tasks.length ? `${(doneCount / tasks.length) * 100}%` : "0%"
        }}/>
      </div>
      <p style={styles.progressText}>
        {doneCount} of {tasks.length} tasks completed
      </p>

      {/* ── Add Task Form ── */}
      <div style={styles.addForm}>
        <input
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          onKeyDown={e => e.key === "Enter" && addTask()}
          placeholder="Add a new task…"
          style={styles.addInput}
        />
        <select
          value={priority}
          onChange={e => setPriority(e.target.value)}
          style={styles.select}
        >
          <option value="high">🔴 High</option>
          <option value="medium">🟡 Medium</option>
          <option value="low">🟢 Low</option>
        </select>
        <button onClick={addTask} style={styles.addBtn}>+ Add</button>
      </div>

      {error && <p style={{ color: "#ef4444", fontSize: ".83rem", margin: "-4px 0 8px" }}>{error}</p>}

      {/* ── Filter Tabs ── */}
      <div style={styles.filters}>
        {["all", "active", "done"].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              ...styles.filterBtn,
              background: filter === f ? "#3b82f6" : "#f1f5f9",
              color:      filter === f ? "#fff"    : "#555",
            }}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
            {f === "active" && ` (${activeCount})`}
            {f === "done"   && ` (${doneCount})`}
          </button>
        ))}
      </div>

      {/* ── Task List ── */}
      {filteredTasks.length === 0
        ? <p style={styles.emptyMsg}>
            {filter === "done" ? "No completed tasks yet!" : "Add your first task above 🎯"}
          </p>
        : filteredTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))
      }

      {/* Clear completed */}
      {doneCount > 0 && (
        <button onClick={clearDone} style={styles.clearBtn}>
          🗑️ Clear {doneCount} completed
        </button>
      )}
    </div>
  );
}

const styles = {
  container:    { maxWidth:500, margin:"40px auto", padding:28, fontFamily:"Segoe UI,sans-serif", background:"#fff", borderRadius:16, boxShadow:"0 8px 40px rgba(0,0,0,.1)" },
  heading:      { textAlign:"center", marginBottom:8, fontSize:"1.6rem" },
  progressBar:  { height:6, background:"#e2e8f0", borderRadius:3, margin:"8px 0 4px", overflow:"hidden" },
  progressFill: { height:"100%", background:"#3b82f6", borderRadius:3, transition:"width .4s" },
  progressText: { textAlign:"center", fontSize:".8rem", color:"#94a3b8", marginBottom:20 },
  addForm:      { display:"flex", gap:8, marginBottom:6 },
  addInput:     { flex:1, padding:"10px 12px", border:"2px solid #e2e8f0", borderRadius:8, fontSize:".92rem", outline:"none" },
  select:       { padding:"8px", border:"2px solid #e2e8f0", borderRadius:8, fontSize:".85rem", cursor:"pointer" },
  addBtn:       { padding:"10px 18px", background:"#3b82f6", color:"#fff", border:"none", borderRadius:8, fontWeight:700, cursor:"pointer", fontSize:".9rem" },
  filters:      { display:"flex", gap:8, margin:"12px 0 16px" },
  filterBtn:    { flex:1, padding:"7px", border:"none", borderRadius:7, cursor:"pointer", fontWeight:600, fontSize:".82rem", transition:"all .2s" },
  emptyMsg:     { textAlign:"center", color:"#94a3b8", padding:"32px 0" },
  clearBtn:     { marginTop:12, width:"100%", padding:"9px", background:"#fee2e2", color:"#ef4444", border:"none", borderRadius:8, cursor:"pointer", fontWeight:600 },
};