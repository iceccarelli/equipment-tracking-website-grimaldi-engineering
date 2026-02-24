import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  TextField,
  InputAdornment,
  MenuItem,
  Divider,
  FormControl,
  InputLabel,
  Select,
  Autocomplete,
  Chip,
  FormControlLabel,
  Checkbox,
  IconButton,
} from "@mui/material";
import { useParams, useNavigate, Link as RouterLink } from "react-router-dom";
import { useThemeContext } from "../../contexts/ThemeContext";
import {
  Save as SaveIcon,
  Cancel as CancelIcon,
  ArrowBack as ArrowBackIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
  AttachFile as AttachFileIcon,
  PhotoCamera as CameraIcon,
} from "@mui/icons-material";

const MaintenanceLogPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { theme } = useThemeContext();
  const isNewLog = id === "new";
  const isViewMode = id && id.includes("view");

  // Mock data for equipment list
  const equipmentList = [
    { id: 101, name: "Forklift #F-2023-01" },
    { id: 102, name: "Generator #G-2022-05" },
    { id: 103, name: "HVAC System #HVAC-2020-03" },
    { id: 104, name: "Drill Press #DP-2021-12" },
    { id: 105, name: "Conveyor Belt #CB-2019-08" },
    { id: 106, name: "CNC Machine #CNC-2022-02" },
    { id: 107, name: "Forklift #F-2023-02" },
    { id: 108, name: "Packaging Machine #PM-2021-05" },
  ];

  // Mock data for maintenance types
  const maintenanceTypes = [
    "Routine Inspection",
    "Oil Change",
    "Filter Replacement",
    "Calibration",
    "Belt Replacement",
    "Software Update",
    "Battery Replacement",
    "Lubrication",
    "Tire Replacement",
    "Repair",
    "Preventive Maintenance",
    "Other",
  ];

  // Mock data for technicians
  const technicians = [
    "John Smith",
    "Sarah Johnson",
    "Mike Williams",
    "Emily Davis",
    "Robert Brown",
  ];

  // Mock data for existing maintenance log
  const existingLog = isViewMode
    ? {
        id: parseInt(id),
        equipmentId: 102,
        equipment: "Generator #G-2022-05",
        type: "Repair",
        completedDate: "2023-03-10",
        technician: "Mike Williams",
        duration: 4,
        cost: 750,
        parts: [
          { name: "Voltage regulator", cost: 320, quantity: 1 },
          { name: "Wiring harness", cost: 180, quantity: 1 },
        ],
        notes:
          "Replaced faulty voltage regulator and damaged wiring harness. Tested under load for 30 minutes.",
        images: [
          "https://via.placeholder.com/300?text=Generator+Repair+1",
          "https://via.placeholder.com/300?text=Generator+Repair+2",
        ],
        documents: [
          { name: "Repair_Report.pdf", size: "1.2 MB" },
          { name: "Parts_Invoice.pdf", size: "0.8 MB" },
        ],
        followUpNeeded: true,
        followUpDate: "2023-04-10",
        followUpNotes: "Schedule inspection to verify repair effectiveness",
      }
    : null;

  const [formData, setFormData] = useState(
    existingLog || {
      equipmentId: "",
      type: "",
      completedDate: new Date().toISOString().split("T")[0],
      technician: "",
      duration: "",
      cost: "",
      parts: [],
      notes: "",
      images: [],
      documents: [],
      followUpNeeded: false,
      followUpDate: "",
      followUpNotes: "",
    }
  );

  const [newPart, setNewPart] = useState({
    name: "",
    cost: "",
    quantity: 1,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear field-specific error when user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleEquipmentChange = (event, newValue) => {
    if (newValue) {
      setFormData((prev) => ({
        ...prev,
        equipmentId: newValue.id,
        equipment: newValue.name,
      }));

      if (errors.equipmentId) {
        setErrors((prev) => ({
          ...prev,
          equipmentId: "",
        }));
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        equipmentId: "",
        equipment: "",
      }));
    }
  };

  const handlePartChange = (e) => {
    const { name, value } = e.target;
    setNewPart((prev) => ({
      ...prev,
      [name]:
        name === "cost" || name === "quantity"
          ? value === ""
            ? ""
            : Number(value)
          : value,
    }));
  };

  const handleAddPart = () => {
    if (newPart.name && newPart.cost !== "" && newPart.quantity > 0) {
      setFormData((prev) => ({
        ...prev,
        parts: [...prev.parts, { ...newPart }],
        cost: prev.cost
          ? prev.cost + newPart.cost * newPart.quantity
          : newPart.cost * newPart.quantity,
      }));

      setNewPart({
        name: "",
        cost: "",
        quantity: 1,
      });
    }
  };

  const handleRemovePart = (index) => {
    setFormData((prev) => {
      const newParts = [...prev.parts];
      const removedPart = newParts[index];
      newParts.splice(index, 1);

      return {
        ...prev,
        parts: newParts,
        cost: prev.cost - removedPart.cost * removedPart.quantity,
      };
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.equipmentId) {
      newErrors.equipmentId = "Equipment is required";
    }

    if (!formData.type) {
      newErrors.type = "Maintenance type is required";
    }

    if (!formData.completedDate) {
      newErrors.completedDate = "Completion date is required";
    }

    if (!formData.technician) {
      newErrors.technician = "Technician is required";
    }

    if (formData.duration === "") {
      newErrors.duration = "Duration is required";
    } else if (isNaN(formData.duration) || formData.duration <= 0) {
      newErrors.duration = "Duration must be a positive number";
    }

    if (formData.followUpNeeded && !formData.followUpDate) {
      newErrors.followUpDate = "Follow-up date is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      // In a real app, this would submit the data to an API
      console.log("Form submitted:", formData);

      // Navigate back to maintenance history
      navigate("/maintenance/history");
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 4 }}>
        <Button
          component={RouterLink}
          to={isNewLog ? "/maintenance" : "/maintenance/history"}
          startIcon={<ArrowBackIcon />}
          sx={{ mr: 2 }}
        >
          {isNewLog ? "Back to Schedule" : "Back to History"}
        </Button>

        <Typography variant="h4" component="h1">
          {isNewLog
            ? "Log Maintenance Activity"
            : isViewMode
            ? "Maintenance Details"
            : "Edit Maintenance Log"}
        </Typography>
      </Box>

      <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            {/* Basic Information */}
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>
                Basic Information
              </Typography>
              <Divider sx={{ mb: 2 }} />
            </Grid>

            <Grid item xs={12} md={6}>
              <Autocomplete
                options={equipmentList}
                getOptionLabel={(option) => option.name}
                value={
                  formData.equipmentId
                    ? equipmentList.find((eq) => eq.id === formData.equipmentId)
                    : null
                }
                onChange={handleEquipmentChange}
                disabled={isViewMode}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Equipment"
                    error={!!errors.equipmentId}
                    helperText={errors.equipmentId}
                    required
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <FormControl fullWidth error={!!errors.type}>
                <InputLabel required>Maintenance Type</InputLabel>
                <Select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  label="Maintenance Type"
                  disabled={isViewMode}
                >
                  {maintenanceTypes.map((type) => (
                    <MenuItem key={type} value={type}>
                      {type}
                    </MenuItem>
                  ))}
                </Select>
                {errors.type && (
                  <Typography variant="caption" color="error">
                    {errors.type}
                  </Typography>
                )}
              </FormControl>
            </Grid>

            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Completion Date"
                name="completedDate"
                type="date"
                value={formData.completedDate}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
                error={!!errors.completedDate}
                helperText={errors.completedDate}
                required
                disabled={isViewMode}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <FormControl fullWidth error={!!errors.technician}>
                <InputLabel required>Technician</InputLabel>
                <Select
                  name="technician"
                  value={formData.technician}
                  onChange={handleChange}
                  label="Technician"
                  disabled={isViewMode}
                >
                  {technicians.map((tech) => (
                    <MenuItem key={tech} value={tech}>
                      {tech}
                    </MenuItem>
                  ))}
                </Select>
                {errors.technician && (
                  <Typography variant="caption" color="error">
                    {errors.technician}
                  </Typography>
                )}
              </FormControl>
            </Grid>

            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Duration (hours)"
                name="duration"
                type="number"
                value={formData.duration}
                onChange={handleChange}
                inputProps={{ min: 0, step: 0.5 }}
                error={!!errors.duration}
                helperText={errors.duration}
                required
                disabled={isViewMode}
              />
            </Grid>

            {/* Parts and Costs */}
            <Grid item xs={12} sx={{ mt: 2 }}>
              <Typography variant="h6" gutterBottom>
                Parts and Costs
              </Typography>
              <Divider sx={{ mb: 2 }} />
            </Grid>

            {!isViewMode && (
              <Grid item xs={12}>
                <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
                  <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        label="Part Name"
                        name="name"
                        value={newPart.name}
                        onChange={handlePartChange}
                        placeholder="e.g., Air Filter"
                      />
                    </Grid>
                    <Grid item xs={12} sm={3}>
                      <TextField
                        fullWidth
                        label="Cost ($)"
                        name="cost"
                        type="number"
                        value={newPart.cost}
                        onChange={handlePartChange}
                        inputProps={{ min: 0, step: 0.01 }}
                        placeholder="0.00"
                      />
                    </Grid>
                    <Grid item xs={12} sm={3}>
                      <TextField
                        fullWidth
                        label="Quantity"
                        name="quantity"
                        type="number"
                        value={newPart.quantity}
                        onChange={handlePartChange}
                        inputProps={{ min: 1, step: 1 }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={2}>
                      <Button
                        fullWidth
                        variant="contained"
                        onClick={handleAddPart}
                        startIcon={<AddIcon />}
                        disabled={
                          !newPart.name ||
                          newPart.cost === "" ||
                          newPart.quantity < 1
                        }
                      >
                        Add
                      </Button>
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>
            )}

            <Grid item xs={12}>
              {formData.parts && formData.parts.length > 0 ? (
                <Box>
                  <Typography variant="subtitle1" gutterBottom>
                    Parts Used
                  </Typography>
                  <Paper variant="outlined" sx={{ p: 0 }}>
                    <Box
                      sx={{
                        p: 2,
                        borderBottom: "1px solid",
                        borderColor: "divider",
                      }}
                    >
                      <Grid container>
                        <Grid item xs={5}>
                          <Typography variant="subtitle2">Part Name</Typography>
                        </Grid>
                        <Grid item xs={2}>
                          <Typography variant="subtitle2">Cost</Typography>
                        </Grid>
                        <Grid item xs={2}>
                          <Typography variant="subtitle2">Quantity</Typography>
                        </Grid>
                        <Grid item xs={2}>
                          <Typography variant="subtitle2">Subtotal</Typography>
                        </Grid>
                        {!isViewMode && (
                          <Grid item xs={1}>
                            <Typography variant="subtitle2">Action</Typography>
                          </Grid>
                        )}
                      </Grid>
                    </Box>

                    {formData.parts.map((part, index) => (
                      <Box
                        key={index}
                        sx={{
                          p: 2,
                          borderBottom:
                            index < formData.parts.length - 1
                              ? "1px solid"
                              : "none",
                          borderColor: "divider",
                        }}
                      >
                        <Grid container alignItems="center">
                          <Grid item xs={5}>
                            <Typography variant="body2">{part.name}</Typography>
                          </Grid>
                          <Grid item xs={2}>
                            <Typography variant="body2">
                              ${part.cost.toFixed(2)}
                            </Typography>
                          </Grid>
                          <Grid item xs={2}>
                            <Typography variant="body2">
                              {part.quantity}
                            </Typography>
                          </Grid>
                          <Grid item xs={2}>
                            <Typography variant="body2" fontWeight="medium">
                              ${(part.cost * part.quantity).toFixed(2)}
                            </Typography>
                          </Grid>
                          {!isViewMode && (
                            <Grid item xs={1}>
                              <IconButton
                                size="small"
                                color="error"
                                onClick={() => handleRemovePart(index)}
                              >
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Grid>
                          )}
                        </Grid>
                      </Box>
                    ))}

                    <Box
                      sx={{
                        p: 2,
                        bgcolor:
                          theme.palette.mode === "dark"
                            ? "rgba(255,255,255,0.05)"
                            : "rgba(0,0,0,0.03)",
                      }}
                    >
                      <Grid container alignItems="center">
                        <Grid item xs={9}>
                          <Typography variant="subtitle1" fontWeight="bold">
                            Total Cost
                          </Typography>
                        </Grid>
                        <Grid item xs={2}>
                          <Typography variant="subtitle1" fontWeight="bold">
                            $
                            {formData.cost
                              ? Number(formData.cost).toFixed(2)
                              : "0.00"}
                          </Typography>
                        </Grid>
                        <Grid item xs={1}></Grid>
                      </Grid>
                    </Box>
                  </Paper>
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No parts added yet.
                </Typography>
              )}
            </Grid>

            {/* Notes and Attachments */}
            <Grid item xs={12} sx={{ mt: 2 }}>
              <Typography variant="h6" gutterBottom>
                Notes and Attachments
              </Typography>
              <Divider sx={{ mb: 2 }} />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Maintenance Notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                multiline
                rows={4}
                placeholder="Describe the maintenance performed, issues found, and any recommendations"
                disabled={isViewMode}
              />
            </Grid>

            {!isViewMode && (
              <Grid item xs={12}>
                <Box sx={{ display: "flex", gap: 2 }}>
                  <Button
                    variant="outlined"
                    component="label"
                    startIcon={<AttachFileIcon />}
                  >
                    Attach Document
                    <input type="file" hidden />
                  </Button>

                  <Button
                    variant="outlined"
                    component="label"
                    startIcon={<CameraIcon />}
                  >
                    Add Image
                    <input type="file" accept="image/*" hidden />
                  </Button>
                </Box>
              </Grid>
            )}

            {isViewMode && formData.images && formData.images.length > 0 && (
              <Grid item xs={12}>
                <Typography variant="subtitle1" gutterBottom>
                  Images
                </Typography>
                <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                  {formData.images.map((image, index) => (
                    <Box
                      key={index}
                      component="img"
                      src={image}
                      alt={`Maintenance image ${index + 1}`}
                      sx={{
                        width: 150,
                        height: 150,
                        objectFit: "cover",
                        borderRadius: 1,
                        border: "1px solid",
                        borderColor: "divider",
                      }}
                    />
                  ))}
                </Box>
              </Grid>
            )}

            {isViewMode &&
              formData.documents &&
              formData.documents.length > 0 && (
                <Grid item xs={12}>
                  <Typography variant="subtitle1" gutterBottom>
                    Documents
                  </Typography>
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 1 }}
                  >
                    {formData.documents.map((doc, index) => (
                      <Paper
                        key={index}
                        variant="outlined"
                        sx={{
                          p: 2,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <Box sx={{ display: "flex", alignItems: "center" }}>
                          <AttachFileIcon sx={{ mr: 1 }} />
                          <Box>
                            <Typography variant="body2">{doc.name}</Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              {doc.size}
                            </Typography>
                          </Box>
                        </Box>

                        <Button size="small">Download</Button>
                      </Paper>
                    ))}
                  </Box>
                </Grid>
              )}

            {/* Follow-up */}
            <Grid item xs={12} sx={{ mt: 2 }}>
              <Typography variant="h6" gutterBottom>
                Follow-up
              </Typography>
              <Divider sx={{ mb: 2 }} />
            </Grid>

            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Checkbox
                    name="followUpNeeded"
                    checked={formData.followUpNeeded}
                    onChange={handleChange}
                    disabled={isViewMode}
                  />
                }
                label="Follow-up maintenance required"
              />
            </Grid>

            {formData.followUpNeeded && (
              <>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Follow-up Date"
                    name="followUpDate"
                    type="date"
                    value={formData.followUpDate}
                    onChange={handleChange}
                    InputLabelProps={{ shrink: true }}
                    error={!!errors.followUpDate}
                    helperText={errors.followUpDate}
                    required
                    disabled={isViewMode}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Follow-up Notes"
                    name="followUpNotes"
                    value={formData.followUpNotes}
                    onChange={handleChange}
                    multiline
                    rows={2}
                    placeholder="Describe what needs to be done in the follow-up"
                    disabled={isViewMode}
                  />
                </Grid>
              </>
            )}

            {/* Form Actions */}
            {!isViewMode && (
              <Grid item xs={12} sx={{ mt: 2 }}>
                <Divider sx={{ mb: 2 }} />
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Button
                    variant="outlined"
                    onClick={() =>
                      navigate(
                        isNewLog ? "/maintenance" : "/maintenance/history"
                      )
                    }
                    startIcon={<CancelIcon />}
                  >
                    Cancel
                  </Button>

                  <Button
                    variant="contained"
                    type="submit"
                    startIcon={<SaveIcon />}
                  >
                    {isNewLog ? "Log Maintenance" : "Update Log"}
                  </Button>
                </Box>
              </Grid>
            )}
          </Grid>
        </form>
      </Paper>
    </Box>
  );
};

export default MaintenanceLogPage;
