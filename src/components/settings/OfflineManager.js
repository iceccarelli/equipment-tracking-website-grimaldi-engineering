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
  CircularProgress,
  useTheme,
} from "@mui/material";
import {
  Sync as SyncIcon,
  CloudOff as CloudOffIcon,
  CloudDone as CloudDoneIcon,
  Settings as SettingsIcon,
  Close as CloseIcon,
  Delete as DeleteIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  Error as ErrorIcon,
  Check as CheckIcon,
  Refresh as RefreshIcon,
  Save as SaveIcon,
  CloudUpload as CloudUploadIcon,
  CloudDownload as CloudDownloadIcon,
  History as HistoryIcon,
} from "@mui/icons-material";
import { useNetworkContext } from "../../contexts/NetworkContext";
import { useSelector } from "react-redux";
import { format } from "date-fns";

const OfflineManager = () => {
  const theme = useTheme();
  const {
    isOnline,
    syncInProgress,
    lastSyncTime,
    syncSettings,
    updateSyncSettings,
    syncNow,
  } = useNetworkContext();

  const syncQueue = useSelector((state) => state.sync.queue);
  const syncErrors = useSelector((state) => state.sync.errors);

  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("status");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [localSettings, setLocalSettings] = useState(syncSettings);

  // Update local settings when props change
  useEffect(() => {
    setLocalSettings(syncSettings);
  }, [syncSettings]);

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

  // Handle settings dialog open
  const handleSettingsOpen = () => {
    setSettingsOpen(true);
  };

  // Handle settings dialog close
  const handleSettingsClose = () => {
    setSettingsOpen(false);
  };

  // Handle settings change
  const handleSettingsChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLocalSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Handle save settings
  const handleSaveSettings = () => {
    updateSyncSettings(localSettings);
    handleSettingsClose();
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "Never";
    return format(new Date(dateString), "MMM d, yyyy h:mm a");
  };

  // Get operation type label
  const getOperationTypeLabel = (type) => {
    switch (type) {
      case "CREATE":
        return "Create";
      case "UPDATE":
        return "Update";
      case "DELETE":
        return "Delete";
      default:
        return type;
    }
  };

  // Get entity type label
  const getEntityTypeLabel = (type) => {
    switch (type) {
      case "EQUIPMENT":
        return "Equipment";
      case "MAINTENANCE":
        return "Maintenance";
      case "BOARD":
        return "Board";
      case "BOARD_ITEM":
        return "Board Item";
      case "USER_SETTINGS":
        return "User Settings";
      default:
        return type;
    }
  };

  // Get status icon
  const getStatusIcon = () => {
    if (syncInProgress) {
      return <CircularProgress size={20} thickness={5} />;
    }

    if (!isOnline) {
      return <CloudOffIcon color="error" />;
    }

    if (syncQueue.length > 0) {
      return (
        <Badge badgeContent={syncQueue.length} color="warning">
          <CloudUploadIcon color="warning" />
        </Badge>
      );
    }

    return <CloudDoneIcon color="success" />;
  };

  return (
    <>
      <Tooltip
        title={
          isOnline
            ? syncInProgress
              ? "Syncing..."
              : syncQueue.length > 0
              ? `${syncQueue.length} items waiting to sync`
              : "Fully synced"
            : "Offline Mode"
        }
      >
        <IconButton
          onClick={handleOpen}
          color={
            !isOnline ? "error" : syncQueue.length > 0 ? "warning" : "default"
          }
        >
          {getStatusIcon()}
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
            <Typography variant="h6">Offline Mode Manager</Typography>
            <Box>
              <IconButton
                onClick={handleSettingsOpen}
                size="small"
                sx={{ mr: 1 }}
              >
                <SettingsIcon fontSize="small" />
              </IconButton>
              <IconButton onClick={handleClose} size="small">
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>
        </DialogTitle>

        <DialogContent dividers>
          <Grid container spacing={2}>
            {/* Sidebar */}
            <Grid item xs={12} md={3}>
              <Paper sx={{ p: 2 }}>
                <List component="nav" sx={{ p: 0 }}>
                  <ListItemButton
                    selected={activeTab === "status"}
                    onClick={() => handleTabChange("status")}
                  >
                    <ListItemIcon>
                      <SyncIcon />
                    </ListItemIcon>
                    <ListItemText primary="Sync Status" />
                  </ListItemButton>

                  <ListItemButton
                    selected={activeTab === "queue"}
                    onClick={() => handleTabChange("queue")}
                  >
                    <ListItemIcon>
                      <Badge badgeContent={syncQueue.length} color="primary">
                        <CloudUploadIcon />
                      </Badge>
                    </ListItemIcon>
                    <ListItemText primary="Sync Queue" />
                  </ListItemButton>

                  <ListItemButton
                    selected={activeTab === "errors"}
                    onClick={() => handleTabChange("errors")}
                  >
                    <ListItemIcon>
                      <Badge badgeContent={syncErrors.length} color="error">
                        <ErrorIcon />
                      </Badge>
                    </ListItemIcon>
                    <ListItemText primary="Sync Errors" />
                  </ListItemButton>

                  <ListItemButton
                    selected={activeTab === "history"}
                    onClick={() => handleTabChange("history")}
                  >
                    <ListItemIcon>
                      <HistoryIcon />
                    </ListItemIcon>
                    <ListItemText primary="Sync History" />
                  </ListItemButton>
                </List>

                <Divider sx={{ my: 2 }} />

                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<SyncIcon />}
                  onClick={syncNow}
                  disabled={
                    !isOnline || syncInProgress || syncQueue.length === 0
                  }
                >
                  Sync Now
                </Button>
              </Paper>
            </Grid>

            {/* Content */}
            <Grid item xs={12} md={9}>
              <Paper sx={{ p: 3, height: "100%" }}>
                {/* Status Tab */}
                {activeTab === "status" && (
                  <>
                    <Typography variant="h6" gutterBottom>
                      Sync Status
                    </Typography>

                    <Box sx={{ mb: 3 }}>
                      <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}>
                          <Paper
                            elevation={3}
                            sx={{
                              p: 2,
                              bgcolor: isOnline
                                ? theme.palette.success.light
                                : theme.palette.error.light,
                              color: isOnline
                                ? theme.palette.success.contrastText
                                : theme.palette.error.contrastText,
                            }}
                          >
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                              {isOnline ? (
                                <CloudDoneIcon sx={{ mr: 1, fontSize: 28 }} />
                              ) : (
                                <CloudOffIcon sx={{ mr: 1, fontSize: 28 }} />
                              )}
                              <Typography variant="h6">
                                {isOnline ? "Online" : "Offline"}
                              </Typography>
                            </Box>

                            <Typography variant="body2" sx={{ mt: 1 }}>
                              {isOnline
                                ? "Your changes will sync automatically."
                                : "Changes will be saved locally and synced when you reconnect."}
                            </Typography>
                          </Paper>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                          <Paper elevation={3} sx={{ p: 2 }}>
                            <Typography variant="subtitle1" gutterBottom>
                              Sync Information
                            </Typography>

                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                mb: 1,
                              }}
                            >
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                Last Sync:
                              </Typography>
                              <Typography variant="body2">
                                {formatDate(lastSyncTime)}
                              </Typography>
                            </Box>

                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                mb: 1,
                              }}
                            >
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                Pending Changes:
                              </Typography>
                              <Typography variant="body2">
                                {syncQueue.length}
                              </Typography>
                            </Box>

                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                mb: 1,
                              }}
                            >
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                Sync Errors:
                              </Typography>
                              <Typography variant="body2">
                                {syncErrors.length}
                              </Typography>
                            </Box>

                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                Auto Sync:
                              </Typography>
                              <Typography variant="body2">
                                {syncSettings.autoSync ? "Enabled" : "Disabled"}
                              </Typography>
                            </Box>
                          </Paper>
                        </Grid>
                      </Grid>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box>
                      <Typography variant="subtitle1" gutterBottom>
                        Offline Mode Features
                      </Typography>

                      <Typography variant="body2" paragraph>
                        Offline mode allows you to continue working even when
                        you don't have an internet connection. Here's what you
                        can do:
                      </Typography>

                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                          <List dense>
                            <ListItem>
                              <ListItemIcon>
                                <CheckIcon color="success" />
                              </ListItemIcon>
                              <ListItemText
                                primary="View all equipment and maintenance records"
                                secondary="All data is cached locally for offline access"
                              />
                            </ListItem>

                            <ListItem>
                              <ListItemIcon>
                                <CheckIcon color="success" />
                              </ListItemIcon>
                              <ListItemText
                                primary="Add new equipment and maintenance records"
                                secondary="Changes will sync when you're back online"
                              />
                            </ListItem>

                            <ListItem>
                              <ListItemIcon>
                                <CheckIcon color="success" />
                              </ListItemIcon>
                              <ListItemText
                                primary="Edit existing records"
                                secondary="Updates will be queued for syncing"
                              />
                            </ListItem>
                          </List>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                          <List dense>
                            <ListItem>
                              <ListItemIcon>
                                <WarningIcon color="warning" />
                              </ListItemIcon>
                              <ListItemText
                                primary="Limited image functionality"
                                secondary="New images will be stored locally until sync"
                              />
                            </ListItem>

                            <ListItem>
                              <ListItemIcon>
                                <WarningIcon color="warning" />
                              </ListItemIcon>
                              <ListItemText
                                primary="Potential conflicts"
                                secondary="Changes to the same item may cause conflicts"
                              />
                            </ListItem>

                            <ListItem>
                              <ListItemIcon>
                                <InfoIcon color="info" />
                              </ListItemIcon>
                              <ListItemText
                                primary="Automatic conflict resolution"
                                secondary={`Current strategy: ${syncSettings.conflictResolution}`}
                              />
                            </ListItem>
                          </List>
                        </Grid>
                      </Grid>
                    </Box>
                  </>
                )}

                {/* Queue Tab */}
                {activeTab === "queue" && (
                  <>
                    <Typography variant="h6" gutterBottom>
                      Sync Queue
                    </Typography>

                    {syncQueue.length > 0 ? (
                      <>
                        <Typography variant="body2" paragraph>
                          The following changes will be synchronized when you're
                          online:
                        </Typography>

                        <TableContainer component={Paper} variant="outlined">
                          <Table size="small">
                            <TableHead>
                              <TableRow>
                                <TableCell>Operation</TableCell>
                                <TableCell>Entity Type</TableCell>
                                <TableCell>Entity ID</TableCell>
                                <TableCell>Created At</TableCell>
                                <TableCell>Status</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {syncQueue.map((item) => (
                                <TableRow key={item.id}>
                                  <TableCell>
                                    <Chip
                                      label={getOperationTypeLabel(
                                        item.operationType
                                      )}
                                      size="small"
                                      color={
                                        item.operationType === "CREATE"
                                          ? "success"
                                          : item.operationType === "UPDATE"
                                          ? "info"
                                          : item.operationType === "DELETE"
                                          ? "error"
                                          : "default"
                                      }
                                    />
                                  </TableCell>
                                  <TableCell>
                                    {getEntityTypeLabel(item.entityType)}
                                  </TableCell>
                                  <TableCell>{item.entityId}</TableCell>
                                  <TableCell>
                                    {formatDate(item.createdAt)}
                                  </TableCell>
                                  <TableCell>
                                    <Chip
                                      label={item.status}
                                      size="small"
                                      color={
                                        item.status === "PENDING"
                                          ? "warning"
                                          : item.status === "IN_PROGRESS"
                                          ? "info"
                                          : item.status === "FAILED"
                                          ? "error"
                                          : "default"
                                      }
                                    />
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </TableContainer>

                        <Box
                          sx={{
                            mt: 2,
                            display: "flex",
                            justifyContent: "flex-end",
                          }}
                        >
                          <Button
                            variant="contained"
                            startIcon={<SyncIcon />}
                            onClick={syncNow}
                            disabled={!isOnline || syncInProgress}
                          >
                            Sync Now
                          </Button>
                        </Box>
                      </>
                    ) : (
                      <Box sx={{ textAlign: "center", py: 4 }}>
                        <CloudDoneIcon
                          sx={{
                            fontSize: 48,
                            color: "success.main",
                            opacity: 0.7,
                            mb: 2,
                          }}
                        />
                        <Typography
                          variant="h6"
                          color="text.secondary"
                          gutterBottom
                        >
                          No pending changes
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          All your changes have been synchronized.
                        </Typography>
                      </Box>
                    )}
                  </>
                )}

                {/* Errors Tab */}
                {activeTab === "errors" && (
                  <>
                    <Typography variant="h6" gutterBottom>
                      Sync Errors
                    </Typography>

                    {syncErrors.length > 0 ? (
                      <>
                        <Typography variant="body2" paragraph>
                          The following errors occurred during synchronization:
                        </Typography>

                        <List>
                          {syncErrors.map((error) => (
                            <ListItem
                              key={error.id}
                              sx={{
                                mb: 1,
                                border: `1px solid ${theme.palette.divider}`,
                                borderRadius: 1,
                                bgcolor: alpha(theme.palette.error.light, 0.1),
                              }}
                            >
                              <ListItemIcon>
                                <ErrorIcon color="error" />
                              </ListItemIcon>

                              <ListItemText
                                primary={
                                  <Typography variant="subtitle2">
                                    {error.message}
                                  </Typography>
                                }
                                secondary={
                                  <>
                                    <Typography
                                      variant="body2"
                                      component="span"
                                    >
                                      {`${getOperationTypeLabel(
                                        error.operationType
                                      )} ${getEntityTypeLabel(
                                        error.entityType
                                      )} (ID: ${error.entityId})`}
                                    </Typography>
                                    <Typography
                                      variant="caption"
                                      component="div"
                                      color="text.secondary"
                                    >
                                      {formatDate(error.timestamp)}
                                    </Typography>
                                  </>
                                }
                              />

                              <ListItemSecondaryAction>
                                <IconButton edge="end" size="small">
                                  <RefreshIcon fontSize="small" />
                                </IconButton>
                                <IconButton edge="end" size="small">
                                  <DeleteIcon fontSize="small" />
                                </IconButton>
                              </ListItemSecondaryAction>
                            </ListItem>
                          ))}
                        </List>

                        <Box
                          sx={{
                            mt: 2,
                            display: "flex",
                            justifyContent: "flex-end",
                          }}
                        >
                          <Button
                            variant="outlined"
                            color="error"
                            startIcon={<DeleteIcon />}
                            sx={{ mr: 1 }}
                          >
                            Clear All Errors
                          </Button>
                          <Button
                            variant="contained"
                            startIcon={<RefreshIcon />}
                            onClick={syncNow}
                            disabled={!isOnline || syncInProgress}
                          >
                            Retry All
                          </Button>
                        </Box>
                      </>
                    ) : (
                      <Box sx={{ textAlign: "center", py: 4 }}>
                        <CheckIcon
                          sx={{
                            fontSize: 48,
                            color: "success.main",
                            opacity: 0.7,
                            mb: 2,
                          }}
                        />
                        <Typography
                          variant="h6"
                          color="text.secondary"
                          gutterBottom
                        >
                          No sync errors
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          All synchronization operations completed successfully.
                        </Typography>
                      </Box>
                    )}
                  </>
                )}

                {/* History Tab */}
                {activeTab === "history" && (
                  <>
                    <Typography variant="h6" gutterBottom>
                      Sync History
                    </Typography>

                    <Typography variant="body2" paragraph>
                      Recent synchronization activity:
                    </Typography>

                    <TableContainer component={Paper} variant="outlined">
                      <Table size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell>Date & Time</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Items Synced</TableCell>
                            <TableCell>Duration</TableCell>
                            <TableCell>Details</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {/* Sample data - would be replaced with actual sync history */}
                          <TableRow>
                            <TableCell>{formatDate(new Date())}</TableCell>
                            <TableCell>
                              <Chip
                                label="Success"
                                size="small"
                                color="success"
                              />
                            </TableCell>
                            <TableCell>12</TableCell>
                            <TableCell>3.2s</TableCell>
                            <TableCell>
                              <IconButton size="small">
                                <InfoIcon fontSize="small" />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>
                              {formatDate(new Date(Date.now() - 3600000))}
                            </TableCell>
                            <TableCell>
                              <Chip
                                label="Partial"
                                size="small"
                                color="warning"
                              />
                            </TableCell>
                            <TableCell>8/10</TableCell>
                            <TableCell>2.7s</TableCell>
                            <TableCell>
                              <IconButton size="small">
                                <InfoIcon fontSize="small" />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>
                              {formatDate(new Date(Date.now() - 86400000))}
                            </TableCell>
                            <TableCell>
                              <Chip label="Failed" size="small" color="error" />
                            </TableCell>
                            <TableCell>0/5</TableCell>
                            <TableCell>1.5s</TableCell>
                            <TableCell>
                              <IconButton size="small">
                                <InfoIcon fontSize="small" />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </>
                )}
              </Paper>
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Settings Dialog */}
      <Dialog
        open={settingsOpen}
        onClose={handleSettingsClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography variant="h6">Sync Settings</Typography>
            <IconButton onClick={handleSettingsClose} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent dividers>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="subtitle1" gutterBottom>
                Sync Behavior
              </Typography>

              <FormControlLabel
                control={
                  <Switch
                    checked={localSettings.autoSync}
                    onChange={handleSettingsChange}
                    name="autoSync"
                    color="primary"
                  />
                }
                label="Automatic Synchronization"
              />

              <Box sx={{ ml: 4, mt: 1 }}>
                <FormControl
                  fullWidth
                  size="small"
                  disabled={!localSettings.autoSync}
                >
                  <InputLabel>Sync Interval</InputLabel>
                  <Select
                    value={localSettings.syncInterval}
                    onChange={handleSettingsChange}
                    name="syncInterval"
                    label="Sync Interval"
                  >
                    <MenuItem value={1}>Every minute</MenuItem>
                    <MenuItem value={5}>Every 5 minutes</MenuItem>
                    <MenuItem value={15}>Every 15 minutes</MenuItem>
                    <MenuItem value={30}>Every 30 minutes</MenuItem>
                    <MenuItem value={60}>Every hour</MenuItem>
                  </Select>
                </FormControl>
              </Box>

              <FormControlLabel
                control={
                  <Switch
                    checked={localSettings.syncOnReconnect}
                    onChange={handleSettingsChange}
                    name="syncOnReconnect"
                    color="primary"
                  />
                }
                label="Sync automatically when reconnecting"
              />

              <FormControlLabel
                control={
                  <Switch
                    checked={localSettings.backgroundSync}
                    onChange={handleSettingsChange}
                    name="backgroundSync"
                    color="primary"
                  />
                }
                label="Enable background synchronization"
              />
            </Grid>

            <Grid item xs={12}>
              <Divider />
            </Grid>

            <Grid item xs={12}>
              <Typography variant="subtitle1" gutterBottom>
                Data Management
              </Typography>

              <FormControlLabel
                control={
                  <Switch
                    checked={localSettings.compressionEnabled}
                    onChange={handleSettingsChange}
                    name="compressionEnabled"
                    color="primary"
                  />
                }
                label="Compress data for faster syncing"
              />

              <FormControlLabel
                control={
                  <Switch
                    checked={localSettings.prioritizeImages}
                    onChange={handleSettingsChange}
                    name="prioritizeImages"
                    color="primary"
                  />
                }
                label="Prioritize images when syncing"
              />

              <Box sx={{ mt: 2 }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Conflict Resolution</InputLabel>
                  <Select
                    value={localSettings.conflictResolution}
                    onChange={handleSettingsChange}
                    name="conflictResolution"
                    label="Conflict Resolution"
                  >
                    <MenuItem value="server-wins">
                      Server Wins (Default)
                    </MenuItem>
                    <MenuItem value="client-wins">Client Wins</MenuItem>
                    <MenuItem value="manual">Ask Me</MenuItem>
                  </Select>
                </FormControl>

                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ mt: 1, display: "block" }}
                >
                  {localSettings.conflictResolution === "server-wins" &&
                    "When conflicts occur, the server version will be used."}
                  {localSettings.conflictResolution === "client-wins" &&
                    "When conflicts occur, your local changes will be used."}
                  {localSettings.conflictResolution === "manual" &&
                    "When conflicts occur, you will be asked to choose which version to keep."}
                </Typography>
              </Box>

              <Box sx={{ mt: 2 }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Maximum Retries</InputLabel>
                  <Select
                    value={localSettings.maxRetries}
                    onChange={handleSettingsChange}
                    name="maxRetries"
                    label="Maximum Retries"
                  >
                    <MenuItem value={1}>1 retry</MenuItem>
                    <MenuItem value={3}>3 retries</MenuItem>
                    <MenuItem value={5}>5 retries</MenuItem>
                    <MenuItem value={10}>10 retries</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleSettingsClose} color="inherit">
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSaveSettings}
            startIcon={<SaveIcon />}
          >
            Save Settings
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

// Helper function to create alpha color
const alpha = (color, opacity) => {
  return color.replace(/rgb/i, "rgba").replace(/\)/i, `, ${opacity})`);
};

// Import missing components
import {
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@mui/material";

export default OfflineManager;
