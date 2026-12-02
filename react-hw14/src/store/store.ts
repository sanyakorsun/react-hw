// src/store/store.ts
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./slices/counterSlice";
import tasksReducer, { TASKS_STORAGE_KEY } from "./slices/tasksSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    tasks: tasksReducer,
  },
});

// Зберігаємо у localStorage лише коли змінився масив tasks.items
let previousTasks = store.getState().tasks.items;

store.subscribe(() => {
  const currentTasks = store.getState().tasks.items;
  if (currentTasks !== previousTasks) {
    previousTasks = currentTasks;
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(currentTasks));
    } catch (error) {
      console.error("Помилка збереження в localStorage:", error);
    }
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
