import { useEffect, useState } from "react";
import { TodoForm } from "./components/TodoForm/TodoForm";
import { TodoList } from "./components/TodoList/TodoList";
import { api } from "./api";

function App() {
  const [todos, setTodos] = useState([]);

  async function fetchTodos() {
    try {
      const data = await api.todos.getAll();
      setTodos(Array.isArray(data) ? data : []);
    } catch (error) {
      console.log("Failed to fetch todos.");
    }
  }

  useEffect(() => {
    fetchTodos();
  }, []);

  async function handleCreate(newTodo) {
    try {
      await api.todos.create(newTodo);
      await fetchTodos();
    } catch (error) {
      console.log("Failed to create todo.");
    }
  }

  async function handleDelete(id) {
    try {
      await api.todos.delete(id);
      await fetchTodos();
    } catch (error) {
      console.log("Failed to delete todo.");
    }
  }

  return (
    <div>
      <h1>Todo App</h1>
      <TodoForm onCreate={handleCreate} />
      <TodoList todos={todos} onDelete={handleDelete} />
    </div>
  );
}

export default App;
