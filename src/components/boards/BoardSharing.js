import React, { useState } from 'react';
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
  Autocomplete,
  Chip,
  Avatar,
  Tooltip,
  Divider,
  useTheme
} from '@mui/material';
import {
  Share as ShareIcon,
  ContentCopy as ContentCopyIcon,
  Email as EmailIcon,
  Link as LinkIcon,
  Close as CloseIcon,
  PersonAdd as PersonAddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Check as CheckIcon
} from '@mui/icons-material';

const BoardSharing = ({ 
  board, 
  onShareUpdate,
  collaborators = [],
  currentUser = {}
}) => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const [selectedCollaborators, setSelectedCollaborators] = useState(board?.collaborators || []);
  const [newCollaborator, setNewCollaborator] = useState(null);
  const [permissionLevel, setPermissionLevel] = useState('view');
  const [linkCopied, setLinkCopied] = useState(false);
  
  // Permission options
  const permissionOptions = [
    { value: 'view', label: 'Can view' },
    { value: 'edit', label: 'Can edit' },
    { value: 'admin', label: 'Admin' }
  ];
  
  // Handle dialog open
  const handleOpen = () => {
    setOpen(true);
    // Generate share URL
    const baseUrl = window.location.origin;
    setShareUrl(`${baseUrl}/boards/shared/${board.id}`);
    // Reset state
    setSelectedCollaborators(board?.collaborators || []);
    setNewCollaborator(null);
    setPermissionLevel('view');
    setLinkCopied(false);
  };
  
  // Handle dialog close
  const handleClose = () => {
    setOpen(false);
  };
  
  // Handle copy link
  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    });
  };
  
  // Handle email share
  const handleEmailShare = () => {
    const subject = encodeURIComponent(`Shared Board: ${board.name}`);
    const body = encodeURIComponent(`Check out this board: ${shareUrl}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };
  
  // Handle add collaborator
  const handleAddCollaborator = () => {
    if (!newCollaborator) return;
    
    // Check if already added
    if (selectedCollaborators.some(c => c.id === newCollaborator.id)) {
      return;
    }
    
    const updatedCollaborators = [
      ...selectedCollaborators,
      {
        ...newCollaborator,
        permission: permissionLevel,
        addedBy: currentUser.id,
        addedAt: new Date().toISOString()
      }
    ];
    
    setSelectedCollaborators(updatedCollaborators);
    setNewCollaborator(null);
  };
  
  // Handle remove collaborator
  const handleRemoveCollaborator = (collaboratorId) => {
    const updatedCollaborators = selectedCollaborators.filter(c => c.id !== collaboratorId);
    setSelectedCollaborators(updatedCollaborators);
  };
  
  // Handle change permission
  const handleChangePermission = (collaboratorId, newPermission) => {
    const updatedCollaborators = selectedCollaborators.map(c => {
      if (c.id === collaboratorId) {
        return { ...c, permission: newPermission };
      }
      return c;
    });
    
    setSelectedCollaborators(updatedCollaborators);
  };
  
  // Handle save changes
  const handleSaveChanges = () => {
    if (onShareUpdate) {
      onShareUpdate({
        ...board,
        collaborators: selectedCollaborators,
        isShared: selectedCollaborators.length > 0
      });
    }
    handleClose();
  };
  
  // Get permission label
  const getPermissionLabel = (permission) => {
    return permissionOptions.find(option => option.value === permission)?.label || 'Can view';
  };
  
  // Get user initials
  const getUserInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };
  
  // Get avatar color
  const getAvatarColor = (userId) => {
    const colors = [
      theme.palette.primary.main,
      theme.palette.secondary.main,
      theme.palette.success.main,
      theme.palette.info.main,
      theme.palette.warning.main
    ];
    
    // Simple hash function to get consistent color for user
    const hash = userId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[hash % colors.length];
  };
  
  return (
    <>
      <Button
        variant="outlined"
        startIcon={<ShareIcon />}
        onClick={handleOpen}
        size="small"
      >
        Share
      </Button>
      
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">Share Board</Typography>
            <IconButton onClick={handleClose} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </DialogTitle>
        
        <DialogContent>
          <Grid container spacing={3}>
            {/* Share Link */}
            <Grid item xs={12}>
              <Typography variant="subtitle1" gutterBottom>
                Share Link
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <TextField
                  fullWidth
                  value={shareUrl}
                  InputProps={{
                    readOnly: true,
                    startAdornment: (
                      <LinkIcon color="action" sx={{ mr: 1 }} />
                    )
                  }}
                  sx={{ mr: 1 }}
                />
                <Button
                  variant="contained"
                  startIcon={linkCopied ? <CheckIcon /> : <ContentCopyIcon />}
                  onClick={handleCopyLink}
                  color={linkCopied ? 'success' : 'primary'}
                >
                  {linkCopied ? 'Copied!' : 'Copy'}
                </Button>
              </Box>
              
              <Button
                variant="outlined"
                startIcon={<EmailIcon />}
                onClick={handleEmailShare}
                sx={{ mr: 1 }}
              >
                Share via Email
              </Button>
            </Grid>
            
            <Grid item xs={12}>
              <Divider sx={{ my: 2 }} />
            </Grid>
            
            {/* Collaborators */}
            <Grid item xs={12}>
              <Typography variant="subtitle1" gutterBottom>
                Collaborators
              </Typography>
              
              {/* Add Collaborator */}
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 3 }}>
                <Autocomplete
                  options={collaborators.filter(c => !selectedCollaborators.some(sc => sc.id === c.id))}
                  getOptionLabel={(option) => option.name}
                  value={newCollaborator}
                  onChange={(event, newValue) => setNewCollaborator(newValue)}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Add collaborator"
                      placeholder="Search by name or email"
                      fullWidth
                    />
                  )}
                  renderOption={(props, option) => (
                    <li {...props}>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar 
                          sx={{ 
                            width: 24, 
                            height: 24, 
                            mr: 1, 
                            bgcolor: getAvatarColor(option.id),
                            fontSize: '0.75rem'
                          }}
                          src={option.avatar}
                        >
                          {getUserInitials(option.name)}
                        </Avatar>
                        <Typography variant="body2">{option.name}</Typography>
                      </Box>
                    </li>
                  )}
                  sx={{ flexGrow: 1, mr: 2 }}
                />
                
                <TextField
                  select
                  value={permissionLevel}
                  onChange={(e) => setPermissionLevel(e.target.value)}
                  SelectProps={{
                    native: true
                  }}
                  sx={{ width: 150, mr: 2 }}
                >
                  {permissionOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </TextField>
                
                <Button
                  variant="contained"
                  startIcon={<PersonAddIcon />}
                  onClick={handleAddCollaborator}
                  disabled={!newCollaborator}
                >
                  Add
                </Button>
              </Box>
              
              {/* Collaborator List */}
              {selectedCollaborators.length > 0 ? (
                <Box sx={{ mb: 2 }}>
                  {selectedCollaborators.map((collaborator) => (
                    <Box 
                      key={collaborator.id}
                      sx={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'space-between',
                        p: 2,
                        mb: 1,
                        borderRadius: 1,
                        bgcolor: theme.palette.background.default
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar 
                          sx={{ 
                            bgcolor: getAvatarColor(collaborator.id),
                            mr: 2
                          }}
                          src={collaborator.avatar}
                        >
                          {getUserInitials(collaborator.name)}
                        </Avatar>
                        
                        <Box>
                          <Typography variant="body1">
                            {collaborator.name}
                            {collaborator.id === currentUser.id && ' (You)'}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {collaborator.email}
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        {collaborator.id !== currentUser.id && (
                          <>
                            <TextField
                              select
                              value={collaborator.permission}
                              onChange={(e) => handleChangePermission(collaborator.id, e.target.value)}
                              SelectProps={{
                                native: true
                              }}
                              size="small"
                              sx={{ width: 120, mr: 1 }}
                            >
                              {permissionOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </TextField>
                            
                            <Tooltip title="Remove">
                              <IconButton 
                                size="small" 
                                color="error"
                                onClick={() => handleRemoveCollaborator(collaborator.id)}
                              >
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </>
                        )}
                        
                        {collaborator.id === currentUser.id && (
                          <Chip 
                            label="Owner" 
                            color="primary" 
                            size="small" 
                          />
                        )}
                      </Box>
                    </Box>
                  ))}
                </Box>
              ) : (
                <Box 
                  sx={{ 
                    p: 3, 
                    textAlign: 'center', 
                    bgcolor: theme.palette.background.default,
                    borderRadius: 1
                  }}
                >
                  <Typography variant="body1" color="text.secondary" gutterBottom>
                    No collaborators added yet
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Add collaborators to share this board with team members
                  </Typography>
                </Box>
              )}
            </Grid>
          </Grid>
        </DialogContent>
        
        <DialogActions>
          <Button onClick={handleClose} color="inherit">
            Cancel
          </Button>
          <Button 
            onClick={handleSaveChanges} 
            variant="contained"
          >
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default BoardSharing;
