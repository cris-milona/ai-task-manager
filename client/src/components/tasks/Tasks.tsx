import { Typography, Box, useTheme } from "@mui/material";

import { isTaskCompleted } from "../../data/taskStatus";
import { TaskList } from "./TaskList";

import type { Task } from "@shared/types";
interface TasksProps {
  tasks: Task[];
  onSubtaskToggle: (taskId: string, subtaskId: string) => void;
}

export const Tasks = ({ tasks, onSubtaskToggle }: TasksProps) => {
  const theme = useTheme();
  const remaining = tasks.filter((task) => !isTaskCompleted(task)).length;

  return (
    <Box sx={{ mt: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            color: theme.palette.text.primary,
            mb: 0.5,
          }}
        >
          Your Tasks
        </Typography>
        <Typography
          variant="body2"
          noWrap
          sx={{ color: theme.palette.text.secondary }}
        >
          {remaining} {remaining === 1 ? "task" : "tasks"} to complete
        </Typography>
      </Box>
      <TaskList tasks={tasks} onSubtaskToggle={onSubtaskToggle} />
    </Box>
  );
};
