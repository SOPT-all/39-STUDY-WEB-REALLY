import { useState } from "react";
import { initialTodos, createTodo } from "./todos.js";

export default function TodoList() {
  const [todos, setTodos] = useState(initialTodos);
  const [showActive, setShowActive] = useState(false);

  const activeTodos = todos.filter((todo) => !todo.completed);
  const visibleTodos = showActive ? activeTodos : todos;

  function handleAdd(newTodo) {
    setTodos((prevTodos) => [...prevTodos, newTodo]);
  }

  return (
    <section>
      <h1>Hwang's 이번 주 할 일</h1>

      <label>
        <input
          type="checkbox"
          checked={showActive}
          onChange={(event) => setShowActive(event.target.checked)}
        />
        미완료만 보기
      </label>

      <NewTodo onAdd={handleAdd} />

      <ul>
        {visibleTodos.map((todo) => (
          <li key={todo.id}>
            {todo.completed ? <s>{todo.text}</s> : todo.text}
          </li>
        ))}
      </ul>

      <footer>아직 남은 할 일 {activeTodos.length}개</footer>
    </section>
  );
}

function NewTodo({ onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const nextText = text.trim();
    if (!nextText) return;

    onAdd(createTodo(nextText));
    setText("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        New 할 일{" "}
        <input value={text} onChange={(event) => setText(event.target.value)} />
      </label>
      <button type="submit" disabled={!text.trim()}>
        추가
      </button>
    </form>
  );
}
