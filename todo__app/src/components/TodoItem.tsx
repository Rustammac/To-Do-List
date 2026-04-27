import { useState } from "react";
import type { Todo } from "../type";

interface TodoItemProps {
  todo: Todo;
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

function TodoItem({ todo, todos, setTodos }: TodoItemProps) {
  const [removing, setRemoving] = useState(false);
  const [visible, setVisible] = useState(true);

  const toggleComplete = () => {
    setTodos(
      todos.map(t => t.id === todo.id ? { ...t, completed: !t.completed } : t)
    );
  };

  const handleDelete = () => {
    setRemoving(true);
    setTimeout(() => {
      setVisible(false);
      setTodos(todos.filter(t => t.id !== todo.id));
    }, 350);
  };

  if (!visible) return null;

  return (
    <li
      className="flex items-center gap-3 px-4 py-3 rounded-xl border group list-none transition-all duration-350"
      style={{
        background: "#0f0f18",
        borderColor: todo.priority === "high" ? "rgba(255,87,87,0.15)" : "#1a1a24",
        opacity: removing ? 0 : 1,
        transform: removing ? "translateX(40px) scaleY(0.5)" : "translateX(0) scaleY(1)",
        transition: "opacity 0.35s ease, transform 0.35s ease",
        animation: "slideIn 0.4s cubic-bezier(0.4,0,0.2,1)",
      }}
    >
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Checkbox */}
      <div
        onClick={toggleComplete}
        className="w-[18px] h-[18px] rounded-md flex items-center justify-center flex-shrink-0 cursor-pointer transition-all duration-200"
        style={{
          border: `1.5px solid ${todo.completed ? "#c8ff57" : "#333"}`,
          background: todo.completed ? "#c8ff57" : "transparent",
        }}
      >
        {todo.completed && (
          <span className="text-[10px] font-bold text-[#0a0a0f]">✓</span>
        )}
      </div>

      {/* Text */}
      <span
        onClick={toggleComplete}
        className="flex-1 text-sm cursor-pointer transition-all duration-200"
        style={{
          color: todo.completed ? "#333" : "#d0d0d0",
          textDecoration: todo.completed ? "line-through" : "none",
        }}
      >
        {todo.text}
      </span>

      {/* Priority badge */}
      {todo.priority === "high" && (
        <span className="text-[10px] text-[#ff5757] flex-shrink-0">⚡</span>
      )}

      {/* Delete button — появляется при hover */}
      <button
        onClick={handleDelete}
        className="text-[#333] bg-transparent border-none cursor-pointer text-lg px-0.5 flex-shrink-0 opacity-0 group-hover:opacity-100 hover:text-[#ff5757] transition-all duration-200"
      >
        ×
      </button>
    </li>
  );
}

export default TodoItem;
