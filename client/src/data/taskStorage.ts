import type { Task } from "@shared/types";

const STORAGE_KEY = "ai-task-manager.tasks";

// Returns the fallback only when nothing usable is saved, so a list the user
// has cleared stays empty.
export const loadTasks = (fallback: Task[]): Task[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return fallback;

    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) ? (parsed as Task[]) : fallback;
  } catch (err) {
    console.error("Could not load saved tasks:", err);
    return fallback;
  }
};

export const saveTasks = (tasks: Task[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (err) {
    console.error("Could not save tasks:", err);
  }
};
