import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Grid,
  MenuItem,
  Button,
  Divider,
  FormHelperText,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  Chip,
  IconButton,
  Stack,
  Autocomplete,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  PhotoCamera as PhotoCameraIcon,
  Save as SaveIcon,
  Cancel as CancelIcon
} from '@mui/icons-material';
import { useFormik } from 'formik';
import * as Yup from 'yup';

// Equipment form validation schema
const validationSchema = Yup.object({
  name: Yup.string().required('Name is required'),
  category: Yup.string().required('Category is required'),
  status: Yup.string().required('Status is required'),
  purchaseDate: Yup.date().nullable(),
  purchasePrice: Yup.number().min(0, 'Price must be positive').nullable(),
  manufacturer: Yup.string(),
  model: Yup.string(),
  serialNumber: Yup.string(),
  location: Yup.string(),
  maintenanceFrequency: Yup.number().min(0, 'Frequency must be positive').nullable(),
  description: Yup.string()
});

const EquipmentForm = ({ 
  initialValues = {
    name: '',
    description: '',
    category: '',
    status: 'operational',
    purchaseDate: null,
    purchasePrice: '',
    manufacturer: '',
    model: '',
    serialNumber: '',
    location: '',
    assignedTo: null,
    maintenanceFrequency: '',
    notes: '',
    images: []
  }, 
  onSubmit,
  onCancel,
  categories = [],
  locations = [],
  teamMembers = [],
  isEditMode = false
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [imageFiles, setImageFiles] = useState([]);
  
  // Status options
  const statusOptions = [
    { value: 'operational', label: 'Operational' },
    { value: 'maintenance', label: 'In Maintenance' },
    { value: 'repair', label: 'Needs Repair' },
    { value: 'retired', label: 'Retired' }
  ];
  
  // Formik setup
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      // Combine form values with image files
      const equipmentData = {
        ...values,
        images: [...(values.images || []), ...imageFiles]
      };
      onSubmit(equipmentData);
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
  
  return (
    <Paper sx={{ p: { xs: 2, md: 3 } }}>
      <Typography variant="h5" gutterBottom>
        {isEditMode ? 'Edit Equipment' : 'Add New Equipment'}
      </Typography>
      <Typography variant="body2" color="text.secondary" paragraph>
        {isEditMode 
          ? 'Update the equipment information below.' 
          : 'Fill in the details below to add new equipment to your inventory.'}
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
          
          {/* Name */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              id="name"
              name="name"
              label="Equipment Name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
              required
            />
          </Grid>
          
          {/* Category */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={formik.touched.category && Boolean(formik.errors.category)}>
              <InputLabel id="category-label" required>Category</InputLabel>
              <Select
                labelId="category-label"
                id="category"
                name="category"
                value={formik.values.category}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                label="Category"
              >
                {categories.map((category) => (
                  <MenuItem key={category} value={category}>
                    {category}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.category && formik.errors.category && (
                <FormHelperText>{formik.errors.category}</FormHelperText>
              )}
            </FormControl>
          </Grid>
          
          {/* Status */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={formik.touched.status && Boolean(formik.errors.status)}>
              <InputLabel id="status-label" required>Status</InputLabel>
              <Select
                labelId="status-label"
                id="status"
                name="status"
                value={formik.values.status}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                label="Status"
              >
                {statusOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
              {formik.touched.status && formik.errors.status && (
                <FormHelperText>{formik.errors.status}</FormHelperText>
              )}
            </FormControl>
          </Grid>
          
          {/* Location */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel id="location-label">Location</InputLabel>
              <Select
                labelId="location-label"
                id="location"
                name="location"
                value={formik.values.location}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                label="Location"
              >
                {locations.map((location) => (
                  <MenuItem key={location} value={location}>
                    {location}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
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
            />
          </Grid>
          
          {/* Details Section */}
          <Grid item xs={12} sx={{ mt: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Equipment Details
            </Typography>
          </Grid>
          
          {/* Manufacturer */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              id="manufacturer"
              name="manufacturer"
              label="Manufacturer"
              value={formik.values.manufacturer}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </Grid>
          
          {/* Model */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              id="model"
              name="model"
              label="Model"
              value={formik.values.model}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </Grid>
          
          {/* Serial Number */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              id="serialNumber"
              name="serialNumber"
              label="Serial Number"
              value={formik.values.serialNumber}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </Grid>
          
          {/* Purchase Date */}
          <Grid item xs={12} sm={6}>
            <DatePicker
              label="Purchase Date"
              value={formik.values.purchaseDate}
              onChange={(value) => formik.setFieldValue('purchaseDate', value)}
              slotProps={{
                textField: {
                  fullWidth: true,
                  error: formik.touched.purchaseDate && Boolean(formik.errors.purchaseDate),
                  helperText: formik.touched.purchaseDate && formik.errors.purchaseDate
                }
              }}
            />
          </Grid>
          
          {/* Purchase Price */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              id="purchasePrice"
              name="purchasePrice"
              label="Purchase Price"
              type="number"
              InputProps={{
                startAdornment: <InputAdornment position="start">$</InputAdornment>,
              }}
              value={formik.values.purchasePrice}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.purchasePrice && Boolean(formik.errors.purchasePrice)}
              helperText={formik.touched.purchasePrice && formik.errors.purchasePrice}
            />
          </Grid>
          
          {/* Assigned To */}
          <Grid item xs={12} sm={6}>
            <Autocomplete
              id="assignedTo"
              options={teamMembers}
              getOptionLabel={(option) => option.name}
              value={formik.values.assignedTo}
              onChange={(event, newValue) => {
                formik.setFieldValue('assignedTo', newValue);
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Assigned To"
                  fullWidth
                />
              )}
            />
          </Grid>
          
          {/* Maintenance Section */}
          <Grid item xs={12} sx={{ mt: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Maintenance Information
            </Typography>
          </Grid>
          
          {/* Maintenance Frequency */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              id="maintenanceFrequency"
              name="maintenanceFrequency"
              label="Maintenance Frequency (days)"
              type="number"
              value={formik.values.maintenanceFrequency}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.maintenanceFrequency && Boolean(formik.errors.maintenanceFrequency)}
              helperText={formik.touched.maintenanceFrequency && formik.errors.maintenanceFrequency}
            />
          </Grid>
          
          {/* Notes */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              id="notes"
              name="notes"
              label="Maintenance Notes"
              multiline
              rows={2}
              value={formik.values.notes}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </Grid>
          
          {/* Images Section */}
          <Grid item xs={12} sx={{ mt: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Equipment Images
            </Typography>
          </Grid>
          
          {/* Existing Images */}
          {formik.values.images && formik.values.images.length > 0 && (
            <Grid item xs={12}>
              <Typography variant="body2" gutterBottom>
                Existing Images
              </Typography>
              <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap', gap: 2 }}>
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
                      alt={`Equipment ${index}`}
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
              </Stack>
            </Grid>
          )}
          
          {/* New Images */}
          <Grid item xs={12}>
            <Typography variant="body2" gutterBottom>
              {imageFiles.length > 0 ? 'New Images' : 'Upload Images'}
            </Typography>
            {imageFiles.length > 0 && (
              <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap', gap: 2, mb: 2 }}>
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
              </Stack>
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
                {isEditMode ? 'Update Equipment' : 'Add Equipment'}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
};

export default EquipmentForm;
