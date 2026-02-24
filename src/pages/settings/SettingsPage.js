import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  Switch,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  CardHeader,
  IconButton,
  Snackbar,
  Alert,
  Tabs,
  Tab,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Slider,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  CircularProgress,
  alpha,
} from "@mui/material";
import {
  DarkMode as DarkModeIcon,
  Notifications as NotificationsIcon,
  Security as SecurityIcon,
  Storage as StorageIcon,
  Language as LanguageIcon,
  Devices as DevicesIcon,
  AccountCircle as AccountCircleIcon,
  Sync as SyncIcon,
  CloudUpload as CloudUploadIcon,
  CloudDownload as CloudDownloadIcon,
  Save as SaveIcon,
  Info as InfoIcon,
  Help as HelpIcon,
  BugReport as BugReportIcon,
  Refresh as RefreshIcon,
  Delete as DeleteIcon,
  Backup as BackupIcon,
  RestorePage as RestorePageIcon,
} from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";
import { useThemeContext } from "../../contexts/ThemeContext";
import { useAuth } from "../../contexts/AuthProvider";
import { useNetwork } from "../../contexts/NetworkContext";
import OfflineManager from "../../components/settings/OfflineManager";
import ThemeSettings from "../../components/settings/ThemeSettings";
import DemoModeManager from "../../components/settings/DemoModeManager";

const SettingsPage = () => {
  // Get theme context - this fixes the toggleTheme issue
  const { mode, toggleTheme } = useThemeContext();
  const muiTheme = useTheme();
  const { user } = useAuth();
  const { isOnline, syncData } = useNetwork();

  // Local state
  const [tabValue, setTabValue] = useState(0);
  const [settings, setSettings] = useState({
    appearance: {
      darkMode: mode === "dark",
      fontSize: "medium",
      colorAccent: "blue",
      compactMode: false,
      animations: true,
    },
    notifications: {
      emailAlerts: true,
      pushNotifications: true,
      maintenanceReminders: true,
      systemUpdates: true,
      soundEffects: true,
    },
    sync: {
      autoSync: true,
      syncInterval: 15,
      syncOnWifi: true,
      backgroundSync: true,
    },
    privacy: {
      shareAnalytics: true,
      storeHistory: true,
      locationTracking: false,
      cookieConsent: true,
    },
    language: {
      appLanguage: "english",
      dateFormat: "MM/DD/YYYY",
      timeFormat: "12h",
    },
    advanced: {
      debugMode: false,
      experimentalFeatures: false,
      apiAccess: false,
      developerTools: false,
    },
  });

  const [saving, setSaving] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [resetDialog, setResetDialog] = useState(false);
  const [exportDialog, setExportDialog] = useState(false);

  // Load settings from localStorage on component mount
  useEffect(() => {
    const savedSettings = localStorage.getItem("equipmentTrackerSettings");
    if (savedSettings) {
      try {
        const parsedSettings = JSON.parse(savedSettings);
        setSettings((prevSettings) => ({
          ...prevSettings,
          ...parsedSettings,
          appearance: {
            ...prevSettings.appearance,
            ...parsedSettings.appearance,
            darkMode: mode === "dark", // Ensure this matches the current theme
          },
        }));
      } catch (error) {
        console.error("Error parsing saved settings:", error);
      }
    }
  }, [mode]);

  // Handle tab change
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // Handle setting change
  const handleSettingChange = (category, setting, value) => {
    setSettings((prevSettings) => ({
      ...prevSettings,
      [category]: {
        ...prevSettings[category],
        [setting]: value,
      },
    }));

    // Special handling for dark mode toggle
    if (category === "appearance" && setting === "darkMode") {
      // This is the fix for the toggleTheme error
      if (typeof toggleTheme === "function") {
        toggleTheme();
      } else {
        console.error("toggleTheme is not a function");
        // Fallback implementation if toggleTheme is not available
        document.documentElement.setAttribute(
          "data-theme",
          value ? "dark" : "light"
        );
      }
    }
  };

  // Save settings
  const saveSettings = async () => {
    setSaving(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Save to localStorage
      localStorage.setItem(
        "equipmentTrackerSettings",
        JSON.stringify(settings)
      );

      setSnackbar({
        open: true,
        message: "Settings saved successfully",
        severity: "success",
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message: "Error saving settings: " + error.message,
        severity: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  // Reset settings
  const resetSettings = async () => {
    setSaving(true);
    setResetDialog(false);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Default settings
      const defaultSettings = {
        appearance: {
          darkMode: false,
          fontSize: "medium",
          colorAccent: "blue",
          compactMode: false,
          animations: true,
        },
        notifications: {
          emailAlerts: true,
          pushNotifications: true,
          maintenanceReminders: true,
          systemUpdates: true,
          soundEffects: true,
        },
        sync: {
          autoSync: true,
          syncInterval: 15,
          syncOnWifi: true,
          backgroundSync: true,
        },
        privacy: {
          shareAnalytics: true,
          storeHistory: true,
          locationTracking: false,
          cookieConsent: true,
        },
        language: {
          appLanguage: "english",
          dateFormat: "MM/DD/YYYY",
          timeFormat: "12h",
        },
        advanced: {
          debugMode: false,
          experimentalFeatures: false,
          apiAccess: false,
          developerTools: false,
        },
      };

      setSettings(defaultSettings);

      // If current theme doesn't match default, toggle it
      if (mode === "dark" && !defaultSettings.appearance.darkMode) {
        if (typeof toggleTheme === "function") {
          toggleTheme();
        }
      }

      // Save to localStorage
      localStorage.setItem(
        "equipmentTrackerSettings",
        JSON.stringify(defaultSettings)
      );

      setSnackbar({
        open: true,
        message: "Settings reset to defaults",
        severity: "success",
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message: "Error resetting settings: " + error.message,
        severity: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  // Export settings
  const exportSettings = () => {
    try {
      const dataStr = JSON.stringify(settings, null, 2);
      const dataUri =
        "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);

      const exportFileDefaultName = "equipment-tracker-settings.json";

      const linkElement = document.createElement("a");
      linkElement.setAttribute("href", dataUri);
      linkElement.setAttribute("download", exportFileDefaultName);
      linkElement.click();

      setExportDialog(false);

      setSnackbar({
        open: true,
        message: "Settings exported successfully",
        severity: "success",
      });
    } catch (error) {
      setSnackbar({
        open: true,
        message: "Error exporting settings: " + error.message,
        severity: "error",
      });
    }
  };

  // Handle snackbar close
  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbar({ ...snackbar, open: false });
  };

  // Render tab content
  const renderTabContent = () => {
    switch (tabValue) {
      case 0: // Appearance
        return (
          <Card elevation={0} sx={{ mt: 2 }}>
            <CardContent>
              <List disablePadding>
                <ListItem>
                  <ListItemIcon>
                    <DarkModeIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Dark Mode"
                    secondary="Enable dark theme for the application"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.appearance.darkMode}
                      onChange={(e) =>
                        handleSettingChange(
                          "appearance",
                          "darkMode",
                          e.target.checked
                        )
                      }
                    />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider variant="inset" component="li" />

                <ListItem>
                  <ListItemIcon>
                    <LanguageIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Font Size"
                    secondary="Adjust the application font size"
                  />
                  <ListItemSecondaryAction sx={{ width: 120 }}>
                    <FormControl fullWidth size="small">
                      <Select
                        value={settings.appearance.fontSize}
                        onChange={(e) =>
                          handleSettingChange(
                            "appearance",
                            "fontSize",
                            e.target.value
                          )
                        }
                      >
                        <MenuItem value="small">Small</MenuItem>
                        <MenuItem value="medium">Medium</MenuItem>
                        <MenuItem value="large">Large</MenuItem>
                      </Select>
                    </FormControl>
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider variant="inset" component="li" />

                <ListItem>
                  <ListItemIcon>
                    <DevicesIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Compact Mode"
                    secondary="Optimize UI for smaller screens"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.appearance.compactMode}
                      onChange={(e) =>
                        handleSettingChange(
                          "appearance",
                          "compactMode",
                          e.target.checked
                        )
                      }
                    />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider variant="inset" component="li" />

                <ListItem>
                  <ListItemIcon>
                    <DevicesIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Animations"
                    secondary="Enable UI animations and transitions"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.appearance.animations}
                      onChange={(e) =>
                        handleSettingChange(
                          "appearance",
                          "animations",
                          e.target.checked
                        )
                      }
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>

              <Box sx={{ mt: 4 }}>
                <ThemeSettings />
              </Box>
            </CardContent>
          </Card>
        );

      case 1: // Notifications
        return (
          <Card elevation={0} sx={{ mt: 2 }}>
            <CardContent>
              <List disablePadding>
                <ListItem>
                  <ListItemIcon>
                    <NotificationsIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Email Alerts"
                    secondary="Receive important notifications via email"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.notifications.emailAlerts}
                      onChange={(e) =>
                        handleSettingChange(
                          "notifications",
                          "emailAlerts",
                          e.target.checked
                        )
                      }
                    />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider variant="inset" component="li" />

                <ListItem>
                  <ListItemIcon>
                    <NotificationsIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Push Notifications"
                    secondary="Receive notifications in your browser"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.notifications.pushNotifications}
                      onChange={(e) =>
                        handleSettingChange(
                          "notifications",
                          "pushNotifications",
                          e.target.checked
                        )
                      }
                    />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider variant="inset" component="li" />

                <ListItem>
                  <ListItemIcon>
                    <NotificationsIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Maintenance Reminders"
                    secondary="Get notified about upcoming maintenance"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.notifications.maintenanceReminders}
                      onChange={(e) =>
                        handleSettingChange(
                          "notifications",
                          "maintenanceReminders",
                          e.target.checked
                        )
                      }
                    />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider variant="inset" component="li" />

                <ListItem>
                  <ListItemIcon>
                    <NotificationsIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="System Updates"
                    secondary="Get notified about system updates"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.notifications.systemUpdates}
                      onChange={(e) =>
                        handleSettingChange(
                          "notifications",
                          "systemUpdates",
                          e.target.checked
                        )
                      }
                    />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider variant="inset" component="li" />

                <ListItem>
                  <ListItemIcon>
                    <NotificationsIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Sound Effects"
                    secondary="Play sounds for notifications"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.notifications.soundEffects}
                      onChange={(e) =>
                        handleSettingChange(
                          "notifications",
                          "soundEffects",
                          e.target.checked
                        )
                      }
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>
            </CardContent>
          </Card>
        );

      case 2: // Sync & Storage
        return (
          <Card elevation={0} sx={{ mt: 2 }}>
            <CardContent>
              <List disablePadding>
                <ListItem>
                  <ListItemIcon>
                    <SyncIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Auto Sync"
                    secondary="Automatically sync data with the server"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.sync.autoSync}
                      onChange={(e) =>
                        handleSettingChange(
                          "sync",
                          "autoSync",
                          e.target.checked
                        )
                      }
                    />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider variant="inset" component="li" />

                <ListItem>
                  <ListItemIcon>
                    <SyncIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Sync Interval"
                    secondary="How often to sync data (in minutes)"
                  />
                  <ListItemSecondaryAction sx={{ width: 200, pr: 2 }}>
                    <Slider
                      value={settings.sync.syncInterval}
                      min={5}
                      max={60}
                      step={5}
                      marks
                      valueLabelDisplay="auto"
                      onChange={(e, value) =>
                        handleSettingChange("sync", "syncInterval", value)
                      }
                      disabled={!settings.sync.autoSync}
                    />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider variant="inset" component="li" />

                <ListItem>
                  <ListItemIcon>
                    <SyncIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Sync on WiFi Only"
                    secondary="Only sync when connected to WiFi"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.sync.syncOnWifi}
                      onChange={(e) =>
                        handleSettingChange(
                          "sync",
                          "syncOnWifi",
                          e.target.checked
                        )
                      }
                      disabled={!settings.sync.autoSync}
                    />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider variant="inset" component="li" />

                <ListItem>
                  <ListItemIcon>
                    <SyncIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Background Sync"
                    secondary="Sync even when app is in background"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.sync.backgroundSync}
                      onChange={(e) =>
                        handleSettingChange(
                          "sync",
                          "backgroundSync",
                          e.target.checked
                        )
                      }
                      disabled={!settings.sync.autoSync}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>

              <Box sx={{ mt: 4 }}>
                <Typography variant="h6" gutterBottom>
                  Offline Mode
                </Typography>
                <OfflineManager />
              </Box>

              <Box sx={{ mt: 4, display: "flex", gap: 2 }}>
                <Button
                  variant="outlined"
                  startIcon={<CloudUploadIcon />}
                  onClick={() => setExportDialog(true)}
                >
                  Export Settings
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<CloudDownloadIcon />}
                  disabled
                >
                  Import Settings
                </Button>
              </Box>
            </CardContent>
          </Card>
        );

      case 3: // Privacy & Security
        return (
          <Card elevation={0} sx={{ mt: 2 }}>
            <CardContent>
              <List disablePadding>
                <ListItem>
                  <ListItemIcon>
                    <SecurityIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Share Analytics"
                    secondary="Help us improve by sharing anonymous usage data"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.privacy.shareAnalytics}
                      onChange={(e) =>
                        handleSettingChange(
                          "privacy",
                          "shareAnalytics",
                          e.target.checked
                        )
                      }
                    />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider variant="inset" component="li" />

                <ListItem>
                  <ListItemIcon>
                    <SecurityIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Store History"
                    secondary="Keep history of your actions"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.privacy.storeHistory}
                      onChange={(e) =>
                        handleSettingChange(
                          "privacy",
                          "storeHistory",
                          e.target.checked
                        )
                      }
                    />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider variant="inset" component="li" />

                <ListItem>
                  <ListItemIcon>
                    <SecurityIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Location Tracking"
                    secondary="Allow tracking equipment location"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.privacy.locationTracking}
                      onChange={(e) =>
                        handleSettingChange(
                          "privacy",
                          "locationTracking",
                          e.target.checked
                        )
                      }
                    />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider variant="inset" component="li" />

                <ListItem>
                  <ListItemIcon>
                    <SecurityIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Cookie Consent"
                    secondary="Allow cookies for better experience"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.privacy.cookieConsent}
                      onChange={(e) =>
                        handleSettingChange(
                          "privacy",
                          "cookieConsent",
                          e.target.checked
                        )
                      }
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>

              <Box sx={{ mt: 4 }}>
                <Typography variant="h6" gutterBottom>
                  Security Options
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <Button
                      variant="outlined"
                      color="primary"
                      startIcon={<SecurityIcon />}
                      fullWidth
                    >
                      Change Password
                    </Button>
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      variant="outlined"
                      color="primary"
                      startIcon={<SecurityIcon />}
                      fullWidth
                    >
                      Two-Factor Authentication
                    </Button>
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      variant="outlined"
                      color="error"
                      startIcon={<DeleteIcon />}
                      fullWidth
                    >
                      Delete Account Data
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </CardContent>
          </Card>
        );

      case 4: // Language & Region
        return (
          <Card elevation={0} sx={{ mt: 2 }}>
            <CardContent>
              <List disablePadding>
                <ListItem>
                  <ListItemIcon>
                    <LanguageIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Application Language"
                    secondary="Set your preferred language"
                  />
                  <ListItemSecondaryAction sx={{ width: 150 }}>
                    <FormControl fullWidth size="small">
                      <Select
                        value={settings.language.appLanguage}
                        onChange={(e) =>
                          handleSettingChange(
                            "language",
                            "appLanguage",
                            e.target.value
                          )
                        }
                      >
                        <MenuItem value="english">English</MenuItem>
                        <MenuItem value="spanish">Spanish</MenuItem>
                        <MenuItem value="french">French</MenuItem>
                        <MenuItem value="german">German</MenuItem>
                        <MenuItem value="chinese">Chinese</MenuItem>
                        <MenuItem value="japanese">Japanese</MenuItem>
                      </Select>
                    </FormControl>
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider variant="inset" component="li" />

                <ListItem>
                  <ListItemIcon>
                    <LanguageIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Date Format"
                    secondary="Set your preferred date format"
                  />
                  <ListItemSecondaryAction sx={{ width: 150 }}>
                    <FormControl fullWidth size="small">
                      <Select
                        value={settings.language.dateFormat}
                        onChange={(e) =>
                          handleSettingChange(
                            "language",
                            "dateFormat",
                            e.target.value
                          )
                        }
                      >
                        <MenuItem value="MM/DD/YYYY">MM/DD/YYYY</MenuItem>
                        <MenuItem value="DD/MM/YYYY">DD/MM/YYYY</MenuItem>
                        <MenuItem value="YYYY-MM-DD">YYYY-MM-DD</MenuItem>
                      </Select>
                    </FormControl>
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider variant="inset" component="li" />

                <ListItem>
                  <ListItemIcon>
                    <LanguageIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Time Format"
                    secondary="Set your preferred time format"
                  />
                  <ListItemSecondaryAction sx={{ width: 150 }}>
                    <FormControl fullWidth size="small">
                      <Select
                        value={settings.language.timeFormat}
                        onChange={(e) =>
                          handleSettingChange(
                            "language",
                            "timeFormat",
                            e.target.value
                          )
                        }
                      >
                        <MenuItem value="12h">12-hour</MenuItem>
                        <MenuItem value="24h">24-hour</MenuItem>
                      </Select>
                    </FormControl>
                  </ListItemSecondaryAction>
                </ListItem>
              </List>
            </CardContent>
          </Card>
        );

      case 5: // Advanced
        return (
          <Card elevation={0} sx={{ mt: 2 }}>
            <CardContent>
              <List disablePadding>
                <ListItem>
                  <ListItemIcon>
                    <BugReportIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Debug Mode"
                    secondary="Enable detailed logging for troubleshooting"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.advanced.debugMode}
                      onChange={(e) =>
                        handleSettingChange(
                          "advanced",
                          "debugMode",
                          e.target.checked
                        )
                      }
                    />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider variant="inset" component="li" />

                <ListItem>
                  <ListItemIcon>
                    <BugReportIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Experimental Features"
                    secondary="Enable features still in development"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.advanced.experimentalFeatures}
                      onChange={(e) =>
                        handleSettingChange(
                          "advanced",
                          "experimentalFeatures",
                          e.target.checked
                        )
                      }
                    />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider variant="inset" component="li" />

                <ListItem>
                  <ListItemIcon>
                    <BugReportIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="API Access"
                    secondary="Enable API access for integrations"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.advanced.apiAccess}
                      onChange={(e) =>
                        handleSettingChange(
                          "advanced",
                          "apiAccess",
                          e.target.checked
                        )
                      }
                    />
                  </ListItemSecondaryAction>
                </ListItem>

                <Divider variant="inset" component="li" />

                <ListItem>
                  <ListItemIcon>
                    <BugReportIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="Developer Tools"
                    secondary="Enable developer tools and console"
                  />
                  <ListItemSecondaryAction>
                    <Switch
                      edge="end"
                      checked={settings.advanced.developerTools}
                      onChange={(e) =>
                        handleSettingChange(
                          "advanced",
                          "developerTools",
                          e.target.checked
                        )
                      }
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              </List>

              <Box sx={{ mt: 4 }}>
                <Typography variant="h6" gutterBottom>
                  Demo Mode
                </Typography>
                <DemoModeManager />
              </Box>

              <Box sx={{ mt: 4 }}>
                <Typography variant="h6" gutterBottom>
                  System Maintenance
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Button
                      variant="outlined"
                      color="primary"
                      startIcon={<RefreshIcon />}
                      fullWidth
                    >
                      Clear Cache
                    </Button>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Button
                      variant="outlined"
                      color="primary"
                      startIcon={<BackupIcon />}
                      fullWidth
                    >
                      Backup Data
                    </Button>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Button
                      variant="outlined"
                      color="primary"
                      startIcon={<RestorePageIcon />}
                      fullWidth
                    >
                      Restore Data
                    </Button>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Button
                      variant="outlined"
                      color="error"
                      startIcon={<DeleteIcon />}
                      fullWidth
                      onClick={() => setResetDialog(true)}
                    >
                      Reset All Settings
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
        Settings
      </Typography>

      <Typography variant="body1" color="text.secondary" paragraph>
        Configure your application preferences and account settings.
      </Typography>

      <Paper
        elevation={0}
        sx={{
          borderRadius: 2,
          border: 1,
          borderColor: "divider",
          overflow: "hidden",
        }}
      >
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            borderBottom: 1,
            borderColor: "divider",
            bgcolor: alpha(muiTheme.palette.primary.main, 0.03),
          }}
        >
          <Tab
            icon={<DarkModeIcon />}
            label="Appearance"
            iconPosition="start"
          />
          <Tab
            icon={<NotificationsIcon />}
            label="Notifications"
            iconPosition="start"
          />
          <Tab
            icon={<SyncIcon />}
            label="Sync & Storage"
            iconPosition="start"
          />
          <Tab
            icon={<SecurityIcon />}
            label="Privacy & Security"
            iconPosition="start"
          />
          <Tab
            icon={<LanguageIcon />}
            label="Language & Region"
            iconPosition="start"
          />
          <Tab icon={<BugReportIcon />} label="Advanced" iconPosition="start" />
        </Tabs>

        {renderTabContent()}
      </Paper>

      <Box sx={{ mt: 4, display: "flex", justifyContent: "flex-end" }}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<SaveIcon />}
          onClick={saveSettings}
          disabled={saving}
          sx={{ minWidth: 120 }}
        >
          {saving ? <CircularProgress size={24} /> : "Save Settings"}
        </Button>
      </Box>

      {/* Reset Settings Dialog */}
      <Dialog open={resetDialog} onClose={() => setResetDialog(false)}>
        <DialogTitle>Reset All Settings</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to reset all settings to their default values?
            This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setResetDialog(false)}>Cancel</Button>
          <Button onClick={resetSettings} color="error" autoFocus>
            Reset
          </Button>
        </DialogActions>
      </Dialog>

      {/* Export Settings Dialog */}
      <Dialog open={exportDialog} onClose={() => setExportDialog(false)}>
        <DialogTitle>Export Settings</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Your settings will be exported as a JSON file. You can use this file
            to backup your settings or transfer them to another device.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setExportDialog(false)}>Cancel</Button>
          <Button onClick={exportSettings} color="primary" autoFocus>
            Export
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default SettingsPage;
