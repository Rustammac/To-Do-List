import { useState } from "react";
import TodoForm from "./components/TodoForm.tsx";
import TodoList from "./components/TodoList.tsx";
import type { Todo } from "./type";

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  // ← обёртка над setTodos которая сохраняет в localStorage
  const handleSetTodos: React.Dispatch<React.SetStateAction<Todo[]>> = (value) => {
    setTodos(prev => {
      const next = typeof value === "function" ? value(prev) : value;
      localStorage.setItem("todos", JSON.stringify(next));
      return next;
    });
  };

  const completed = todos.filter(t => t.completed).length;
  const progress = todos.length ? Math.round((completed / todos.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-6 font-mono">
      <div className="w-full max-w-[480px]">
        <div className="mb-8">
          <h1 className="text-5xl font-black tracking-tighter text-[#f0f0f0] leading-none" style={{ fontFamily: "'Syne', sans-serif" }}>
            TODO<span className="text-[#c8ff57]">.</span>
          </h1>
          <p className="text-[#444] text-xs mt-2">{completed} из {todos.length} выполнено</p>
        </div>

        <div className="mb-8">
          <div className="h-[3px] bg-[#1a1a24] rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all duration-500"
              style={{ width: `${progress}%`, background: "linear-gradient(90deg, #c8ff57, #57ffc8)" }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-[11px] text-[#333]">прогресс</span>
            <span className="text-[11px] text-[#c8ff57] font-medium">{progress}%</span>
          </div>
        </div>

        <TodoForm setTodos={handleSetTodos} todos={todos} />
        <TodoList todos={todos} setTodos={handleSetTodos} />

        {todos.length === 0 && (
          <div className="text-center py-12 text-[#222] text-xs">добавь первую задачу ↑</div>
        )}
      </div>
    </div>
  );
}

export default App;