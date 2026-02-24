import React, { useState } from 'react';
import {
  Paper,
  Typography,
  Box,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Divider,
  InputAdornment,
  IconButton,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useTheme
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import {
  Save as SaveIcon,
  Cancel as CancelIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
  PhotoCamera as PhotoCameraIcon,
  AttachMoney as AttachMoneyIcon,
  Build as BuildIcon
} from '@mui/icons-material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { format } from 'date-fns';

// Validation schema
const validationSchema = Yup.object({
  equipmentId: Yup.string().required('Equipment is required'),
  type: Yup.string().required('Maintenance type is required'),
  timestamp: Yup.date().required('Date is required'),
  description: Yup.string().required('Description is required'),
  performedBy: Yup.string().required('Performed by is required'),
  cost: Yup.number().min(0, 'Cost must be positive').required('Cost is required')
});

const MaintenanceLogForm = ({ 
  equipment = [], 
  initialValues = {
    equipmentId: '',
    type: 'scheduled',
    timestamp: new Date(),
    description: '',
    performedBy: '',
    cost: 0,
    parts: [],
    images: [],
    notes: ''
  },
  onSubmit,
  onCancel,
  isEditMode = false
}) => {
  const theme = useTheme();
  const [newPart, setNewPart] = useState({ name: '', quantity: 1, cost: 0 });
  const [imageFiles, setImageFiles] = useState([]);
  const [partDialogOpen, setPartDialogOpen] = useState(false);
  
  // Maintenance types
  const maintenanceTypes = [
    { value: 'scheduled', label: 'Scheduled Maintenance' },
    { value: 'repair', label: 'Repair' },
    { value: 'inspection', label: 'Inspection' },
    { value: 'other', label: 'Other' }
  ];
  
  // Formik setup
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      // Calculate total cost (maintenance cost + parts cost)
      const partsCost = values.parts.reduce((total, part) => total + (part.cost * part.quantity), 0);
      const totalCost = values.cost + partsCost;
      
      // Combine form values with image files
      const maintenanceData = {
        ...values,
        totalCost,
        images: [...(values.images || []), ...imageFiles]
      };
      
      onSubmit(maintenanceData);
    }
  });
  
  // Handle image upload
  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    if (files.length === 0) return;
    
    // Process each file
    const newImageFiles = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      name: file.name
    }));
    
    setImageFiles(prev => [...prev, ...newImageFiles]);
  };
  
  // Remove image
  const handleRemoveImage = (index) => {
    const newImageFiles = [...imageFiles];
    
    // Release object URL to prevent memory leaks
    if (newImageFiles[index]?.preview) {
      URL.revokeObjectURL(newImageFiles[index].preview);
    }
    
    newImageFiles.splice(index, 1);
    setImageFiles(newImageFiles);
  };
  
  // Remove existing image
  const handleRemoveExistingImage = (index) => {
    const newImages = [...formik.values.images];
    newImages.splice(index, 1);
    formik.setFieldValue('images', newImages);
  };
  
  // Handle part dialog open
  const handlePartDialogOpen = () => {
    setPartDialogOpen(true);
  };
  
  // Handle part dialog close
  const handlePartDialogClose = () => {
    setPartDialogOpen(false);
    setNewPart({ name: '', quantity: 1, cost: 0 });
  };
  
  // Handle add part
  const handleAddPart = () => {
    if (!newPart.name) return;
    
    const updatedParts = [...formik.values.parts, newPart];
    formik.setFieldValue('parts', updatedParts);
    
    handlePartDialogClose();
  };
  
  // Handle remove part
  const handleRemovePart = (index) => {
    const updatedParts = [...formik.values.parts];
    updatedParts.splice(index, 1);
    formik.setFieldValue('parts', updatedParts);
  };
  
  // Calculate total parts cost
  const calculatePartsCost = () => {
    return formik.values.parts.reduce((total, part) => total + (part.cost * part.quantity), 0);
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
  
  // Get selected equipment
  const selectedEquipment = equipment.find(item => item.id === formik.values.equipmentId);
  
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        {isEditMode ? 'Edit Maintenance Log' : 'Log Maintenance'}
      </Typography>
      <Typography variant="body2" color="text.secondary" paragraph>
        {isEditMode 
          ? 'Update the maintenance information below.' 
          : 'Record maintenance activities for your equipment.'}
      </Typography>
      
      <Divider sx={{ my: 2 }} />
      
      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={3}>
          {/* Basic Information */}
          <Grid item xs={12}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Basic Information
            </Typography>
          </Grid>
          
          {/* Equipment */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={formik.touched.equipmentId && Boolean(formik.errors.equipmentId)}>
              <InputLabel id="equipment-label" required>Equipment</InputLabel>
              <Select
                labelId="equipment-label"
                id="equipmentId"
                name="equipmentId"
                value={formik.values.equipmentId}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                label="Equipment"
              >
                {equipment.map((item) => (
                  <MenuItem key={item.id} value={item.id}>
                    {item.name} ({item.manufacturer} {item.model})
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.equipmentId && formik.errors.equipmentId && (
                <Typography variant="caption" color="error">
                  {formik.errors.equipmentId}
                </Typography>
              )}
            </FormControl>
          </Grid>
          
          {/* Maintenance Type */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={formik.touched.type && Boolean(formik.errors.type)}>
              <InputLabel id="type-label" required>Maintenance Type</InputLabel>
              <Select
                labelId="type-label"
                id="type"
                name="type"
                value={formik.values.type}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                label="Maintenance Type"
              >
                {maintenanceTypes.map((type) => (
                  <MenuItem key={type.value} value={type.value}>
                    {type.label}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.type && formik.errors.type && (
                <Typography variant="caption" color="error">
                  {formik.errors.type}
                </Typography>
              )}
            </FormControl>
          </Grid>
          
          {/* Date */}
          <Grid item xs={12} sm={6}>
            <DatePicker
              label="Maintenance Date"
              value={formik.values.timestamp}
              onChange={(value) => formik.setFieldValue('timestamp', value)}
              slotProps={{
                textField: {
                  fullWidth: true,
                  required: true,
                  error: formik.touched.timestamp && Boolean(formik.errors.timestamp),
                  helperText: formik.touched.timestamp && formik.errors.timestamp
                }
              }}
            />
          </Grid>
          
          {/* Performed By */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              id="performedBy"
              name="performedBy"
              label="Performed By"
              value={formik.values.performedBy}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.performedBy && Boolean(formik.errors.performedBy)}
              helperText={formik.touched.performedBy && formik.errors.performedBy}
              required
            />
          </Grid>
          
          {/* Description */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              id="description"
              name="description"
              label="Description"
              multiline
              rows={3}
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.description && Boolean(formik.errors.description)}
              helperText={formik.touched.description && formik.errors.description}
              required
            />
          </Grid>
          
          {/* Cost */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              id="cost"
              name="cost"
              label="Labor/Service Cost"
              type="number"
              InputProps={{
                startAdornment: <InputAdornment position="start">$</InputAdornment>,
              }}
              value={formik.values.cost}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.cost && Boolean(formik.errors.cost)}
              helperText={formik.touched.cost && formik.errors.cost}
              required
            />
          </Grid>
          
          {/* Parts Section */}
          <Grid item xs={12} sx={{ mt: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Parts Used
            </Typography>
          </Grid>
          
          <Grid item xs={12}>
            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                Add parts or materials used during maintenance
              </Typography>
              <Button
                variant="outlined"
                startIcon={<AddIcon />}
                onClick={handlePartDialogOpen}
                size="small"
              >
                Add Part
              </Button>
            </Box>
            
            {formik.values.parts.length > 0 ? (
              <List sx={{ bgcolor: theme.palette.background.default, borderRadius: 1, mb: 2 }}>
                {formik.values.parts.map((part, index) => (
                  <ListItem key={index} divider={index < formik.values.parts.length - 1}>
                    <ListItemText
                      primary={part.name}
                      secondary={`Quantity: ${part.quantity} • Cost: ${formatCurrency(part.cost)} each`}
                    />
                    <ListItemSecondaryAction>
                      <Typography variant="body2" sx={{ mr: 2 }}>
                        {formatCurrency(part.cost * part.quantity)}
                      </Typography>
                      <IconButton edge="end" onClick={() => handleRemovePart(index)}>
                        <DeleteIcon />
                      </IconButton>
                    </ListItemSecondaryAction>
                  </ListItem>
                ))}
                <ListItem>
                  <ListItemText
                    primary="Total Parts Cost"
                    primaryTypographyProps={{ fontWeight: 'bold' }}
                  />
                  <ListItemSecondaryAction>
                    <Typography variant="body1" fontWeight="bold">
                      {formatCurrency(calculatePartsCost())}
                    </Typography>
                  </ListItemSecondaryAction>
                </ListItem>
              </List>
            ) : (
              <Box sx={{ p: 2, bgcolor: theme.palette.background.default, borderRadius: 1, textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  No parts added yet
                </Typography>
              </Box>
            )}
          </Grid>
          
          {/* Total Cost */}
          <Grid item xs={12}>
            <Paper sx={{ p: 2, bgcolor: theme.palette.primary.light, color: theme.palette.primary.contrastText }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <AttachMoneyIcon sx={{ mr: 1 }} />
                  <Typography variant="h6">Total Maintenance Cost</Typography>
                </Box>
                <Typography variant="h6">
                  {formatCurrency(Number(formik.values.cost) + calculatePartsCost())}
                </Typography>
              </Box>
            </Paper>
          </Grid>
          
          {/* Images Section */}
          <Grid item xs={12} sx={{ mt: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Maintenance Images
            </Typography>
          </Grid>
          
          {/* Existing Images */}
          {formik.values.images && formik.values.images.length > 0 && (
            <Grid item xs={12}>
              <Typography variant="body2" gutterBottom>
                Existing Images
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                {formik.values.images.map((image, index) => (
                  <Box
                    key={`existing-${index}`}
                    sx={{
                      position: 'relative',
                      width: 120,
                      height: 120,
                      borderRadius: 1,
                      overflow: 'hidden',
                      border: `1px solid ${theme.palette.divider}`
                    }}
                  >
                    <img
                      src={image}
                      alt={`Maintenance ${index}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                    <IconButton
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 4,
                        right: 4,
                        bgcolor: 'rgba(0, 0, 0, 0.5)',
                        color: 'white',
                        '&:hover': {
                          bgcolor: 'rgba(0, 0, 0, 0.7)'
                        }
                      }}
                      onClick={() => handleRemoveExistingImage(index)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                ))}
              </Box>
            </Grid>
          )}
          
          {/* New Images */}
          <Grid item xs={12}>
            <Typography variant="body2" gutterBottom>
              {imageFiles.length > 0 ? 'New Images' : 'Upload Images'}
            </Typography>
            {imageFiles.length > 0 && (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2 }}>
                {imageFiles.map((image, index) => (
                  <Box
                    key={`new-${index}`}
                    sx={{
                      position: 'relative',
                      width: 120,
                      height: 120,
                      borderRadius: 1,
                      overflow: 'hidden',
                      border: `1px solid ${theme.palette.divider}`
                    }}
                  >
                    <img
                      src={image.preview}
                      alt={image.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                    <IconButton
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 4,
                        right: 4,
                        bgcolor: 'rgba(0, 0, 0, 0.5)',
                        color: 'white',
                        '&:hover': {
                          bgcolor: 'rgba(0, 0, 0, 0.7)'
                        }
                      }}
                      onClick={() => handleRemoveImage(index)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                ))}
              </Box>
            )}
            <Button
              component="label"
              variant="outlined"
              startIcon={<PhotoCameraIcon />}
            >
              Upload Images
              <input
                type="file"
                accept="image/*"
                multiple
                hidden
                onChange={handleImageUpload}
              />
            </Button>
          </Grid>
          
          {/* Notes */}
          <Grid item xs={12} sx={{ mt: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Additional Notes
            </Typography>
            <TextField
              fullWidth
              id="notes"
              name="notes"
              label="Notes"
              multiline
              rows={3}
              value={formik.values.notes}
              onChange={formik.handleChange}
              placeholder="Enter any additional notes or observations"
            />
          </Grid>
          
          {/* Form Actions */}
          <Grid item xs={12} sx={{ mt: 3 }}>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
              <Button
                variant="outlined"
                startIcon={<CancelIcon />}
                onClick={onCancel}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                startIcon={<SaveIcon />}
                disabled={formik.isSubmitting}
              >
                {isEditMode ? 'Update Maintenance Log' : 'Save Maintenance Log'}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
      
      {/* Add Part Dialog */}
      <Dialog open={partDialogOpen} onClose={handlePartDialogClose} maxWidth="sm" fullWidth>
        <DialogTitle>Add Part</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Part Name"
                value={newPart.name}
                onChange={(e) => setNewPart({ ...newPart, name: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Quantity"
                type="number"
                value={newPart.quantity}
                onChange={(e) => setNewPart({ ...newPart, quantity: parseInt(e.target.value) || 1 })}
                InputProps={{ inputProps: { min: 1 } }}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Cost per Unit"
                type="number"
                value={newPart.cost}
                onChange={(e) => setNewPart({ ...newPart, cost: parseFloat(e.target.value) || 0 })}
                InputProps={{
                  startAdornment: <InputAdornment position="start">$</InputAdornment>,
                  inputProps: { min: 0, step: 0.01 }
                }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handlePartDialogClose}>Cancel</Button>
          <Button 
            onClick={handleAddPart} 
            variant="contained"
            disabled={!newPart.name}
          >
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default MaintenanceLogForm;
