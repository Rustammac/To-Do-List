import { useState } from "react";
import type { Todo } from "../type";

type TodoFormProps = {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
};

function TodoForm({ todos, setTodos }: TodoFormProps) {
  const [task, setTask] = useState("");
  const [priority, setPriority] = useState<"low" | "high">("low");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!task.trim()) return;
    setTodos([...todos, { id: Date.now(), text: task, completed: false, priority }]);
    setTask("");
  };

  return (
    <div className="mb-6">
      <form onSubmit={handleSubmit} className="flex gap-2 mb-2">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Новая задача..."
          aria-label="Новая задача"
          className="flex-1 min-w-0 bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 text-base text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-[#c8ff57] transition-colors"
        />
        <button
          type="submit"
          aria-label="Добавить задачу"
          className="bg-[#c8ff57] rounded-xl text-[#0a0a0f] px-5 text-2xl font-semibold cursor-pointer hover:brightness-90 transition"
        >
          +
        </button>
      </form>

      {/* Priority selector */}
      <div className="flex gap-2">
        {(["low", "high"] as const).map(p => (
          <button
            key={p}
            type="button"
            onClick={() => setPriority(p)}
            aria-pressed={priority === p}
            className="px-4 py-1.5 rounded-full text-sm border cursor-pointer transition-all duration-200"
            style={{
              borderColor: priority === p ? (p === "high" ? "#ff6b6b" : "#c8ff57") : "#3f3f46",
              background: priority === p ? (p === "high" ? "rgba(255,87,87,0.1)" : "rgba(200,255,87,0.1)") : "transparent",
              color: priority === p ? (p === "high" ? "#ff6b6b" : "#c8ff57") : "#a1a1aa",
            }}
          >
            {p === "high" ? "⚡ Высокий" : "Обычный"}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TodoForm;
