// src/store/slices/tasksSlice.ts
import {
  createSelector,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { FilterStatus, Priority, Task } from "../../types";
import type { RootState } from "../store";

export const TASKS_STORAGE_KEY = "tasks_pv511";

const DEFAULT_TASKS: Task[] = [
  {
    id: 1,
    text: "Опанувати контрольовані та неконтрольовані елементи",
    completed: false,
    priority: "high",
    date: "2026-11-14",
  },
  {
    id: 2,
    text: "Навчитись використовувати хук useRef для DOM-фокусу",
    completed: true,
    priority: "normal",
    date: "2026-11-13",
  },
];

function loadInitialTasks(): Task[] {
  try {
    const saved = localStorage.getItem(TASKS_STORAGE_KEY);
    return saved ? (JSON.parse(saved) as Task[]) : DEFAULT_TASKS;
  } catch (error) {
    console.error("Помилка читання localStorage:", error);
    return DEFAULT_TASKS;
  }
}

interface TasksState {
  items: Task[];
  filter: FilterStatus;
}

interface AddTaskPayload {
  text: string;
  priority: Priority;
  date: string;
}

const initialState: TasksState = {
  items: loadInitialTasks(),
  filter: "all",
};

export const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask(state, action: PayloadAction<AddTaskPayload>) {
      const newTask: Task = {
        id: Date.now(),
        text: action.payload.text,
        priority: action.payload.priority,
        date: action.payload.date || undefined,
        completed: false,
      };
      // Immer дозволяє використовувати unshift() без мутації оригіналу
      state.items.unshift(newTask);
    },

    toggleTask(state, action: PayloadAction<number | string>) {
      const target = state.items.find((task) => task.id === action.payload);
      if (target) {
        target.completed = !target.completed;
      }
    },

    deleteTask(state, action: PayloadAction<number | string>) {
      state.items = state.items.filter((task) => task.id !== action.payload);
    },

    setFilter(state, action: PayloadAction<FilterStatus>) {
      state.filter = action.payload;
    },
  },
});

export const { addTask, toggleTask, deleteTask, setFilter } =
  tasksSlice.actions;

// Базові селектори
export const selectAllTasks = (state: RootState) => state.tasks.items;
export const selectTasksFilter = (state: RootState) => state.tasks.filter;

// Мемоізований селектор відфільтрованих завдань
export const selectFilteredTasks = createSelector(
  [selectAllTasks, selectTasksFilter],
  (items, filter) => {
    if (filter === "active") return items.filter((t) => !t.completed);
    if (filter === "completed") return items.filter((t) => t.completed);
    return items;
  }
);

export default tasksSlice.reducer;
