// src/App.tsx
import { useEffect } from "react";
import { Header } from "./components/Header";
import { TaskForm } from "./components/TaskForm";
import { TaskStats } from "./components/TaskStats";
import { TodoList } from "./components/TodoList";
import { Counter } from "./components/Counter";
import { useAppSelector } from "./store/hooks";
import { selectAllTasks } from "./store/slices/tasksSlice";

export function App() {
  const tasks = useAppSelector(selectAllTasks);
  const activeCount = tasks.filter((t) => !t.completed).length;

  useEffect(() => {
    document.title =
      activeCount > 0
        ? `(${activeCount}) Завдань залишилось | Task List`
        : "Всі справи виконано! 🎉 | Task List";
  }, [activeCount]);

  return (
    <main className="app-container">
      <Header />
      <TaskForm />
      <TaskStats />
      <TodoList />
      <Counter />
    </main>
  );
}

export default App;
