import { useState } from 'react';

export default function TodoItem({ todo, deleteTodo, toggleDone, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState(todo.task);

  const handleEdit = () => {
    editTodo(todo.id, editedTask);
    setIsEditing(false);
  };

  return (
    <li className="card">
      {isEditing ? (
        <>
          <input
            value={editedTask}
            onChange={(e) => setEditedTask(e.target.value)}
          />
          <button onClick={handleEdit}>Save</button>
        </>
      ) : (
        <>
          <span className={todo.isDone ? "done" : ""}>{todo.task}</span>
          <button onClick={() => toggleDone(todo.id)}>
            {todo.isDone ? "Undo" : "Done"}
          </button>
          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button onClick={() => deleteTodo(todo.id)}>Delete</button>
        </>
      )}
    </li>
  );
}