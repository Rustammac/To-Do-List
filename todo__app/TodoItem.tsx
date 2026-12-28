import { useState } from "react";
import type { Todo } from "../type";

interface TodoItemProps {
  todo: Todo;
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

function TodoItem({ todo, todos, setTodos }: TodoItemProps) {
  const [removing, setRemoving] = useState(false);

  const toggleComplete = () => {
    setTodos(
      todos.map(t => t.id === todo.id ? { ...t, completed: !t.completed } : t)
    );
  };

  const handleDelete = () => {
    setRemoving(true);
    // берём свежий список (prev): пока идёт анимация, он мог измениться
    setTimeout(() => setTodos(prev => prev.filter(t => t.id !== todo.id)), 350);
  };

  return (
    <li
      className="flex items-center gap-3 px-4 py-3 rounded-xl border list-none"
      style={{
        background: "#09090b",
        borderColor: todo.priority === "high" ? "rgba(255,107,107,0.45)" : "#3f3f46",
        opacity: removing ? 0 : 1,
        transform: removing ? "translateX(40px) scaleY(0.5)" : "translateX(0) scaleY(1)",
        transition: "opacity 0.35s ease, transform 0.35s ease",
        animation: "slideIn 0.4s cubic-bezier(0.4,0,0.2,1)",
      }}
    >
      {/* Чекбокс и текст: одна кнопка, работает и с клавиатуры */}
      <button
        type="button"
        onClick={toggleComplete}
        aria-pressed={todo.completed}
        className="flex flex-1 min-w-0 items-center gap-3 text-left cursor-pointer"
      >
        <span
          className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 border-2 text-sm font-bold text-[#0a0a0f]"
          style={{
            borderColor: todo.completed ? "#c8ff57" : "#71717a",
            background: todo.completed ? "#c8ff57" : "transparent",
          }}
        >
          {todo.completed && "✓"}
        </span>
        <span className={`text-base break-words min-w-0 ${todo.completed ? "line-through text-zinc-500" : "text-zinc-100"}`}>
          {todo.text}
        </span>
      </button>

      {/* Метка приоритета */}
      {todo.priority === "high" && (
        <span className="text-xs text-[#ff6b6b] flex-shrink-0">⚡ Высокий</span>
      )}

      {/* Удаление: кнопка видна всегда, чтобы работала на телефоне */}
      <button
        type="button"
        onClick={handleDelete}
        aria-label={`Удалить задачу: ${todo.text}`}
        className="w-8 h-8 rounded-lg text-xl text-zinc-400 cursor-pointer flex-shrink-0 hover:text-[#ff6b6b] hover:bg-zinc-800 transition"
      >
        ×
      </button>
    </li>
  );
}

export default TodoItem;
