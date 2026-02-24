import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  FormHelperText,
  Divider,
  Stepper,
  Step,
  StepLabel,
  Card,
  CardMedia,
  IconButton,
} from "@mui/material";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { useThemeContext } from "../../contexts/ThemeContext";
import {
  Save as SaveIcon,
  Cancel as CancelIcon,
  AddPhotoAlternate as AddPhotoIcon,
  Delete as DeleteIcon,
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon,
} from "@mui/icons-material";

const steps = [
  "Basic Information",
  "Specifications",
  "Location & Assignment",
  "Images & Documents",
];

const AddEquipmentPage = () => {
  const navigate = useNavigate();
  const { theme } = useThemeContext();
  const [activeStep, setActiveStep] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    type: "",
    model: "",
    serialNumber: "",
    manufacturer: "",
    purchaseDate: "",
    purchasePrice: "",
    warrantyExpiration: "",
    location: "",
    department: "",
    assignedTo: "",
    status: "operational",
    description: "",
    specifications: [{ name: "", value: "" }],
    images: [],
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear field-specific error when user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSpecChange = (index, field, value) => {
    const newSpecs = [...formData.specifications];
    newSpecs[index][field] = value;

    setFormData((prev) => ({
      ...prev,
      specifications: newSpecs,
    }));
  };

  const addSpecification = () => {
    setFormData((prev) => ({
      ...prev,
      specifications: [...prev.specifications, { name: "", value: "" }],
    }));
  };

  const removeSpecification = (index) => {
    const newSpecs = [...formData.specifications];
    newSpecs.splice(index, 1);

    setFormData((prev) => ({
      ...prev,
      specifications: newSpecs,
    }));
  };

  const handleImageUpload = (e) => {
    // In a real app, this would handle file uploads
    // For demo purposes, we'll just use placeholder images
    if (e.target.files) {
      const newImages = [...formData.images];
      for (let i = 0; i < e.target.files.length; i++) {
        newImages.push({
          id: Date.now() + i,
          name: e.target.files[i].name,
          url: URL.createObjectURL(e.target.files[i]),
        });
      }

      setFormData((prev) => ({
        ...prev,
        images: newImages,
      }));
    }
  };

  const removeImage = (id) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((img) => img.id !== id),
    }));
  };

  const validateStep = () => {
    const newErrors = {};

    if (activeStep === 0) {
      // Validate basic information
      if (!formData.name.trim()) {
        newErrors.name = "Equipment name is required";
      }

      if (!formData.type.trim()) {
        newErrors.type = "Equipment type is required";
      }

      if (!formData.serialNumber.trim()) {
        newErrors.serialNumber = "Serial number is required";
      }

      if (!formData.manufacturer.trim()) {
        newErrors.manufacturer = "Manufacturer is required";
      }
    } else if (activeStep === 1) {
      // Validate specifications
      const emptySpecs = formData.specifications.filter(
        (spec) => !spec.name.trim() || !spec.value.trim()
      );
      if (emptySpecs.length > 0) {
        newErrors.specifications = "All specification fields must be filled";
      }
    } else if (activeStep === 2) {
      // Validate location & assignment
      if (!formData.location.trim()) {
        newErrors.location = "Location is required";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setActiveStep((prevStep) => prevStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateStep()) {
      // In a real app, this would submit the data to an API
      console.log("Form submitted:", formData);

      // Navigate back to equipment list
      navigate("/equipment");
    }
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Equipment Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={!!errors.name}
                helperText={errors.name}
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Equipment Type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                error={!!errors.type}
                helperText={errors.type}
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Model"
                name="model"
                value={formData.model}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Serial Number"
                name="serialNumber"
                value={formData.serialNumber}
                onChange={handleChange}
                error={!!errors.serialNumber}
                helperText={errors.serialNumber}
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Manufacturer"
                name="manufacturer"
                value={formData.manufacturer}
                onChange={handleChange}
                error={!!errors.manufacturer}
                helperText={errors.manufacturer}
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Purchase Date"
                name="purchaseDate"
                type="date"
                value={formData.purchaseDate}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Purchase Price"
                name="purchasePrice"
                value={formData.purchasePrice}
                onChange={handleChange}
                placeholder="e.g. $1,200.00"
              />
            </Grid>

            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  label="Status"
                >
                  <MenuItem value="operational">Operational</MenuItem>
                  <MenuItem value="maintenance">Under Maintenance</MenuItem>
                  <MenuItem value="repair">Needs Repair</MenuItem>
                  <MenuItem value="outOfService">Out of Service</MenuItem>
                  <MenuItem value="retired">Retired</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                multiline
                rows={4}
              />
            </Grid>
          </Grid>
        );

      case 1:
        return (
          <>
            <Typography variant="subtitle1" gutterBottom>
              Add specifications for this equipment
            </Typography>

            {errors.specifications && (
              <FormHelperText error sx={{ mb: 2 }}>
                {errors.specifications}
              </FormHelperText>
            )}

            {formData.specifications.map((spec, index) => (
              <Grid container spacing={2} key={index} sx={{ mb: 2 }}>
                <Grid item xs={5}>
                  <TextField
                    fullWidth
                    label="Specification Name"
                    value={spec.name}
                    onChange={(e) =>
                      handleSpecChange(index, "name", e.target.value)
                    }
                    placeholder="e.g. Weight"
                  />
                </Grid>

                <Grid item xs={5}>
                  <TextField
                    fullWidth
                    label="Value"
                    value={spec.value}
                    onChange={(e) =>
                      handleSpecChange(index, "value", e.target.value)
                    }
                    placeholder="e.g. 450 kg"
                  />
                </Grid>

                <Grid
                  item
                  xs={2}
                  sx={{ display: "flex", alignItems: "center" }}
                >
                  <IconButton
                    color="error"
                    onClick={() => removeSpecification(index)}
                    disabled={formData.specifications.length === 1}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Grid>
              </Grid>
            ))}

            <Button
              variant="outlined"
              onClick={addSpecification}
              sx={{ mt: 2 }}
            >
              Add Specification
            </Button>
          </>
        );

      case 2:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                error={!!errors.location}
                helperText={errors.location}
                placeholder="e.g. Warehouse B, Section 3"
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="e.g. Manufacturing"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Assigned To"
                name="assignedTo"
                value={formData.assignedTo}
                onChange={handleChange}
                placeholder="e.g. John Smith"
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Warranty Expiration"
                name="warrantyExpiration"
                type="date"
                value={formData.warrantyExpiration}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
        );

      case 3:
        return (
          <>
            <Typography variant="subtitle1" gutterBottom>
              Upload images of the equipment
            </Typography>

            <Box sx={{ mb: 3 }}>
              <input
                accept="image/*"
                style={{ display: "none" }}
                id="image-upload"
                type="file"
                multiple
                onChange={handleImageUpload}
              />
              <label htmlFor="image-upload">
                <Button
                  variant="outlined"
                  component="span"
                  startIcon={<AddPhotoIcon />}
                >
                  Add Images
                </Button>
              </label>
            </Box>

            {formData.images.length > 0 ? (
              <Grid container spacing={2}>
                {formData.images.map((image) => (
                  <Grid item xs={6} sm={4} md={3} key={image.id}>
                    <Card sx={{ position: "relative" }}>
                      <CardMedia
                        component="img"
                        height="140"
                        image={image.url}
                        alt={image.name}
                      />
                      <IconButton
                        sx={{
                          position: "absolute",
                          top: 5,
                          right: 5,
                          bgcolor: "rgba(0, 0, 0, 0.5)",
                          color: "white",
                          "&:hover": {
                            bgcolor: "rgba(0, 0, 0, 0.7)",
                          },
                        }}
                        size="small"
                        onClick={() => removeImage(image.id)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                No images uploaded yet.
              </Typography>
            )}

            <Divider sx={{ my: 3 }} />

            <Typography variant="subtitle1" gutterBottom>
              Additional Information
            </Typography>

            <Typography variant="body2" color="text.secondary" paragraph>
              You can add documents and additional information after creating
              the equipment record.
            </Typography>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 4 }}>
        <Button
          component={RouterLink}
          to="/equipment"
          startIcon={<ArrowBackIcon />}
          sx={{ mr: 2 }}
        >
          Back to Equipment
        </Button>

        <Typography variant="h4" component="h1">
          Add New Equipment
        </Typography>
      </Box>

      <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <form
          onSubmit={activeStep === steps.length - 1 ? handleSubmit : undefined}
        >
          <Box sx={{ mb: 4 }}>{renderStepContent()}</Box>

          <Divider sx={{ mb: 3 }} />

          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Button
              variant="outlined"
              onClick={
                activeStep === 0 ? () => navigate("/equipment") : handleBack
              }
              startIcon={activeStep === 0 ? <CancelIcon /> : <ArrowBackIcon />}
            >
              {activeStep === 0 ? "Cancel" : "Back"}
            </Button>

            <Button
              variant="contained"
              onClick={
                activeStep === steps.length - 1 ? handleSubmit : handleNext
              }
              endIcon={
                activeStep === steps.length - 1 ? (
                  <SaveIcon />
                ) : (
                  <ArrowForwardIcon />
                )
              }
              type={activeStep === steps.length - 1 ? "submit" : "button"}
            >
              {activeStep === steps.length - 1 ? "Save Equipment" : "Next"}
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default AddEquipmentPage;
