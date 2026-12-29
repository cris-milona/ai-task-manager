import type { Task } from "@shared/types";

// A task is complete once it has subtasks and all of them are ticked.
export const isTaskCompleted = ({ subtasks = [] }: Task) =>
  subtasks.length > 0 && subtasks.every((subtask) => subtask.completed);
