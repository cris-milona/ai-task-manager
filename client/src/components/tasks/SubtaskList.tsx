import AutoAwesome from "@mui/icons-material/AutoAwesome";
import {
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Checkbox,
  Typography,
  Box,
  useTheme,
} from "@mui/material";

import type { Subtask } from "@shared/types";

interface SubtaskListProps {
  subtasks: Subtask[];
  onToggle: (subtaskId: string) => void;
}

export const SubtaskList = ({ subtasks, onToggle }: SubtaskListProps) => {
  const theme = useTheme();

  return (
    <Box sx={{ pl: 2, pr: 2, pb: 1 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
        <AutoAwesome
          sx={{ fontSize: 16, color: theme.palette.text.secondary }}
        />
        <Typography
          variant="overline"
          sx={{ color: theme.palette.text.secondary, fontWeight: 600 }}
        >
          Subtasks
        </Typography>
      </Box>
      <List dense disablePadding>
        {subtasks.map((subtask) => (
          <ListItem
            key={subtask.id}
            disablePadding
            sx={{
              borderRadius: 1,
              "&:hover": {
                backgroundColor: theme.palette.action.hover,
              },
            }}
          >
            <Box
              component="label"
              sx={{
                display: "flex",
                alignItems: "center",
                width: "100%",
                py: 0.5,
                cursor: "pointer",
              }}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <Checkbox
                  edge="start"
                  checked={subtask.completed || false}
                  onChange={() => onToggle(subtask.id)}
                  size="small"
                  sx={{
                    color: theme.palette.primary.main,
                    "&.Mui-checked": {
                      color: theme.palette.primary.main,
                    },
                  }}
                />
              </ListItemIcon>
              <ListItemText
                primary={subtask.title}
                slotProps={{
                  primary: {
                    sx: {
                      variant: "body2",
                      textDecoration: subtask.completed ? "line-through" : "none",
                      color: subtask.completed
                        ? theme.palette.text.disabled
                        : theme.palette.text.primary,
                    },
                  },
                }}
              />
            </Box>
          </ListItem>
        ))}
      </List>
    </Box>
  );
};
