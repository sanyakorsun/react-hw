// src/components/TodoList.tsx
import { useAppSelector } from "../store/hooks";
import {
  selectFilteredTasks,
  selectTasksFilter,
} from "../store/slices/tasksSlice";
import type { FilterStatus } from "../types";
import { TodoItem } from "./TodoItem";

const EMPTY_MESSAGES: Record<
  FilterStatus,
  { icon: string; title: string; subtitle: string }
> = {
  all: {
    icon: "✨",
    title: "Список завдань порожній",
    subtitle: "Додайте нове завдання вище, щоб розпочати свій продуктивний день!",
  },
  active: {
    icon: "🎉",
    title: "Немає активних завдань",
    subtitle: "Усі завдання виконано або додайте нове завдання у формі вище.",
  },
  completed: {
    icon: "📝",
    title: "Ще немає виконаних завдань",
    subtitle: "Позначте завдання виконаним, і воно з'явиться у цьому фільтрі.",
  },
};

export function TodoList() {
  const tasks = useAppSelector(selectFilteredTasks);
  const currentFilter = useAppSelector(selectTasksFilter);

  if (tasks.length === 0) {
    const emptyState = EMPTY_MESSAGES[currentFilter];

    return (
      <div className="todo-list-empty">
        <div className="todo-list-empty__icon">{emptyState.icon}</div>
        <h3 className="todo-list-empty__title">{emptyState.title}</h3>
        <p className="todo-list-empty__subtitle">{emptyState.subtitle}</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <TodoItem key={task.id} task={task} />
      ))}
    </ul>
  );
}
