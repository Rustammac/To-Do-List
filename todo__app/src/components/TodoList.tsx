import type { Todo } from '../type';
import TodoItem from "./TodoItem.tsx";

interface TodoListProps {
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

function TodoList({ todos, setTodos }: TodoListProps) {
  return (
    <ul className="flex flex-col gap-2 list-none p-0 m-0">
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} setTodos={setTodos} todos={todos} />
      ))}
    </ul>
  );
}

export default TodoList;
