import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TodoItem from './components/TodoItem';
import TodoForm from './components/TodoForm';
import TodoFilters from './components/TodoFilters';

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) setTodos(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (task) => {
    if (task.trim() === "") return;
    setTodos([...todos, { id: uuidv4(), task, isDone: false }]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleDone = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
    ));
  };

  const editTodo = (id, newTask) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, task: newTask } : todo
    ));
  };

  const filteredTodos = todos
    .filter(todo => {
      if (filter === "done") return todo.isDone;
      if (filter === "pending") return !todo.isDone;
      return true;
    })
    .filter(todo => todo.task.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <TodoForm addTodo={addTodo} />
      <TodoFilters setFilter={setFilter} setSearch={setSearch} />
      <p>{todos.filter(t => t.isDone).length} of {todos.length} tasks done</p>
      <ul>
        {filteredTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleDone={toggleDone}
            editTodo={editTodo}
          />
        ))}
      </ul>
    </div>
  );
}