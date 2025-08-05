import { TodoListItem } from "../TodoListItem/TodoListItem";

export function TodoList({ todos, onUpdate, onDelete }) {
  return (
    <ul>
      {todos.map((todo) => (
        <TodoListItem
          key={todo.id}
          todo={todo}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
