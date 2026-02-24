import React, { useState, useEffect } from 'react';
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
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemSecondaryAction,
  Badge,
  useTheme
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  NotificationsActive as NotificationsActiveIcon,
  NotificationsOff as NotificationsOffIcon,
  Close as CloseIcon,
  Check as CheckIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  Delete as DeleteIcon,
  MarkEmailRead as MarkEmailReadIcon,
  MarkEmailUnread as MarkEmailUnreadIcon,
  Settings as SettingsIcon
} from '@mui/icons-material';
import { format, isAfter, isBefore, addDays } from 'date-fns';

const MaintenanceNotifications = ({ 
  notifications = [], 
  onMarkAsRead,
  onDeleteNotification,
  onUpdateSettings,
  settings = {
    emailNotifications: true,
    pushNotifications: true,
    notificationLeadTime: 7,
    dailyDigest: false,
    notifyOnCompletion: true
  }
}) => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [localSettings, setLocalSettings] = useState(settings);
  
  // Update local settings when props change
  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);
  
  // Handle dialog open
  const handleOpen = () => {
    setOpen(true);
  };
  
  // Handle dialog close
  const handleClose = () => {
    setOpen(false);
  };
  
  // Handle settings dialog open
  const handleSettingsOpen = () => {
    setSettingsOpen(true);
  };
  
  // Handle settings dialog close
  const handleSettingsClose = () => {
    setSettingsOpen(false);
  };
  
  // Handle mark as read
  const handleMarkAsRead = (notificationId) => {
    if (onMarkAsRead) {
      onMarkAsRead(notificationId);
    }
  };
  
  // Handle delete notification
  const handleDeleteNotification = (notificationId) => {
    if (onDeleteNotification) {
      onDeleteNotification(notificationId);
    }
  };
  
  // Handle settings change
  const handleSettingsChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLocalSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };
  
  // Handle save settings
  const handleSaveSettings = () => {
    if (onUpdateSettings) {
      onUpdateSettings(localSettings);
    }
    handleSettingsClose();
  };
  
  // Count unread notifications
  const unreadCount = notifications.filter(notification => !notification.read).length;
  
  // Group notifications by date
  const groupedNotifications = notifications.reduce((groups, notification) => {
    const date = new Date(notification.createdAt);
    const dateKey = format(date, 'yyyy-MM-dd');
    
    if (!groups[dateKey]) {
      groups[dateKey] = {
        date,
        dateFormatted: format(date, 'EEEE, MMMM d, yyyy'),
        notifications: []
      };
    }
    
    groups[dateKey].notifications.push(notification);
    return groups;
  }, {});
  
  // Sort date groups (newest first)
  const sortedDateGroups = Object.values(groupedNotifications).sort((a, b) => b.date - a.date);
  
  // Get notification icon
  const getNotificationIcon = (notification) => {
    switch (notification.priority) {
      case 'high':
        return <ErrorIcon color="error" />;
      case 'medium':
        return <WarningIcon color="warning" />;
      case 'low':
        return <InfoIcon color="info" />;
      default:
        return <InfoIcon color="action" />;
    }
  };
  
  // Get notification color
  const getNotificationColor = (notification) => {
    if (notification.read) return theme.palette.action.disabled;
    
    switch (notification.priority) {
      case 'high':
        return theme.palette.error.main;
      case 'medium':
        return theme.palette.warning.main;
      case 'low':
        return theme.palette.info.main;
      default:
        return theme.palette.primary.main;
    }
  };
  
  // Format time
  const formatTime = (dateString) => {
    return format(new Date(dateString), 'h:mm a');
  };
  
  return (
    <>
      <Badge 
        badgeContent={unreadCount} 
        color="error"
        overlap="circular"
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <IconButton 
          color={unreadCount > 0 ? 'primary' : 'default'}
          onClick={handleOpen}
          size="large"
        >
          {unreadCount > 0 ? <NotificationsActiveIcon /> : <NotificationsIcon />}
        </IconButton>
      </Badge>
      
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">Maintenance Notifications</Typography>
            <Box>
              <IconButton onClick={handleSettingsOpen} size="small" sx={{ mr: 1 }}>
                <SettingsIcon fontSize="small" />
              </IconButton>
              <IconButton onClick={handleClose} size="small">
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>
        </DialogTitle>
        
        <DialogContent dividers>
          {notifications.length > 0 ? (
            <List sx={{ p: 0 }}>
              {sortedDateGroups.map((dateGroup) => (
                <Box key={dateGroup.dateFormatted}>
                  <Box 
                    sx={{ 
                      py: 1, 
                      px: 2, 
                      bgcolor: theme.palette.background.default,
                      position: 'sticky',
                      top: 0,
                      zIndex: 1
                    }}
                  >
                    <Typography variant="subtitle2" color="text.secondary">
                      {dateGroup.dateFormatted}
                    </Typography>
                  </Box>
                  
                  {dateGroup.notifications.map((notification) => (
                    <ListItem 
                      key={notification.id}
                      sx={{ 
                        borderLeft: `4px solid ${getNotificationColor(notification)}`,
                        mb: 1,
                        bgcolor: notification.read ? 'transparent' : alpha(getNotificationColor(notification), 0.05),
                        '&:hover': {
                          bgcolor: alpha(getNotificationColor(notification), 0.1)
                        }
                      }}
                    >
                      <ListItemIcon>
                        {getNotificationIcon(notification)}
                      </ListItemIcon>
                      
                      <ListItemText
                        primary={
                          <Typography 
                            variant="body1" 
                            sx={{ 
                              fontWeight: notification.read ? 'normal' : 'bold',
                              color: notification.read ? 'text.secondary' : 'text.primary'
                            }}
                          >
                            {notification.title}
                          </Typography>
                        }
                        secondary={
                          <>
                            <Typography variant="body2" color="text.secondary">
                              {notification.message}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {formatTime(notification.createdAt)}
                            </Typography>
                          </>
                        }
                      />
                      
                      <ListItemSecondaryAction>
                        <Tooltip title={notification.read ? "Mark as unread" : "Mark as read"}>
                          <IconButton 
                            edge="end" 
                            onClick={() => handleMarkAsRead(notification.id)}
                            size="small"
                            sx={{ mr: 1 }}
                          >
                            {notification.read ? <MarkEmailUnreadIcon fontSize="small" /> : <MarkEmailReadIcon fontSize="small" />}
                          </IconButton>
                        </Tooltip>
                        
                        <Tooltip title="Delete">
                          <IconButton 
                            edge="end" 
                            onClick={() => handleDeleteNotification(notification.id)}
                            size="small"
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </ListItemSecondaryAction>
                    </ListItem>
                  ))}
                </Box>
              ))}
            </List>
          ) : (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <NotificationsOffIcon sx={{ fontSize: 48, color: 'text.secondary', opacity: 0.5, mb: 2 }} />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No notifications
              </Typography>
              <Typography variant="body2" color="text.secondary">
                You don't have any maintenance notifications at the moment.
              </Typography>
            </Box>
          )}
        </DialogContent>
        
        <DialogActions>
          {unreadCount > 0 && (
            <Button 
              onClick={() => notifications.filter(n => !n.read).forEach(n => handleMarkAsRead(n.id))}
              startIcon={<CheckIcon />}
            >
              Mark All as Read
            </Button>
          )}
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>
      
      {/* Notification Settings Dialog */}
      <Dialog
        open={settingsOpen}
        onClose={handleSettingsClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">Notification Settings</Typography>
            <IconButton onClick={handleSettingsClose} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </DialogTitle>
        
        <DialogContent dividers>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="subtitle1" gutterBottom>
                Notification Channels
              </Typography>
              
              <FormControlLabel
                control={
                  <Switch
                    checked={localSettings.emailNotifications}
                    onChange={handleSettingsChange}
                    name="emailNotifications"
                    color="primary"
                  />
                }
                label="Email Notifications"
              />
              
              <FormControlLabel
                control={
                  <Switch
                    checked={localSettings.pushNotifications}
                    onChange={handleSettingsChange}
                    name="pushNotifications"
                    color="primary"
                  />
                }
                label="Push Notifications"
              />
            </Grid>
            
            <Grid item xs={12}>
              <Divider />
            </Grid>
            
            <Grid item xs={12}>
              <Typography variant="subtitle1" gutterBottom>
                Notification Preferences
              </Typography>
              
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Notification Lead Time</InputLabel>
                <Select
                  value={localSettings.notificationLeadTime}
                  onChange={handleSettingsChange}
                  name="notificationLeadTime"
                  label="Notification Lead Time"
                >
                  <MenuItem value={1}>1 day before</MenuItem>
                  <MenuItem value={3}>3 days before</MenuItem>
                  <MenuItem value={7}>1 week before</MenuItem>
                  <MenuItem value={14}>2 weeks before</MenuItem>
                  <MenuItem value={30}>1 month before</MenuItem>
                </Select>
              </FormControl>
              
              <FormControlLabel
                control={
                  <Switch
                    checked={localSettings.dailyDigest}
                    onChange={handleSettingsChange}
                    name="dailyDigest"
                    color="primary"
                  />
                }
                label="Send daily digest instead of individual notifications"
              />
              
              <FormControlLabel
                control={
                  <Switch
                    checked={localSettings.notifyOnCompletion}
                    onChange={handleSettingsChange}
                    name="notifyOnCompletion"
                    color="primary"
                  />
                }
                label="Notify when maintenance is completed"
              />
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
  return color.replace(/rgb/i, 'rgba').replace(/\)/i, `, ${opacity})`);
};

export default MaintenanceNotifications;
