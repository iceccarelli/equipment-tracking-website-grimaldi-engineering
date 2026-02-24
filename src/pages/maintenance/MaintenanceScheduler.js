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
  useTheme
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Close as CloseIcon,
  Notifications as NotificationsIcon,
  NotificationsActive as NotificationsActiveIcon,
  NotificationsOff as NotificationsOffIcon,
  Email as EmailIcon,
  CalendarMonth as CalendarMonthIcon,
  Repeat as RepeatIcon
} from '@mui/icons-material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { addDays, addWeeks, addMonths, addYears, format } from 'date-fns';

const MaintenanceScheduler = ({ 
  equipment = [], 
  onScheduleMaintenance,
  onUpdateSchedule,
  onDeleteSchedule,
  maintenanceSchedules = []
}) => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [formData, setFormData] = useState({
    equipmentId: '',
    title: '',
    description: '',
    startDate: new Date(),
    frequency: 'once',
    interval: 1,
    intervalUnit: 'months',
    notifyBefore: 7,
    notifyByEmail: true,
    notifyBySystem: true,
    assignedTo: '',
    priority: 'medium',
    estimatedDuration: 60,
    estimatedCost: 0
  });
  
  // Reset form when dialog opens/closes
  useEffect(() => {
    if (!open) {
      setSelectedSchedule(null);
      resetForm();
    }
  }, [open]);
  
  // Update form when selected schedule changes
  useEffect(() => {
    if (selectedSchedule) {
      setFormData({
        equipmentId: selectedSchedule.equipmentId || '',
        title: selectedSchedule.title || '',
        description: selectedSchedule.description || '',
        startDate: new Date(selectedSchedule.startDate) || new Date(),
        frequency: selectedSchedule.frequency || 'once',
        interval: selectedSchedule.interval || 1,
        intervalUnit: selectedSchedule.intervalUnit || 'months',
        notifyBefore: selectedSchedule.notifyBefore || 7,
        notifyByEmail: selectedSchedule.notifyByEmail !== false,
        notifyBySystem: selectedSchedule.notifyBySystem !== false,
        assignedTo: selectedSchedule.assignedTo || '',
        priority: selectedSchedule.priority || 'medium',
        estimatedDuration: selectedSchedule.estimatedDuration || 60,
        estimatedCost: selectedSchedule.estimatedCost || 0
      });
    }
  }, [selectedSchedule]);
  
  // Reset form to defaults
  const resetForm = () => {
    setFormData({
      equipmentId: '',
      title: '',
      description: '',
      startDate: new Date(),
      frequency: 'once',
      interval: 1,
      intervalUnit: 'months',
      notifyBefore: 7,
      notifyByEmail: true,
      notifyBySystem: true,
      assignedTo: '',
      priority: 'medium',
      estimatedDuration: 60,
      estimatedCost: 0
    });
  };
  
  // Handle dialog open
  const handleOpen = (schedule = null) => {
    setSelectedSchedule(schedule);
    setOpen(true);
  };
  
  // Handle dialog close
  const handleClose = () => {
    setOpen(false);
  };
  
  // Handle form change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };
  
  // Handle date change
  const handleDateChange = (date) => {
    setFormData(prev => ({
      ...prev,
      startDate: date
    }));
  };
  
  // Handle form submit
  const handleSubmit = () => {
    const scheduleData = {
      ...formData,
      startDate: formData.startDate.toISOString()
    };
    
    if (selectedSchedule) {
      onUpdateSchedule({
        ...selectedSchedule,
        ...scheduleData
      });
    } else {
      onScheduleMaintenance({
        id: `schedule-${Date.now()}`,
        createdAt: new Date().toISOString(),
        ...scheduleData
      });
    }
    
    handleClose();
  };
  
  // Handle delete schedule
  const handleDeleteSchedule = () => {
    if (selectedSchedule && onDeleteSchedule) {
      onDeleteSchedule(selectedSchedule.id);
      handleClose();
    }
  };
  
  // Calculate next maintenance date
  const calculateNextDate = (schedule) => {
    if (!schedule || !schedule.startDate) return 'N/A';
    
    const startDate = new Date(schedule.startDate);
    
    if (schedule.frequency === 'once') {
      return format(startDate, 'MMM d, yyyy');
    }
    
    // Find the next occurrence based on current date
    const today = new Date();
    let nextDate = new Date(startDate);
    
    if (schedule.frequency === 'custom') {
      const { interval, intervalUnit } = schedule;
      
      // Keep adding intervals until we find a date in the future
      while (nextDate <= today) {
        switch (intervalUnit) {
          case 'days':
            nextDate = addDays(nextDate, interval);
            break;
          case 'weeks':
            nextDate = addWeeks(nextDate, interval);
            break;
          case 'months':
            nextDate = addMonths(nextDate, interval);
            break;
          case 'years':
            nextDate = addYears(nextDate, interval);
            break;
          default:
            nextDate = addMonths(nextDate, interval);
        }
      }
    } else {
      // Predefined frequencies
      while (nextDate <= today) {
        switch (schedule.frequency) {
          case 'daily':
            nextDate = addDays(nextDate, 1);
            break;
          case 'weekly':
            nextDate = addWeeks(nextDate, 1);
            break;
          case 'biweekly':
            nextDate = addWeeks(nextDate, 2);
            break;
          case 'monthly':
            nextDate = addMonths(nextDate, 1);
            break;
          case 'quarterly':
            nextDate = addMonths(nextDate, 3);
            break;
          case 'biannually':
            nextDate = addMonths(nextDate, 6);
            break;
          case 'annually':
            nextDate = addYears(nextDate, 1);
            break;
          default:
            nextDate = addMonths(nextDate, 1);
        }
      }
    }
    
    return format(nextDate, 'MMM d, yyyy');
  };
  
  // Get equipment by ID
  const getEquipmentById = (id) => {
    return equipment.find(item => item.id === id) || { name: 'Unknown Equipment' };
  };
  
  // Get priority color
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'low':
        return 'success';
      case 'medium':
        return 'info';
      case 'high':
        return 'warning';
      case 'critical':
        return 'error';
      default:
        return 'default';
    }
  };
  
  // Get frequency display text
  const getFrequencyText = (schedule) => {
    if (!schedule) return 'One-time';
    
    switch (schedule.frequency) {
      case 'once':
        return 'One-time';
      case 'daily':
        return 'Daily';
      case 'weekly':
        return 'Weekly';
      case 'biweekly':
        return 'Bi-weekly';
      case 'monthly':
        return 'Monthly';
      case 'quarterly':
        return 'Quarterly';
      case 'biannually':
        return 'Bi-annually';
      case 'annually':
        return 'Annually';
      case 'custom':
        return `Every ${schedule.interval} ${schedule.intervalUnit}`;
      default:
        return 'Custom';
    }
  };
  
  // Format currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  };
  
  // Format duration
  const formatDuration = (minutes) => {
    if (!minutes && minutes !== 0) return 'N/A';
    
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    
    if (hours === 0) {
      return `${mins} min${mins !== 1 ? 's' : ''}`;
    } else if (mins === 0) {
      return `${hours} hour${hours !== 1 ? 's' : ''}`;
    } else {
      return `${hours} hour${hours !== 1 ? 's' : ''} ${mins} min${mins !== 1 ? 's' : ''}`;
    }
  };
  
  return (
    <>
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6">Maintenance Schedules</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpen()}
        >
          Schedule Maintenance
        </Button>
      </Box>
      
      {maintenanceSchedules.length > 0 ? (
        <Grid container spacing={3}>
          {maintenanceSchedules.map((schedule) => {
            const equipment = getEquipmentById(schedule.equipmentId);
            
            return (
              <Grid item xs={12} md={6} lg={4} key={schedule.id}>
                <Paper 
                  sx={{ 
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: 6
                    }
                  }}
                >
                  <Box 
                    sx={{ 
                      p: 2, 
                      borderBottom: `1px solid ${theme.palette.divider}`,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start'
                    }}
                  >
                    <Box>
                      <Typography variant="subtitle1" gutterBottom>
                        {schedule.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {equipment.name}
                      </Typography>
                    </Box>
                    <Chip 
                      label={schedule.priority.charAt(0).toUpperCase() + schedule.priority.slice(1)} 
                      color={getPriorityColor(schedule.priority)}
                      size="small"
                    />
                  </Box>
                  
                  <Box sx={{ p: 2, flexGrow: 1 }}>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Frequency
                        </Typography>
                        <Typography variant="body2">
                          {getFrequencyText(schedule)}
                        </Typography>
                      </Grid>
                      
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Next Due
                        </Typography>
                        <Typography variant="body2" fontWeight="medium">
                          {calculateNextDate(schedule)}
                        </Typography>
                      </Grid>
                      
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Duration
                        </Typography>
                        <Typography variant="body2">
                          {formatDuration(schedule.estimatedDuration)}
                        </Typography>
                      </Grid>
                      
                      <Grid item xs={6}>
                        <Typography variant="caption" color="text.secondary">
                          Est. Cost
                        </Typography>
                        <Typography variant="body2">
                          {formatCurrency(schedule.estimatedCost)}
                        </Typography>
                      </Grid>
                      
                      {schedule.description && (
                        <Grid item xs={12}>
                          <Typography variant="caption" color="text.secondary">
                            Description
                          </Typography>
                          <Typography 
                            variant="body2"
                            sx={{
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical'
                            }}
                          >
                            {schedule.description}
                          </Typography>
                        </Grid>
                      )}
                      
                      <Grid item xs={12}>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          {schedule.notifyByEmail && (
                            <Tooltip title="Email Notifications">
                              <EmailIcon fontSize="small" color="action" />
                            </Tooltip>
                          )}
                          {schedule.notifyBySystem && (
                            <Tooltip title="System Notifications">
                              <NotificationsIcon fontSize="small" color="action" />
                            </Tooltip>
                          )}
                          <Tooltip title={`Notify ${schedule.notifyBefore} days before`}>
                            <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
                              {schedule.notifyBefore} days before
                            </Typography>
                          </Tooltip>
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>
                  
                  <Box 
                    sx={{ 
                      p: 1, 
                      borderTop: `1px solid ${theme.palette.divider}`,
                      display: 'flex',
                      justifyContent: 'flex-end',
                      gap: 1
                    }}
                  >
                    <Button
                      size="small"
                      startIcon={<EditIcon />}
                      onClick={() => handleOpen(schedule)}
                    >
                      Edit
                    </Button>
                    <IconButton 
                      size="small" 
                      color="error"
                      onClick={() => {
                        setSelectedSchedule(schedule);
                        handleDeleteSchedule();
                      }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      ) : (
        <Paper sx={{ p: 3, textAlign: 'center' }}>
          <CalendarMonthIcon sx={{ fontSize: 48, color: 'text.secondary', opacity: 0.5, mb: 2 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No maintenance schedules
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            Create maintenance schedules to keep track of regular equipment maintenance.
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpen()}
          >
            Schedule Maintenance
          </Button>
        </Paper>
      )}
      
      {/* Schedule Maintenance Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">
              {selectedSchedule ? 'Edit Maintenance Schedule' : 'Schedule Maintenance'}
            </Typography>
            <IconButton onClick={handleClose} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </DialogTitle>
        
        <DialogContent dividers>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Grid container spacing={3}>
              {/* Basic Information */}
              <Grid item xs={12}>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Basic Information
                </Typography>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel>Equipment</InputLabel>
                  <Select
                    name="equipmentId"
                    value={formData.equipmentId}
                    onChange={handleChange}
                    label="Equipment"
                  >
                    {equipment.map((item) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel>Priority</InputLabel>
                  <Select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    label="Priority"
                  >
                    <MenuItem value="low">Low</MenuItem>
                    <MenuItem value="medium">Medium</MenuItem>
                    <MenuItem value="high">High</MenuItem>
                    <MenuItem value="critical">Critical</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Maintenance Title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Monthly Filter Change, Annual Inspection"
                />
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  multiline
                  rows={3}
                  placeholder="Describe the maintenance tasks to be performed"
                />
              </Grid>
              
              {/* Schedule Information */}
              <Grid item xs={12}>
                <Divider sx={{ my: 1 }} />
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Schedule Information
                </Typography>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <DatePicker
                  label="Start Date"
                  value={formData.startDate}
                  onChange={handleDateChange}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      required: true
                    }
                  }}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel>Frequency</InputLabel>
                  <Select
                    name="frequency"
                    value={formData.frequency}
                    onChange={handleChange}
                    label="Frequency"
                  >
                    <MenuItem value="once">One-time</MenuItem>
                    <MenuItem value="daily">Daily</MenuItem>
                    <MenuItem value="weekly">Weekly</MenuItem>
                    <MenuItem value="biweekly">Bi-weekly</MenuItem>
                    <MenuItem value="monthly">Monthly</MenuItem>
                    <MenuItem value="quarterly">Quarterly</MenuItem>
                    <MenuItem value="biannually">Bi-annually</MenuItem>
                    <MenuItem value="annually">Annually</MenuItem>
                    <MenuItem value="custom">Custom</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              
              {formData.frequency === 'custom' && (
                <>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Interval"
                      name="interval"
                      type="number"
                      value={formData.interval}
                      onChange={handleChange}
                      InputProps={{ inputProps: { min: 1 } }}
                    />
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                      <InputLabel>Interval Unit</InputLabel>
                      <Select
                        name="intervalUnit"
                        value={formData.intervalUnit}
                        onChange={handleChange}
                        label="Interval Unit"
                      >
                        <MenuItem value="days">Days</MenuItem>
                        <MenuItem value="weeks">Weeks</MenuItem>
                        <MenuItem value="months">Months</MenuItem>
                        <MenuItem value="years">Years</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </>
              )}
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Estimated Duration (minutes)"
                  name="estimatedDuration"
                  type="number"
                  value={formData.estimatedDuration}
                  onChange={handleChange}
                  InputProps={{ inputProps: { min: 0 } }}
                  helperText="Estimated time to complete maintenance"
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Estimated Cost"
                  name="estimatedCost"
                  type="number"
                  value={formData.estimatedCost}
                  onChange={handleChange}
                  InputProps={{ 
                    inputProps: { min: 0, step: 0.01 },
                    startAdornment: <Box component="span" sx={{ mr: 1 }}>$</Box>
                  }}
                  helperText="Estimated cost for parts and labor"
                />
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Assigned To"
                  name="assignedTo"
                  value={formData.assignedTo}
                  onChange={handleChange}
                  placeholder="Name or department responsible for maintenance"
                />
              </Grid>
              
              {/* Notification Settings */}
              <Grid item xs={12}>
                <Divider sx={{ my: 1 }} />
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Notification Settings
                </Typography>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Notify Days Before"
                  name="notifyBefore"
                  type="number"
                  value={formData.notifyBefore}
                  onChange={handleChange}
                  InputProps={{ inputProps: { min: 0 } }}
                  helperText="Days before due date to send notification"
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Box sx={{ display: 'flex', gap: 2, height: '100%', alignItems: 'center' }}>
                  <FormControl component="fieldset">
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Checkbox
                        checked={formData.notifyByEmail}
                        onChange={(e) => setFormData(prev => ({ ...prev, notifyByEmail: e.target.checked }))}
                        name="notifyByEmail"
                        color="primary"
                      />
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <EmailIcon sx={{ mr: 1 }} />
                        <Typography>Email Notifications</Typography>
                      </Box>
                    </Box>
                  </FormControl>
                  
                  <FormControl component="fieldset">
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Checkbox
                        checked={formData.notifyBySystem}
                        onChange={(e) => setFormData(prev => ({ ...prev, notifyBySystem: e.target.checked }))}
                        name="notifyBySystem"
                        color="primary"
                      />
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <NotificationsIcon sx={{ mr: 1 }} />
                        <Typography>System Notifications</Typography>
                      </Box>
                    </Box>
                  </FormControl>
                </Box>
              </Grid>
            </Grid>
          </LocalizationProvider>
        </DialogContent>
        
        <DialogActions>
          {selectedSchedule && (
            <Button 
              color="error" 
              onClick={handleDeleteSchedule}
              startIcon={<DeleteIcon />}
            >
              Delete
            </Button>
          )}
          <Box sx={{ flexGrow: 1 }} />
          <Button onClick={handleClose}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleSubmit}
            disabled={!formData.equipmentId || !formData.title}
          >
            {selectedSchedule ? 'Update Schedule' : 'Create Schedule'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default MaintenanceScheduler;
