import { useState } from "react";
import TodoForm from "./components/TodoForm.tsx";
import TodoList from "./components/TodoList.tsx";
import type { Todo } from "./type";

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  // обёртка над setTodos, которая сохраняет список в localStorage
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
    <main className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-[520px] rounded-3xl border border-zinc-800 bg-zinc-900/60 p-5 sm:p-8">
        <header className="mb-6">
          <h1 className="text-5xl font-extrabold tracking-tight leading-none" style={{ fontFamily: "'Syne', sans-serif" }}>
            TODO<span className="text-[#c8ff57]">.</span>
          </h1>
          <p className="text-zinc-400 text-sm mt-3">Выполнено {completed} из {todos.length}</p>
        </header>

        <div className="mb-6">
          <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all duration-500"
              style={{ width: `${progress}%`, background: "linear-gradient(90deg, #c8ff57, #57ffc8)" }}
            />
          </div>
          <div className="flex justify-between mt-2 text-sm">
            <span className="text-zinc-400">Прогресс</span>
            <span className="text-[#c8ff57] font-semibold">{progress}%</span>
          </div>
        </div>

        <TodoForm setTodos={handleSetTodos} todos={todos} />
        <TodoList todos={todos} setTodos={handleSetTodos} />

        {todos.length === 0 && (
          <p className="text-center py-8 text-zinc-400 text-sm">Задач пока нет. Добавь первую ↑</p>
        )}
      </div>
    </main>
  );
}

export default App;
