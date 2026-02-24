import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Paper,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Tooltip,
  Switch,
  FormControlLabel,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  ListItemSecondaryAction,
  Badge,
  useTheme,
} from "@mui/material";
import {
  Code as CodeIcon,
  Close as CloseIcon,
  Settings as SettingsIcon,
  PlayArrow as PlayArrowIcon,
  Stop as StopIcon,
  Refresh as RefreshIcon,
  Info as InfoIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  CheckCircle as CheckCircleIcon,
  DataUsage as DataUsageIcon,
  Storage as StorageIcon,
  Devices as DevicesIcon,
  Build as BuildIcon,
  BugReport as BugReportIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
} from "@mui/icons-material";

const DemoModeManager = ({
  isDemoMode = false,
  onToggleDemoMode,
  demoSettings = {
    dataGenerationEnabled: true,
    dataGenerationInterval: 30, // minutes
    dataGenerationTypes: ["equipment", "maintenance", "boards"],
    randomFailures: false,
    showDemoIndicator: true,
    restrictedFeatures: ["delete", "export", "admin"],
    demoTimeout: 60, // minutes
    sampleDataSize: "medium", // small, medium, large
  },
  onUpdateDemoSettings,
}) => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [localSettings, setLocalSettings] = useState(demoSettings);
  const [activeTab, setActiveTab] = useState("general");
  const [demoTimeRemaining, setDemoTimeRemaining] = useState(
    demoSettings.demoTimeout * 60
  ); // in seconds

  // Update local settings when props change
  useEffect(() => {
    setLocalSettings(demoSettings);
  }, [demoSettings]);

  // Handle countdown timer for demo mode
  useEffect(() => {
    let timer;
    if (isDemoMode && demoSettings.demoTimeout > 0) {
      timer = setInterval(() => {
        setDemoTimeRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            // Here you would typically call a function to exit demo mode
            if (onToggleDemoMode) {
              onToggleDemoMode(false);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timer) {
        clearInterval(timer);
      }
    };
  }, [isDemoMode, demoSettings.demoTimeout, onToggleDemoMode]);

  // Format time remaining
  const formatTimeRemaining = () => {
    const hours = Math.floor(demoTimeRemaining / 3600);
    const minutes = Math.floor((demoTimeRemaining % 3600) / 60);
    const seconds = demoTimeRemaining % 60;

    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  // Handle dialog open
  const handleOpen = () => {
    setOpen(true);
  };

  // Handle dialog close
  const handleClose = () => {
    setOpen(false);
  };

  // Handle tab change
  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  // Handle settings change
  const handleSettingsChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "dataGenerationTypes") {
      // Handle multi-select
      const types = Array.isArray(value) ? value : [value];
      setLocalSettings((prev) => ({
        ...prev,
        dataGenerationTypes: types,
      }));
    } else {
      setLocalSettings((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  // Handle save settings
  const handleSaveSettings = () => {
    if (onUpdateDemoSettings) {
      onUpdateDemoSettings(localSettings);
    }
  };

  // Handle toggle demo mode
  const handleToggleDemoMode = () => {
    if (onToggleDemoMode) {
      onToggleDemoMode(!isDemoMode);
    }

    // Reset timer if turning on demo mode
    if (!isDemoMode) {
      setDemoTimeRemaining(localSettings.demoTimeout * 60);
    }
  };

  // Handle reset demo data
  const handleResetDemoData = () => {
    // This would typically call a function to reset demo data
    console.log("Resetting demo data");
  };

  return (
    <>
      <Tooltip title={isDemoMode ? "Demo Mode Active" : "Enable Demo Mode"}>
        <IconButton
          onClick={handleOpen}
          color={isDemoMode ? "secondary" : "default"}
        >
          <Badge variant="dot" color="secondary" invisible={!isDemoMode}>
            <CodeIcon />
          </Badge>
        </IconButton>
      </Tooltip>

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography variant="h6">Demo Mode Manager</Typography>
            <IconButton onClick={handleClose} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent dividers>
          <Grid container spacing={2}>
            {/* Sidebar */}
            <Grid item xs={12} md={3}>
              <Paper sx={{ p: 2 }}>
                <List component="nav" sx={{ p: 0 }}>
                  <ListItemButton
                    selected={activeTab === "general"}
                    onClick={() => handleTabChange("general")}
                  >
                    <ListItemIcon>
                      <SettingsIcon />
                    </ListItemIcon>
                    <ListItemText primary="General" />
                  </ListItemButton>

                  <ListItemButton
                    selected={activeTab === "data"}
                    onClick={() => handleTabChange("data")}
                  >
                    <ListItemIcon>
                      <DataUsageIcon />
                    </ListItemIcon>
                    <ListItemText primary="Data Generation" />
                  </ListItemButton>

                  <ListItemButton
                    selected={activeTab === "restrictions"}
                    onClick={() => handleTabChange("restrictions")}
                  >
                    <ListItemIcon>
                      <VisibilityOffIcon />
                    </ListItemIcon>
                    <ListItemText primary="Restrictions" />
                  </ListItemButton>

                  <ListItemButton
                    selected={activeTab === "advanced"}
                    onClick={() => handleTabChange("advanced")}
                  >
                    <ListItemIcon>
                      <BuildIcon />
                    </ListItemIcon>
                    <ListItemText primary="Advanced" />
                  </ListItemButton>
                </List>

                <Divider sx={{ my: 2 }} />

                <Button
                  fullWidth
                  variant={isDemoMode ? "outlined" : "contained"}
                  color={isDemoMode ? "error" : "primary"}
                  startIcon={isDemoMode ? <StopIcon /> : <PlayArrowIcon />}
                  onClick={handleToggleDemoMode}
                  sx={{ mb: 1 }}
                >
                  {isDemoMode ? "Exit Demo Mode" : "Start Demo Mode"}
                </Button>

                {isDemoMode && (
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<RefreshIcon />}
                    onClick={handleResetDemoData}
                  >
                    Reset Demo Data
                  </Button>
                )}
              </Paper>
            </Grid>

            {/* Content */}
            <Grid item xs={12} md={9}>
              <Paper sx={{ p: 3, height: "100%" }}>
                {/* General Tab */}
                {activeTab === "general" && (
                  <>
                    <Typography variant="h6" gutterBottom>
                      Demo Mode Status
                    </Typography>

                    <Box sx={{ mb: 3 }}>
                      <Paper
                        elevation={3}
                        sx={{
                          p: 2,
                          bgcolor: isDemoMode
                            ? theme.palette.success.light
                            : theme.palette.grey[100],
                          color: isDemoMode
                            ? theme.palette.success.contrastText
                            : theme.palette.text.primary,
                        }}
                      >
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          {isDemoMode ? (
                            <CheckCircleIcon sx={{ mr: 1, fontSize: 28 }} />
                          ) : (
                            <InfoIcon sx={{ mr: 1, fontSize: 28 }} />
                          )}
                          <Typography variant="h6">
                            {isDemoMode
                              ? "Demo Mode Active"
                              : "Demo Mode Inactive"}
                          </Typography>
                        </Box>

                        {isDemoMode && (
                          <Box sx={{ mt: 2 }}>
                            <Typography variant="body2" gutterBottom>
                              Demo session will expire in:
                            </Typography>
                            <Typography
                              variant="h5"
                              fontFamily="monospace"
                              fontWeight="bold"
                            >
                              {formatTimeRemaining()}
                            </Typography>
                          </Box>
                        )}

                        <Typography variant="body2" sx={{ mt: 1 }}>
                          {isDemoMode
                            ? "You are currently using the application in demo mode with sample data."
                            : "Enable demo mode to explore the application with sample data."}
                        </Typography>
                      </Paper>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box>
                      <Typography variant="subtitle1" gutterBottom>
                        Demo Mode Settings
                      </Typography>

                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                          <FormControl fullWidth sx={{ mb: 2 }}>
                            <InputLabel>Demo Timeout</InputLabel>
                            <Select
                              value={localSettings.demoTimeout}
                              onChange={handleSettingsChange}
                              name="demoTimeout"
                              label="Demo Timeout"
                            >
                              <MenuItem value={15}>15 minutes</MenuItem>
                              <MenuItem value={30}>30 minutes</MenuItem>
                              <MenuItem value={60}>1 hour</MenuItem>
                              <MenuItem value={120}>2 hours</MenuItem>
                              <MenuItem value={240}>4 hours</MenuItem>
                              <MenuItem value={0}>No timeout</MenuItem>
                            </Select>
                          </FormControl>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                          <FormControl fullWidth sx={{ mb: 2 }}>
                            <InputLabel>Sample Data Size</InputLabel>
                            <Select
                              value={localSettings.sampleDataSize}
                              onChange={handleSettingsChange}
                              name="sampleDataSize"
                              label="Sample Data Size"
                            >
                              <MenuItem value="small">
                                Small (10-20 items)
                              </MenuItem>
                              <MenuItem value="medium">
                                Medium (50-100 items)
                              </MenuItem>
                              <MenuItem value="large">
                                Large (200+ items)
                              </MenuItem>
                            </Select>
                          </FormControl>
                        </Grid>
                      </Grid>

                      <FormControlLabel
                        control={
                          <Switch
                            checked={localSettings.showDemoIndicator}
                            onChange={handleSettingsChange}
                            name="showDemoIndicator"
                            color="primary"
                          />
                        }
                        label="Show demo mode indicator"
                      />
                    </Box>
                  </>
                )}

                {/* Data Generation Tab */}
                {activeTab === "data" && (
                  <>
                    <Typography variant="h6" gutterBottom>
                      Data Generation Settings
                    </Typography>

                    <Box sx={{ mb: 3 }}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={localSettings.dataGenerationEnabled}
                            onChange={handleSettingsChange}
                            name="dataGenerationEnabled"
                            color="primary"
                          />
                        }
                        label="Enable automatic data generation"
                      />

                      <Box sx={{ ml: 4, mt: 1 }}>
                        <FormControl
                          fullWidth
                          sx={{ mb: 2 }}
                          disabled={!localSettings.dataGenerationEnabled}
                        >
                          <InputLabel>Generation Interval</InputLabel>
                          <Select
                            value={localSettings.dataGenerationInterval}
                            onChange={handleSettingsChange}
                            name="dataGenerationInterval"
                            label="Generation Interval"
                          >
                            <MenuItem value={5}>Every 5 minutes</MenuItem>
                            <MenuItem value={15}>Every 15 minutes</MenuItem>
                            <MenuItem value={30}>Every 30 minutes</MenuItem>
                            <MenuItem value={60}>Every hour</MenuItem>
                          </Select>
                        </FormControl>
                      </Box>
                    </Box>

                    <Box sx={{ mb: 3 }}>
                      <Typography variant="subtitle1" gutterBottom>
                        Data Types to Generate
                      </Typography>

                      <FormControl
                        fullWidth
                        sx={{ mb: 2 }}
                        disabled={!localSettings.dataGenerationEnabled}
                      >
                        <InputLabel>Data Types</InputLabel>
                        <Select
                          multiple
                          value={localSettings.dataGenerationTypes}
                          onChange={handleSettingsChange}
                          name="dataGenerationTypes"
                          label="Data Types"
                          renderValue={(selected) => (
                            <Box
                              sx={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: 0.5,
                              }}
                            >
                              {selected.map((value) => (
                                <Chip key={value} label={value} />
                              ))}
                            </Box>
                          )}
                        >
                          <MenuItem value="equipment">Equipment</MenuItem>
                          <MenuItem value="maintenance">
                            Maintenance Records
                          </MenuItem>
                          <MenuItem value="boards">Boards</MenuItem>
                          <MenuItem value="users">Users</MenuItem>
                          <MenuItem value="notifications">
                            Notifications
                          </MenuItem>
                        </Select>
                      </FormControl>
                    </Box>

                    <Box sx={{ mb: 3 }}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={localSettings.randomFailures}
                            onChange={handleSettingsChange}
                            name="randomFailures"
                            color="primary"
                          />
                        }
                        label="Simulate random failures and errors"
                      />

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ ml: 4 }}
                      >
                        This will occasionally generate error states to
                        demonstrate error handling.
                      </Typography>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box>
                      <Typography variant="subtitle1" gutterBottom>
                        Sample Data Preview
                      </Typography>

                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={4}>
                          <Paper sx={{ p: 2, textAlign: "center" }}>
                            <StorageIcon
                              sx={{
                                fontSize: 40,
                                color: "primary.main",
                                mb: 1,
                              }}
                            />
                            <Typography variant="h6">Equipment</Typography>
                            <Typography variant="h4" color="primary">
                              {localSettings.sampleDataSize === "small"
                                ? "15"
                                : localSettings.sampleDataSize === "medium"
                                ? "75"
                                : "250"}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              sample items
                            </Typography>
                          </Paper>
                        </Grid>

                        <Grid item xs={12} sm={4}>
                          <Paper sx={{ p: 2, textAlign: "center" }}>
                            <BuildIcon
                              sx={{
                                fontSize: 40,
                                color: "secondary.main",
                                mb: 1,
                              }}
                            />
                            <Typography variant="h6">Maintenance</Typography>
                            <Typography variant="h4" color="secondary">
                              {localSettings.sampleDataSize === "small"
                                ? "25"
                                : localSettings.sampleDataSize === "medium"
                                ? "120"
                                : "400"}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              sample records
                            </Typography>
                          </Paper>
                        </Grid>

                        <Grid item xs={12} sm={4}>
                          <Paper sx={{ p: 2, textAlign: "center" }}>
                            <DevicesIcon
                              sx={{
                                fontSize: 40,
                                color: "success.main",
                                mb: 1,
                              }}
                            />
                            <Typography variant="h6">Boards</Typography>
                            <Typography variant="h4" color="success.main">
                              {localSettings.sampleDataSize === "small"
                                ? "5"
                                : localSettings.sampleDataSize === "medium"
                                ? "20"
                                : "50"}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              sample boards
                            </Typography>
                          </Paper>
                        </Grid>
                      </Grid>
                    </Box>
                  </>
                )}

                {/* Restrictions Tab */}
                {activeTab === "restrictions" && (
                  <>
                    <Typography variant="h6" gutterBottom>
                      Demo Mode Restrictions
                    </Typography>

                    <Box sx={{ mb: 3 }}>
                      <Typography variant="body2" paragraph>
                        Select which features should be restricted in demo mode:
                      </Typography>

                      <FormControl component="fieldset">
                        <Grid container spacing={2}>
                          <Grid item xs={12} sm={6}>
                            <FormControlLabel
                              control={
                                <Switch
                                  checked={localSettings.restrictedFeatures.includes(
                                    "delete"
                                  )}
                                  onChange={(e) => {
                                    const newRestrictions = e.target.checked
                                      ? [
                                          ...localSettings.restrictedFeatures,
                                          "delete",
                                        ]
                                      : localSettings.restrictedFeatures.filter(
                                          (f) => f !== "delete"
                                        );

                                    setLocalSettings((prev) => ({
                                      ...prev,
                                      restrictedFeatures: newRestrictions,
                                    }));
                                  }}
                                  color="primary"
                                />
                              }
                              label="Delete Operations"
                            />

                            <FormControlLabel
                              control={
                                <Switch
                                  checked={localSettings.restrictedFeatures.includes(
                                    "export"
                                  )}
                                  onChange={(e) => {
                                    const newRestrictions = e.target.checked
                                      ? [
                                          ...localSettings.restrictedFeatures,
                                          "export",
                                        ]
                                      : localSettings.restrictedFeatures.filter(
                                          (f) => f !== "export"
                                        );

                                    setLocalSettings((prev) => ({
                                      ...prev,
                                      restrictedFeatures: newRestrictions,
                                    }));
                                  }}
                                  color="primary"
                                />
                              }
                              label="Data Export"
                            />

                            <FormControlLabel
                              control={
                                <Switch
                                  checked={localSettings.restrictedFeatures.includes(
                                    "admin"
                                  )}
                                  onChange={(e) => {
                                    const newRestrictions = e.target.checked
                                      ? [
                                          ...localSettings.restrictedFeatures,
                                          "admin",
                                        ]
                                      : localSettings.restrictedFeatures.filter(
                                          (f) => f !== "admin"
                                        );

                                    setLocalSettings((prev) => ({
                                      ...prev,
                                      restrictedFeatures: newRestrictions,
                                    }));
                                  }}
                                  color="primary"
                                />
                              }
                              label="Admin Functions"
                            />
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <FormControlLabel
                              control={
                                <Switch
                                  checked={localSettings.restrictedFeatures.includes(
                                    "import"
                                  )}
                                  onChange={(e) => {
                                    const newRestrictions = e.target.checked
                                      ? [
                                          ...localSettings.restrictedFeatures,
                                          "import",
                                        ]
                                      : localSettings.restrictedFeatures.filter(
                                          (f) => f !== "import"
                                        );

                                    setLocalSettings((prev) => ({
                                      ...prev,
                                      restrictedFeatures: newRestrictions,
                                    }));
                                  }}
                                  color="primary"
                                />
                              }
                              label="Data Import"
                            />

                            <FormControlLabel
                              control={
                                <Switch
                                  checked={localSettings.restrictedFeatures.includes(
                                    "settings"
                                  )}
                                  onChange={(e) => {
                                    const newRestrictions = e.target.checked
                                      ? [
                                          ...localSettings.restrictedFeatures,
                                          "settings",
                                        ]
                                      : localSettings.restrictedFeatures.filter(
                                          (f) => f !== "settings"
                                        );

                                    setLocalSettings((prev) => ({
                                      ...prev,
                                      restrictedFeatures: newRestrictions,
                                    }));
                                  }}
                                  color="primary"
                                />
                              }
                              label="System Settings"
                            />

                            <FormControlLabel
                              control={
                                <Switch
                                  checked={localSettings.restrictedFeatures.includes(
                                    "billing"
                                  )}
                                  onChange={(e) => {
                                    const newRestrictions = e.target.checked
                                      ? [
                                          ...localSettings.restrictedFeatures,
                                          "billing",
                                        ]
                                      : localSettings.restrictedFeatures.filter(
                                          (f) => f !== "billing"
                                        );

                                    setLocalSettings((prev) => ({
                                      ...prev,
                                      restrictedFeatures: newRestrictions,
                                    }));
                                  }}
                                  color="primary"
                                />
                              }
                              label="Billing Functions"
                            />
                          </Grid>
                        </Grid>
                      </FormControl>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box>
                      <Typography variant="subtitle1" gutterBottom>
                        Restriction Behavior
                      </Typography>

                      <FormControl fullWidth sx={{ mb: 2 }}>
                        <InputLabel>
                          When Restricted Feature is Accessed
                        </InputLabel>
                        <Select
                          value={localSettings.restrictionBehavior || "message"}
                          onChange={handleSettingsChange}
                          name="restrictionBehavior"
                          label="When Restricted Feature is Accessed"
                        >
                          <MenuItem value="message">
                            Show message explaining demo limitations
                          </MenuItem>
                          <MenuItem value="disable">
                            Disable the feature (gray out)
                          </MenuItem>
                          <MenuItem value="hide">
                            Hide the feature completely
                          </MenuItem>
                        </Select>
                      </FormControl>

                      <Typography variant="body2" color="text.secondary">
                        This controls how the application behaves when a user
                        attempts to access a restricted feature in demo mode.
                      </Typography>
                    </Box>
                  </>
                )}

                {/* Advanced Tab */}
                {activeTab === "advanced" && (
                  <>
                    <Typography variant="h6" gutterBottom>
                      Advanced Demo Settings
                    </Typography>

                    <Box sx={{ mb: 3 }}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={localSettings.persistDemoData || false}
                            onChange={handleSettingsChange}
                            name="persistDemoData"
                            color="primary"
                          />
                        }
                        label="Persist demo data between sessions"
                      />

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ ml: 4 }}
                      >
                        When enabled, demo data will be saved in local storage
                        and restored when demo mode is activated again.
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 3 }}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={localSettings.showDeveloperTools || false}
                            onChange={handleSettingsChange}
                            name="showDeveloperTools"
                            color="primary"
                          />
                        }
                        label="Show developer tools"
                      />

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ ml: 4 }}
                      >
                        Enables additional developer tools and debugging
                        information in demo mode.
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 3 }}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={localSettings.acceleratedTime || false}
                            onChange={handleSettingsChange}
                            name="acceleratedTime"
                            color="primary"
                          />
                        }
                        label="Use accelerated time"
                      />

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ ml: 4 }}
                      >
                        Simulates the passage of time at an accelerated rate to
                        demonstrate time-based features.
                      </Typography>

                      {localSettings.acceleratedTime && (
                        <Box sx={{ ml: 4, mt: 1 }}>
                          <FormControl fullWidth size="small">
                            <InputLabel>Time Acceleration Factor</InputLabel>
                            <Select
                              value={localSettings.timeAccelerationFactor || 10}
                              onChange={handleSettingsChange}
                              name="timeAccelerationFactor"
                              label="Time Acceleration Factor"
                            >
                              <MenuItem value={2}>2x (Twice as fast)</MenuItem>
                              <MenuItem value={10}>
                                10x (Ten times as fast)
                              </MenuItem>
                              <MenuItem value={60}>
                                60x (One minute = one hour)
                              </MenuItem>
                              <MenuItem value={1440}>
                                1440x (One minute = one day)
                              </MenuItem>
                            </Select>
                          </FormControl>
                        </Box>
                      )}
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box>
                      <Typography variant="subtitle1" gutterBottom>
                        Demo Data Management
                      </Typography>

                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                          <Button
                            fullWidth
                            variant="outlined"
                            startIcon={<RefreshIcon />}
                            onClick={handleResetDemoData}
                          >
                            Reset Demo Data
                          </Button>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                          <Button
                            fullWidth
                            variant="outlined"
                            color="error"
                            startIcon={<DeleteIcon />}
                          >
                            Clear All Demo Data
                          </Button>
                        </Grid>
                      </Grid>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 1 }}
                      >
                        Reset will regenerate demo data while preserving
                        user-created demo items. Clear will remove all demo data
                        including user-created items.
                      </Typography>
                    </Box>
                  </>
                )}
              </Paper>
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose} color="inherit">
            Cancel
          </Button>
          <Button variant="contained" onClick={handleSaveSettings}>
            Save Settings
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default DemoModeManager;
