export const initialTodos = [
  { id: 0, text: "12/16 밋업", completed: true },
  { id: 1, text: "교수님께 연락", completed: false },
  { id: 2, text: "Hashi PR 올머지", completed: false },
];

let nextId = 3;

export function createTodo(text) {
  return {
    id: nextId++,
    text,
    completed: false,
  };
}
