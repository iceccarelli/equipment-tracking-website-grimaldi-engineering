import React, { useState } from 'react';
import {
  Box,
  Typography,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  Grid,
  Tooltip,
  useTheme
} from '@mui/material';
import {
  Circle as CircleIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Warning as WarningIcon,
  HourglassEmpty as HourglassEmptyIcon,
  Build as BuildIcon,
  MoreVert as MoreVertIcon,
  Edit as EditIcon,
  History as HistoryIcon,
  EventNote as EventNoteIcon
} from '@mui/icons-material';
import { format } from 'date-fns';

// Status options
const STATUS_OPTIONS = [
  { value: 'operational', label: 'Operational', color: 'success', icon: CheckCircleIcon },
  { value: 'maintenance', label: 'Under Maintenance', color: 'warning', icon: BuildIcon },
  { value: 'repair', label: 'Needs Repair', color: 'error', icon: ErrorIcon },
  { value: 'inspection', label: 'Needs Inspection', color: 'info', icon: WarningIcon },
  { value: 'inactive', label: 'Inactive', color: 'default', icon: HourglassEmptyIcon }
];

const EquipmentStatus = ({ 
  equipment, 
  onUpdateStatus,
  showHistory = false,
  compact = false
}) => {
  const theme = useTheme();
  const [menuAnchorEl, setMenuAnchorEl] = useState(null);
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [historyDialogOpen, setHistoryDialogOpen] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [statusNote, setStatusNote] = useState('');
  
  // Current status
  const currentStatus = equipment?.status || 'operational';
  const statusOption = STATUS_OPTIONS.find(option => option.value === currentStatus) || STATUS_OPTIONS[0];
  
  // Status history
  const statusHistory = equipment?.statusHistory || [];
  
  // Handle menu open
  const handleMenuOpen = (event) => {
    setMenuAnchorEl(event.currentTarget);
  };
  
  // Handle menu close
  const handleMenuClose = () => {
    setMenuAnchorEl(null);
  };
  
  // Handle status dialog open
  const handleStatusDialogOpen = (status) => {
    setNewStatus(status);
    setStatusNote('');
    setStatusDialogOpen(true);
    handleMenuClose();
  };
  
  // Handle status dialog close
  const handleStatusDialogClose = () => {
    setStatusDialogOpen(false);
  };
  
  // Handle history dialog open
  const handleHistoryDialogOpen = () => {
    setHistoryDialogOpen(true);
    handleMenuClose();
  };
  
  // Handle history dialog close
  const handleHistoryDialogClose = () => {
    setHistoryDialogOpen(false);
  };
  
  // Handle status update
  const handleStatusUpdate = () => {
    if (onUpdateStatus) {
      onUpdateStatus({
        status: newStatus,
        note: statusNote,
        timestamp: new Date().toISOString()
      });
    }
    handleStatusDialogClose();
  };
  
  // Get status icon
  const StatusIcon = statusOption.icon;
  
  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return format(new Date(dateString), 'MMM d, yyyy h:mm a');
  };
  
  // Render compact version
  if (compact) {
    return (
      <Tooltip title={`Status: ${statusOption.label}`}>
        <Chip
          icon={<StatusIcon fontSize="small" />}
          label={statusOption.label}
          color={statusOption.color}
          size="small"
          onClick={onUpdateStatus ? handleMenuOpen : undefined}
          sx={{ cursor: onUpdateStatus ? 'pointer' : 'default' }}
        />
      </Tooltip>
    );
  }
  
  return (
    <>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Chip
            icon={<StatusIcon fontSize="small" />}
            label={statusOption.label}
            color={statusOption.color}
            sx={{ mr: 1 }}
          />
          
          {equipment?.lastStatusChange && (
            <Typography variant="caption" color="text.secondary">
              Updated {formatDate(equipment.lastStatusChange)}
            </Typography>
          )}
        </Box>
        
        {onUpdateStatus && (
          <IconButton size="small" onClick={handleMenuOpen}>
            <MoreVertIcon fontSize="small" />
          </IconButton>
        )}
      </Box>
      
      {/* Status Menu */}
      <Menu
        anchorEl={menuAnchorEl}
        open={Boolean(menuAnchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem disabled>
          <Typography variant="subtitle2">Change Status</Typography>
        </MenuItem>
        
        <Divider />
        
        {STATUS_OPTIONS.map((option) => (
          <MenuItem 
            key={option.value}
            onClick={() => handleStatusDialogOpen(option.value)}
            disabled={option.value === currentStatus}
          >
            <ListItemIcon>
              <option.icon fontSize="small" color={option.color} />
            </ListItemIcon>
            <ListItemText>{option.label}</ListItemText>
          </MenuItem>
        ))}
        
        {showHistory && statusHistory.length > 0 && (
          <>
            <Divider />
            
            <MenuItem onClick={handleHistoryDialogOpen}>
              <ListItemIcon>
                <HistoryIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>View Status History</ListItemText>
            </MenuItem>
          </>
        )}
      </Menu>
      
      {/* Status Update Dialog */}
      <Dialog
        open={statusDialogOpen}
        onClose={handleStatusDialogClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          Update Equipment Status
        </DialogTitle>
        
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  label="Status"
                >
                  {STATUS_OPTIONS.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <option.icon fontSize="small" color={option.color} sx={{ mr: 1 }} />
                        {option.label}
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Status Note"
                multiline
                rows={3}
                value={statusNote}
                onChange={(e) => setStatusNote(e.target.value)}
                placeholder="Add a note about this status change (optional)"
              />
            </Grid>
          </Grid>
        </DialogContent>
        
        <DialogActions>
          <Button onClick={handleStatusDialogClose}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleStatusUpdate}
            disabled={!newStatus}
          >
            Update Status
          </Button>
        </DialogActions>
      </Dialog>
      
      {/* Status History Dialog */}
      {showHistory && (
        <Dialog
          open={historyDialogOpen}
          onClose={handleHistoryDialogClose}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>
            Status History
          </DialogTitle>
          
          <DialogContent>
            {statusHistory.length > 0 ? (
              <Box sx={{ mt: 1 }}>
                {statusHistory.map((entry, index) => {
                  const entryStatus = STATUS_OPTIONS.find(option => option.value === entry.status) || STATUS_OPTIONS[0];
                  const EntryIcon = entryStatus.icon;
                  
                  return (
                    <Box 
                      key={index}
                      sx={{ 
                        mb: 2, 
                        pb: 2,
                        borderBottom: index < statusHistory.length - 1 ? `1px solid ${theme.palette.divider}` : 'none'
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                        <Box 
                          sx={{ 
                            mr: 2,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center'
                          }}
                        >
                          <EntryIcon color={entryStatus.color} />
                          {index < statusHistory.length - 1 && (
                            <Box 
                              sx={{ 
                                height: 30, 
                                width: 2, 
                                bgcolor: theme.palette.divider,
                                my: 0.5
                              }} 
                            />
                          )}
                        </Box>
                        
                        <Box sx={{ flexGrow: 1 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <Typography variant="subtitle1">
                              {entryStatus.label}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {formatDate(entry.timestamp)}
                            </Typography>
                          </Box>
                          
                          {entry.note && (
                            <Typography variant="body2" sx={{ mt: 1 }}>
                              {entry.note}
                            </Typography>
                          )}
                          
                          {entry.user && (
                            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                              Updated by {entry.user}
                            </Typography>
                          )}
                        </Box>
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            ) : (
              <Box sx={{ textAlign: 'center', py: 3 }}>
                <HistoryIcon sx={{ fontSize: 40, color: 'text.secondary', opacity: 0.5, mb: 1 }} />
                <Typography variant="body1" color="text.secondary">
                  No status history available
                </Typography>
              </Box>
            )}
          </DialogContent>
          
          <DialogActions>
            <Button onClick={handleHistoryDialogClose}>Close</Button>
          </DialogActions>
        </Dialog>
      )}
    </>
  );
};

// Helper component for rendering just the status indicator
export const EquipmentStatusIndicator = ({ status }) => {
  const statusOption = STATUS_OPTIONS.find(option => option.value === status) || STATUS_OPTIONS[0];
  const StatusIcon = statusOption.icon;
  
  return (
    <Tooltip title={statusOption.label}>
      <StatusIcon color={statusOption.color} fontSize="small" />
    </Tooltip>
  );
};

export default EquipmentStatus;
