import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import { ThemeProvider, CssBaseline, Box, useMediaQuery } from "@mui/material";

import { theme } from "./styles/theme";
import { sampleTasks } from "./data/tasks";
import { loadTasks, saveTasks } from "./data/taskStorage";
import type { Task } from "@shared/types";

import { Home } from "./components/home/Home";
import { Tasks } from "./components/tasks/Tasks";
import { Sidebar } from "./components/Sidebar";
import { Settings } from "./components/settings/Settings";

export default function App() {
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks(sampleTasks));

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const sidebarOpen = isDesktop || mobileOpen;

  const handleTaskGenerated = (task: Task) => {
    setTasks((prev) => [...prev, task]);
  };

  const handleSubtaskToggle = (taskId: string, subtaskId: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              subtasks: task.subtasks?.map((subtask) =>
                subtask.id === subtaskId
                  ? { ...subtask, completed: !subtask.completed }
                  : subtask,
              ),
            }
          : task,
      ),
    );
  };

  const handleClearTasks = () => {
    setTasks([]);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "flex", minHeight: "100vh" }}>
        <Sidebar
          open={sidebarOpen}
          isDesktop={isDesktop}
          setMobileOpen={setMobileOpen}
        />
        <Box sx={{ flex: 1, minWidth: 0, p: 4 }}>
          <Routes>
            <Route
              path="/"
              element={
                <Home onTaskGenerated={handleTaskGenerated} tasks={tasks} />
              }
            />
            <Route
              path="/tasks"
              element={
                <Tasks tasks={tasks} onSubtaskToggle={handleSubtaskToggle} />
              }
            />
            <Route
              path="/settings"
              element={
                <Settings
                  hasTasks={tasks.length > 0}
                  onClearTasks={handleClearTasks}
                />
              }
            />
          </Routes>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
