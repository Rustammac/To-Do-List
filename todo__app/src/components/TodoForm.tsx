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
          placeholder="новая задача..."
          className="flex-1 bg-[#111118] border border-[#222] rounded-xl px-4 py-3 text-[#f0f0f0] text-sm outline-none placeholder-[#333] font-mono focus:border-[#333] transition-colors"
        />
        <button
          type="submit"
          className="bg-[#1a1a24] border border-[#333] rounded-xl text-[#c8ff57] px-5 text-xl cursor-pointer hover:bg-[#c8ff57] hover:text-[#0a0a0f] transition-all duration-200"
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
            className="px-3 py-1 rounded-full text-[11px] border cursor-pointer font-mono transition-all duration-200"
            style={{
              borderColor: priority === p ? (p === "high" ? "#ff5757" : "#c8ff57") : "#222",
              background: priority === p ? (p === "high" ? "rgba(255,87,87,0.1)" : "rgba(200,255,87,0.1)") : "transparent",
              color: priority === p ? (p === "high" ? "#ff5757" : "#c8ff57") : "#444",
            }}
          >
            {p === "high" ? "⚡ высокий" : "· низкий"}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TodoForm;
