import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Chip,
  Divider,
  Button,
  IconButton,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useTheme,
  useMediaQuery,
  Card,
  CardContent,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Tooltip
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Build as BuildIcon,
  QrCode as QrCodeIcon,
  Share as ShareIcon,
  Print as PrintIcon,
  History as HistoryIcon,
  CalendarToday as CalendarTodayIcon,
  AttachMoney as AttachMoneyIcon,
  LocationOn as LocationIcon,
  Person as PersonIcon,
  Category as CategoryIcon,
  Inventory as InventoryIcon,
  Description as DescriptionIcon,
  Business as BusinessIcon,
  SerialNumber as SerialNumberIcon,
  DateRange as DateRangeIcon,
  Image as ImageIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import QRCode from 'qrcode.react';
import { format } from 'date-fns';

// Format currency
const formatCurrency = (value) => {
  if (!value && value !== 0) return 'N/A';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value);
};

// Format date
const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  return format(new Date(dateString), 'MMM d, yyyy');
};

// Calculate days until next maintenance
const getDaysUntilMaintenance = (nextScheduledMaintenance) => {
  if (!nextScheduledMaintenance) return null;
  
  const today = new Date();
  const maintenanceDate = new Date(nextScheduledMaintenance);
  const diffTime = maintenanceDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays;
};

const EquipmentDetail = ({ 
  equipment, 
  maintenanceLogs = [], 
  onEdit, 
  onDelete, 
  onLogMaintenance,
  onPrint,
  onShare
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [tabValue, setTabValue] = useState(0);
  const [qrDialogOpen, setQrDialogOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  
  if (!equipment) {
    return (
      <Paper sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h6">Equipment not found</Typography>
      </Paper>
    );
  }
  
  const {
    id,
    name,
    description,
    status,
    category,
    purchaseDate,
    purchasePrice,
    manufacturer,
    model,
    serialNumber,
    location,
    assignedTo,
    nextScheduledMaintenance,
    lastMaintenance,
    maintenanceFrequency,
    notes,
    images = [],
    qrCode
  } = equipment;
  
  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'operational':
        return 'success';
      case 'maintenance':
        return 'warning';
      case 'repair':
        return 'error';
      case 'retired':
        return 'default';
      default:
        return 'primary';
    }
  };
  
  // Handle tab change
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };
  
  // Open QR code dialog
  const handleOpenQrDialog = () => {
    setQrDialogOpen(true);
  };
  
  // Close QR code dialog
  const handleCloseQrDialog = () => {
    setQrDialogOpen(false);
  };
  
  // Open image preview
  const handleImageClick = (image) => {
    setSelectedImage(image);
  };
  
  // Close image preview
  const handleCloseImagePreview = () => {
    setSelectedImage(null);
  };
  
  // Calculate maintenance status
  const daysUntilMaintenance = getDaysUntilMaintenance(nextScheduledMaintenance);
  const isMaintenanceDue = daysUntilMaintenance !== null && daysUntilMaintenance <= 7;
  const isMaintenanceOverdue = daysUntilMaintenance !== null && daysUntilMaintenance <= 0;
  
  // Get maintenance status text and color
  const getMaintenanceStatus = () => {
    if (!nextScheduledMaintenance) return { text: 'No schedule', color: 'default' };
    if (isMaintenanceOverdue) return { text: 'Overdue', color: 'error' };
    if (isMaintenanceDue) return { text: 'Due soon', color: 'warning' };
    return { text: 'Scheduled', color: 'primary' };
  };
  
  const maintenanceStatus = getMaintenanceStatus();
  
  return (
    <Box>
      {/* Header */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <Chip 
                label={status.charAt(0).toUpperCase() + status.slice(1)} 
                color={getStatusColor(status)}
                size="small"
                sx={{ mr: 1 }}
              />
              <Chip 
                label={category} 
                variant="outlined"
                size="small"
              />
            </Box>
            <Typography variant="h4" component="h1" gutterBottom>
              {name}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" gutterBottom>
              {manufacturer} {model}
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Button
              variant="outlined"
              startIcon={<EditIcon />}
              onClick={() => onEdit(id)}
            >
              Edit
            </Button>
            <Button
              variant="outlined"
              startIcon={<BuildIcon />}
              onClick={() => onLogMaintenance(id)}
              color="warning"
            >
              Log Maintenance
            </Button>
            <Button
              variant="outlined"
              startIcon={<QrCodeIcon />}
              onClick={handleOpenQrDialog}
            >
              QR Code
            </Button>
            <IconButton onClick={() => onShare(id)} color="primary">
              <ShareIcon />
            </IconButton>
            <IconButton onClick={() => onPrint(id)} color="primary">
              <PrintIcon />
            </IconButton>
            <IconButton onClick={() => onDelete(id)} color="error">
              <DeleteIcon />
            </IconButton>
          </Box>
        </Box>
      </Paper>
      
      {/* Tabs */}
      <Box sx={{ mb: 3 }}>
        <Tabs 
          value={tabValue} 
          onChange={handleTabChange}
          variant={isMobile ? "scrollable" : "standard"}
          scrollButtons={isMobile ? "auto" : false}
          sx={{ 
            borderBottom: 1, 
            borderColor: 'divider',
            bgcolor: 'background.paper',
            borderRadius: '4px 4px 0 0'
          }}
        >
          <Tab label="Details" />
          <Tab label="Maintenance History" />
          <Tab label="Images" />
          <Tab label="Notes" />
        </Tabs>
      </Box>
      
      {/* Tab Panels */}
      <Box sx={{ mb: 3 }}>
        {/* Details Tab */}
        {tabValue === 0 && (
          <Grid container spacing={3}>
            {/* Overview Card */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Overview
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  
                  <List disablePadding>
                    <ListItem disablePadding sx={{ py: 1 }}>
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <CategoryIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Category" 
                        secondary={category || 'N/A'} 
                        primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                        secondaryTypographyProps={{ variant: 'body1' }}
                      />
                    </ListItem>
                    
                    <ListItem disablePadding sx={{ py: 1 }}>
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <InventoryIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Status" 
                        secondary={
                          <Chip 
                            label={status.charAt(0).toUpperCase() + status.slice(1)} 
                            color={getStatusColor(status)}
                            size="small"
                          />
                        } 
                        primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                      />
                    </ListItem>
                    
                    <ListItem disablePadding sx={{ py: 1 }}>
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <LocationIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Location" 
                        secondary={location || 'N/A'} 
                        primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                        secondaryTypographyProps={{ variant: 'body1' }}
                      />
                    </ListItem>
                    
                    {assignedTo && (
                      <ListItem disablePadding sx={{ py: 1 }}>
                        <ListItemIcon sx={{ minWidth: 40 }}>
                          <PersonIcon color="primary" fontSize="small" />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Assigned To" 
                          secondary={
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Avatar 
                                sx={{ width: 24, height: 24, mr: 1, fontSize: '0.75rem' }}
                              >
                                {assignedTo.charAt(0).toUpperCase()}
                              </Avatar>
                              {assignedTo}
                            </Box>
                          } 
                          primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                        />
                      </ListItem>
                    )}
                    
                    <ListItem disablePadding sx={{ py: 1 }}>
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <DescriptionIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Description" 
                        secondary={description || 'No description provided'} 
                        primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                        secondaryTypographyProps={{ variant: 'body1' }}
                      />
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>
            
            {/* Details Card */}
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Specifications
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  
                  <List disablePadding>
                    <ListItem disablePadding sx={{ py: 1 }}>
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <BusinessIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Manufacturer" 
                        secondary={manufacturer || 'N/A'} 
                        primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                        secondaryTypographyProps={{ variant: 'body1' }}
                      />
                    </ListItem>
                    
                    <ListItem disablePadding sx={{ py: 1 }}>
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <InventoryIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Model" 
                        secondary={model || 'N/A'} 
                        primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                        secondaryTypographyProps={{ variant: 'body1' }}
                      />
                    </ListItem>
                    
                    <ListItem disablePadding sx={{ py: 1 }}>
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <SerialNumberIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Serial Number" 
                        secondary={serialNumber || 'N/A'} 
                        primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                        secondaryTypographyProps={{ variant: 'body1' }}
                      />
                    </ListItem>
                    
                    <ListItem disablePadding sx={{ py: 1 }}>
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <DateRangeIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Purchase Date" 
                        secondary={formatDate(purchaseDate)} 
                        primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                        secondaryTypographyProps={{ variant: 'body1' }}
                      />
                    </ListItem>
                    
                    <ListItem disablePadding sx={{ py: 1 }}>
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <AttachMoneyIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText 
                        primary="Purchase Price" 
                        secondary={formatCurrency(purchasePrice)} 
                        primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                        secondaryTypographyProps={{ variant: 'body1' }}
                      />
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>
            
            {/* Maintenance Card */}
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Maintenance Information
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6} md={3}>
                      <Box sx={{ textAlign: 'center', p: 2 }}>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Maintenance Status
                        </Typography>
                        <Chip 
                          label={maintenanceStatus.text}
                          color={maintenanceStatus.color}
                          sx={{ mt: 1 }}
                        />
                      </Box>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={3}>
                      <Box sx={{ textAlign: 'center', p: 2 }}>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Next Scheduled
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                          {formatDate(nextScheduledMaintenance)}
                        </Typography>
                        {daysUntilMaintenance !== null && (
                          <Typography 
                            variant="caption" 
                            color={isMaintenanceOverdue ? "error.main" : isMaintenanceDue ? "warning.main" : "text.secondary"}
                          >
                            {isMaintenanceOverdue 
                              ? `Overdue by ${Math.abs(daysUntilMaintenance)} days` 
                              : `${daysUntilMaintenance} days remaining`}
                          </Typography>
                        )}
                      </Box>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={3}>
                      <Box sx={{ textAlign: 'center', p: 2 }}>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Last Maintenance
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                          {formatDate(lastMaintenance)}
                        </Typography>
                      </Box>
                    </Grid>
                    
                    <Grid item xs={12} sm={6} md={3}>
                      <Box sx={{ textAlign: 'center', p: 2 }}>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Maintenance Frequency
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                          {maintenanceFrequency ? `${maintenanceFrequency} days` : 'Not set'}
                        </Typography>
                      </Box>
                    </Grid>
                    
                    {notes && (
                      <Grid item xs={12}>
                        <Box sx={{ p: 2, bgcolor: 'background.default', borderRadius: 1 }}>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            Maintenance Notes
                          </Typography>
                          <Typography variant="body2">
                            {notes}
                          </Typography>
                        </Box>
                      </Grid>
                    )}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}
        
        {/* Maintenance History Tab */}
        {tabValue === 1 && (
          <Paper>
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6">
                Maintenance History
              </Typography>
              <Button
                variant="contained"
                startIcon={<BuildIcon />}
                onClick={() => onLogMaintenance(id)}
              >
                Log Maintenance
              </Button>
            </Box>
            <Divider />
            
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell>Performed By</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell align="right">Cost</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {maintenanceLogs.length > 0 ? (
                    maintenanceLogs.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell>{formatDate(log.timestamp)}</TableCell>
                        <TableCell>
                          <Chip 
                            label={log.type.charAt(0).toUpperCase() + log.type.slice(1)} 
                            color={log.type === 'scheduled' ? 'primary' : log.type === 'repair' ? 'warning' : 'default'}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>{log.performedBy || 'N/A'}</TableCell>
                        <TableCell>
                          <Tooltip title={log.description} arrow>
                            <Typography
                              variant="body2"
                              sx={{
                                maxWidth: 200,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap'
                              }}
                            >
                              {log.description}
                            </Typography>
                          </Tooltip>
                        </TableCell>
                        <TableCell align="right">{formatCurrency(log.cost)}</TableCell>
                        <TableCell align="right">
                          <IconButton size="small">
                            <HistoryIcon fontSize="small" />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} align="center" sx={{ py: 3 }}>
                        <Typography variant="body2" color="text.secondary">
                          No maintenance logs found
                        </Typography>
                        <Button
                          variant="outlined"
                          startIcon={<BuildIcon />}
                          onClick={() => onLogMaintenance(id)}
                          sx={{ mt: 1 }}
                        >
                          Log First Maintenance
                        </Button>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        )}
        
        {/* Images Tab */}
        {tabValue === 2 && (
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Equipment Images
            </Typography>
            <Divider sx={{ mb: 2 }} />
            
            {images.length > 0 ? (
              <Grid container spacing={2}>
                {images.map((image, index) => (
                  <Grid item xs={6} sm={4} md={3} key={index}>
                    <Box
                      sx={{
                        position: 'relative',
                        paddingTop: '100%',
                        borderRadius: 1,
                        overflow: 'hidden',
                        cursor: 'pointer',
                        '&:hover': {
                          '& .MuiBox-root': {
                            opacity: 1
                          }
                        }
                      }}
                      onClick={() => handleImageClick(image)}
                    >
                      <img
                        src={image}
                        alt={`Equipment ${index + 1}`}
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
                      />
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          bgcolor: 'rgba(0, 0, 0, 0.5)',
                          opacity: 0,
                          transition: 'opacity 0.2s',
                          color: 'white'
                        }}
                      >
                        <ImageIcon />
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <ImageIcon sx={{ fontSize: 48, color: 'text.secondary', opacity: 0.5, mb: 2 }} />
                <Typography variant="body1" color="text.secondary" gutterBottom>
                  No images available
                </Typography>
                <Button
                  variant="outlined"
                  onClick={() => onEdit(id)}
                  sx={{ mt: 1 }}
                >
                  Add Images
                </Button>
              </Box>
            )}
          </Paper>
        )}
        
        {/* Notes Tab */}
        {tabValue === 3 && (
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Notes
            </Typography>
            <Divider sx={{ mb: 2 }} />
            
            {notes ? (
              <Typography variant="body1" sx={{ whiteSpace: 'pre-line' }}>
                {notes}
              </Typography>
            ) : (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <DescriptionIcon sx={{ fontSize: 48, color: 'text.secondary', opacity: 0.5, mb: 2 }} />
                <Typography variant="body1" color="text.secondary" gutterBottom>
                  No notes available
                </Typography>
                <Button
                  variant="outlined"
                  onClick={() => onEdit(id)}
                  sx={{ mt: 1 }}
                >
                  Add Notes
                </Button>
              </Box>
            )}
          </Paper>
        )}
      </Box>
      
      {/* QR Code Dialog */}
      <Dialog
        open={qrDialogOpen}
        onClose={handleCloseQrDialog}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">Equipment QR Code</Typography>
            <IconButton onClick={handleCloseQrDialog} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 2 }}>
            <QRCode 
              value={qrCode || `equipment:${id}`} 
              size={200}
              level="H"
              includeMargin
            />
            <Typography variant="subtitle1" sx={{ mt: 2 }}>
              {name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {manufacturer} {model}
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseQrDialog}>Close</Button>
          <Button variant="contained" startIcon={<PrintIcon />}>
            Print QR Code
          </Button>
        </DialogActions>
      </Dialog>
      
      {/* Image Preview Dialog */}
      <Dialog
        open={Boolean(selectedImage)}
        onClose={handleCloseImagePreview}
        maxWidth="md"
        fullWidth
      >
        {selectedImage && (
          <>
            <DialogTitle>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6">Image Preview</Typography>
                <IconButton onClick={handleCloseImagePreview} size="small">
                  <CloseIcon fontSize="small" />
                </IconButton>
              </Box>
            </DialogTitle>
            <DialogContent>
              <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
                <img
                  src={selectedImage}
                  alt="Equipment"
                  style={{
                    maxWidth: '100%',
                    maxHeight: '70vh',
                    objectFit: 'contain'
                  }}
                />
              </Box>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseImagePreview}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default EquipmentDetail;
