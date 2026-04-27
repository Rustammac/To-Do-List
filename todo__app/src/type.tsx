export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  priority: "low" | "high";
}