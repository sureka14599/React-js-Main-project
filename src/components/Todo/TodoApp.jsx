import React, { useState } from "react";
import useLocalStorage from "../../hooks/useLocalStorage.jsx";
import "./todo.css";

function TodoApp() {
  const [todos, setTodos] = useLocalStorage("todos", []);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
      setInput("");
    }
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "all") return true;
    return filter === "completed" ? todo.completed : !todo.completed;
  });

  return (
    <div className="todo-container">
      <h1>Todo List</h1>
      <p>Day 6: State Management + Day 5: List Rendering & Filter</p>

      <div className="todo-input-container">
        <input
          className="todo-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
          placeholder="Add a new task..."
        />
        <button className="btn-primary" onClick={addTodo}>
          Add Task
        </button>
      </div>

      <div className="todo-filters">
        <button
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All ({todos.length})
        </button>

        <button
          className={`filter-btn ${filter === "active" ? "active" : ""}`}
          onClick={() => setFilter("active")}
        >
          Active ({todos.filter((t) => !t.completed).length})
        </button>

        <button
          className={`filter-btn ${filter === "completed" ? "active" : ""}`}
          onClick={() => setFilter("completed")}
        >
          Completed ({todos.filter((t) => t.completed).length})
        </button>
      </div>

      <div className="todo-list">
        {filteredTodos.length ? (
          filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              todos={todos}
              setTodos={setTodos}
            />
          ))
        ) : (
          <p className="empty-text">No tasks match this filter</p>
        )}
      </div>
    </div>
  );
}

function TodoItem({ todo, todos, setTodos }) {
  const toggleComplete = () => {
    setTodos(
      todos.map((t) =>
        t.id === todo.id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTodo = () => {
    if (window.confirm("Delete this task?")) {
      setTodos(todos.filter((t) => t.id !== todo.id));
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={toggleComplete}
      />

      <span className="todo-text">{todo.text}</span>

      <div className="todo-actions">
        <button className="btn-edit" onClick={toggleComplete}>
          {todo.completed ? "Undo" : "Done"}
        </button>
        <button className="btn-delete" onClick={deleteTodo}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoApp;
