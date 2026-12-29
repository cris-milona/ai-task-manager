import { useState } from "react";

import {
  Box,
  Typography,
  Paper,
  Switch,
  Divider,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  useTheme,
} from "@mui/material";

interface SettingRowProps {
  label: string;
  description: string;
  children: React.ReactNode;
}

const SettingRow = ({ label, description, children }: SettingRowProps) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        alignItems: { xs: "flex-start", sm: "center" },
        justifyContent: "space-between",
        py: 2,
        gap: 4,
      }}
    >
      <Box>
        <Typography sx={{ fontWeight: 500 }}>{label}</Typography>
        <Typography
          variant="caption"
          sx={{ color: theme.palette.text.secondary }}
        >
          {description}
        </Typography>
      </Box>
      {children}
    </Box>
  );
};

interface SettingsProps {
  hasTasks: boolean;
  onClearTasks: () => void;
}

export const Settings = ({ hasTasks, onClearTasks }: SettingsProps) => {
  const theme = useTheme();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleConfirmClear = () => {
    onClearTasks();
    setConfirmOpen(false);
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
          Settings
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: theme.palette.text.secondary }}
        >
          Manage your preferences
        </Typography>
      </Box>

      <Paper
        elevation={0}
        sx={{
          border: "1px solid",
          borderColor: theme.palette.divider,
          borderRadius: 3,
        }}
      >
        <Box sx={{ px: 3, py: 2 }}>
          <Typography
            variant="overline"
            sx={{ color: theme.palette.text.secondary, fontWeight: 600 }}
          >
            Language
          </Typography>
          <SettingRow
            label="AI language"
            description="Language used for AI-generated content"
          >
            <Typography variant="body2">English</Typography>
          </SettingRow>
        </Box>

        <Divider />

        <Box sx={{ px: 3, py: 2 }}>
          <Typography
            variant="overline"
            sx={{ color: theme.palette.text.secondary, fontWeight: 600 }}
          >
            Notifications
          </Typography>
          <SettingRow
            label="Enable notifications"
            description="Coming soon"
          >
            <Switch
              checked
              disabled
              slotProps={{ input: { "aria-label": "Enable notifications" } }}
            />
          </SettingRow>
        </Box>

        <Divider />

        <Box sx={{ px: 3, py: 2 }}>
          <Typography
            variant="overline"
            sx={{ color: theme.palette.text.secondary, fontWeight: 600 }}
          >
            Danger zone
          </Typography>
          <SettingRow
            label="Clear all tasks"
            description="Permanently delete all your tasks"
          >
            <Button
              variant="outlined"
              color="error"
              size="small"
              onClick={() => setConfirmOpen(true)}
              disabled={!hasTasks}
              sx={{ borderRadius: 2 }}
            >
              Clear all
            </Button>
          </SettingRow>
        </Box>
      </Paper>

      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        aria-labelledby="clear-tasks-title"
        aria-describedby="clear-tasks-description"
      >
        <DialogTitle id="clear-tasks-title">Clear all tasks?</DialogTitle>
        <DialogContent>
          <DialogContentText id="clear-tasks-description">
            This permanently deletes all your tasks. You can't undo it.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)} autoFocus>
            Cancel
          </Button>
          <Button color="error" onClick={handleConfirmClear}>
            Clear all
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
