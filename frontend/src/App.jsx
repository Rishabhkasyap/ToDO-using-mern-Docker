import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:8080/api/todos";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await axios.get(API);
    setTodos(res.data);
  };

  const addTodo = async () => {
    if (!text.trim()) return;
    await axios.post(API, { text });
    setText("");
    fetchTodos();
  };

  const toggleTodo = async (id, completed) => {
    await axios.put(`${API}/${id}`, { completed: !completed });
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTodos();
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🐳 Docker Todo App</h1>
      <p style={styles.subtitle}>Built with MERN + Docker</p>

      <div style={styles.inputBox}>
        <input
          style={styles.input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && addTodo()}
          placeholder="Add a new todo..."
        />
        <button style={styles.addBtn} onClick={addTodo}>
          Add
        </button>
      </div>

      <div style={styles.list}>
        {todos.length === 0 && (
          <p style={styles.empty}>No todos yet! Add one above 👆</p>
        )}
        {todos.map((todo) => (
          <div key={todo._id} style={styles.todoItem}>
            <span
              onClick={() => toggleTodo(todo._id, todo.completed)}
              style={{
                ...styles.todoText,
                textDecoration: todo.completed ? "line-through" : "none",
                color: todo.completed ? "#aaa" : "#333",
                cursor: "pointer",
              }}
            >
              {todo.completed ? "✅" : "⬜"} {todo.text}
            </span>
            <button
              style={styles.deleteBtn}
              onClick={() => deleteTodo(todo._id)}
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

      <p style={styles.footer}>
        {todos.filter((t) => t.completed).length}/{todos.length} completed
      </p>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "40px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    background: "#f0f0f0",
    minHeight: "100vh",
  },
  title: {
    textAlign: "center",
    color: "#2b2d42",
    fontSize: "2rem",
    marginBottom: "5px",
  },
  subtitle: {
    textAlign: "center",
    color: "#888",
    marginBottom: "30px",
  },
  inputBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "1rem",
  },
  addBtn: {
    padding: "12px 24px",
    background: "#2b2d42",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "1rem",
  },
  list: {
    background: "white",
    borderRadius: "10px",
    padding: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  todoItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px",
    borderBottom: "1px solid #eee",
  },
  todoText: {
    fontSize: "1rem",
    flex: 1,
  },
  deleteBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "1.2rem",
  },
  empty: {
    textAlign: "center",
    color: "#888",
    padding: "20px",
  },
  footer: {
    textAlign: "center",
    color: "#888",
    marginTop: "15px",
  },
};