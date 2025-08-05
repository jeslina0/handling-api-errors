export function TodoListItem({ todo, onDelete }) {
  return (
    <li>
      <span>{todo.name}</span>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  );
}
