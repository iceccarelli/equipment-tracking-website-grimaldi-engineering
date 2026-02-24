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
  Divider,
  Stepper,
  Step,
  StepLabel,
  IconButton,
} from "@mui/material";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { useThemeContext } from "../../contexts/ThemeContext";
import {
  Save as SaveIcon,
  Cancel as CancelIcon,
  ArrowBack as ArrowBackIcon,
  ArrowForward as ArrowForwardIcon,
  NoteAdd as NoteIcon,
  CheckBox as ChecklistIcon,
  AttachFile as FileIcon,
  Link as LinkIcon,
  Image as ImageIcon,
} from "@mui/icons-material";

const steps = ["Basic Information", "Board Type", "Collaborators"];

const AddBoardPage = () => {
  const navigate = useNavigate();
  const { theme } = useThemeContext();
  const [activeStep, setActiveStep] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    type: "",
    color: "#4caf50",
    collaborators: [],
    templateId: "",
  });

  const [errors, setErrors] = useState({});

  // Mock data for templates
  const templates = [
    {
      id: "blank",
      name: "Blank Board",
      description: "Start with a blank board",
    },
    {
      id: "maintenance",
      name: "Maintenance Schedule",
      description: "Track equipment maintenance schedules",
    },
    {
      id: "inventory",
      name: "Inventory Tracker",
      description: "Track inventory levels and orders",
    },
    {
      id: "project",
      name: "Project Board",
      description: "Manage project tasks and timelines",
    },
  ];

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

  const validateStep = () => {
    const newErrors = {};

    if (activeStep === 0) {
      // Validate basic information
      if (!formData.name.trim()) {
        newErrors.name = "Board name is required";
      }
    } else if (activeStep === 1) {
      // Validate board type
      if (!formData.type) {
        newErrors.type = "Please select a board type";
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

      // Navigate back to boards list
      navigate("/boards");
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
                label="Board Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={!!errors.name}
                helperText={errors.name}
                required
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
                rows={4}
                placeholder="What is this board for?"
              />
            </Grid>

            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Template</InputLabel>
                <Select
                  name="templateId"
                  value={formData.templateId}
                  onChange={handleChange}
                  label="Template"
                >
                  {templates.map((template) => (
                    <MenuItem key={template.id} value={template.id}>
                      {template.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              {formData.templateId && (
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1 }}
                >
                  {
                    templates.find((t) => t.id === formData.templateId)
                      ?.description
                  }
                </Typography>
              )}
            </Grid>
          </Grid>
        );

      case 1:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="subtitle1" gutterBottom>
                Select Board Type
              </Typography>

              <FormControl fullWidth error={!!errors.type}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6} md={4}>
                    <Paper
                      elevation={formData.type === "schedule" ? 3 : 1}
                      sx={{
                        p: 2,
                        textAlign: "center",
                        cursor: "pointer",
                        borderColor:
                          formData.type === "schedule"
                            ? "primary.main"
                            : "divider",
                        borderWidth: 2,
                        borderStyle: "solid",
                        bgcolor:
                          formData.type === "schedule"
                            ? "action.selected"
                            : "background.paper",
                      }}
                      onClick={() =>
                        handleChange({
                          target: { name: "type", value: "schedule" },
                        })
                      }
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          height: 60,
                          mb: 2,
                        }}
                      >
                        <NoteIcon sx={{ fontSize: 40 }} />
                      </Box>
                      <Typography variant="subtitle1" fontWeight="medium">
                        Schedule
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Track dates and timelines
                      </Typography>
                    </Paper>
                  </Grid>

                  <Grid item xs={12} sm={6} md={4}>
                    <Paper
                      elevation={formData.type === "checklist" ? 3 : 1}
                      sx={{
                        p: 2,
                        textAlign: "center",
                        cursor: "pointer",
                        borderColor:
                          formData.type === "checklist"
                            ? "primary.main"
                            : "divider",
                        borderWidth: 2,
                        borderStyle: "solid",
                        bgcolor:
                          formData.type === "checklist"
                            ? "action.selected"
                            : "background.paper",
                      }}
                      onClick={() =>
                        handleChange({
                          target: { name: "type", value: "checklist" },
                        })
                      }
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          height: 60,
                          mb: 2,
                        }}
                      >
                        <ChecklistIcon sx={{ fontSize: 40 }} />
                      </Box>
                      <Typography variant="subtitle1" fontWeight="medium">
                        Checklist
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Track tasks and to-dos
                      </Typography>
                    </Paper>
                  </Grid>

                  <Grid item xs={12} sm={6} md={4}>
                    <Paper
                      elevation={formData.type === "document" ? 3 : 1}
                      sx={{
                        p: 2,
                        textAlign: "center",
                        cursor: "pointer",
                        borderColor:
                          formData.type === "document"
                            ? "primary.main"
                            : "divider",
                        borderWidth: 2,
                        borderStyle: "solid",
                        bgcolor:
                          formData.type === "document"
                            ? "action.selected"
                            : "background.paper",
                      }}
                      onClick={() =>
                        handleChange({
                          target: { name: "type", value: "document" },
                        })
                      }
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          height: 60,
                          mb: 2,
                        }}
                      >
                        <FileIcon sx={{ fontSize: 40 }} />
                      </Box>
                      <Typography variant="subtitle1" fontWeight="medium">
                        Document
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Organize files and notes
                      </Typography>
                    </Paper>
                  </Grid>

                  <Grid item xs={12} sm={6} md={4}>
                    <Paper
                      elevation={formData.type === "diagram" ? 3 : 1}
                      sx={{
                        p: 2,
                        textAlign: "center",
                        cursor: "pointer",
                        borderColor:
                          formData.type === "diagram"
                            ? "primary.main"
                            : "divider",
                        borderWidth: 2,
                        borderStyle: "solid",
                        bgcolor:
                          formData.type === "diagram"
                            ? "action.selected"
                            : "background.paper",
                      }}
                      onClick={() =>
                        handleChange({
                          target: { name: "type", value: "diagram" },
                        })
                      }
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          height: 60,
                          mb: 2,
                        }}
                      >
                        <ImageIcon sx={{ fontSize: 40 }} />
                      </Box>
                      <Typography variant="subtitle1" fontWeight="medium">
                        Diagram
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Create visual layouts
                      </Typography>
                    </Paper>
                  </Grid>

                  <Grid item xs={12} sm={6} md={4}>
                    <Paper
                      elevation={formData.type === "links" ? 3 : 1}
                      sx={{
                        p: 2,
                        textAlign: "center",
                        cursor: "pointer",
                        borderColor:
                          formData.type === "links"
                            ? "primary.main"
                            : "divider",
                        borderWidth: 2,
                        borderStyle: "solid",
                        bgcolor:
                          formData.type === "links"
                            ? "action.selected"
                            : "background.paper",
                      }}
                      onClick={() =>
                        handleChange({
                          target: { name: "type", value: "links" },
                        })
                      }
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          height: 60,
                          mb: 2,
                        }}
                      >
                        <LinkIcon sx={{ fontSize: 40 }} />
                      </Box>
                      <Typography variant="subtitle1" fontWeight="medium">
                        Links
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Collect web resources
                      </Typography>
                    </Paper>
                  </Grid>
                </Grid>

                {errors.type && (
                  <Typography variant="caption" color="error" sx={{ mt: 1 }}>
                    {errors.type}
                  </Typography>
                )}
              </FormControl>
            </Grid>

            <Grid item xs={12} sx={{ mt: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                Board Color
              </Typography>

              <Box sx={{ display: "flex", gap: 2 }}>
                {[
                  "#4caf50",
                  "#2196f3",
                  "#ff9800",
                  "#f44336",
                  "#9c27b0",
                  "#00bcd4",
                ].map((color) => (
                  <Box
                    key={color}
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      bgcolor: color,
                      cursor: "pointer",
                      border: formData.color === color ? "2px solid" : "none",
                      borderColor: "divider",
                    }}
                    onClick={() =>
                      handleChange({ target: { name: "color", value: color } })
                    }
                  />
                ))}
              </Box>
            </Grid>
          </Grid>
        );

      case 2:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="subtitle1" gutterBottom>
                Add Collaborators (Optional)
              </Typography>

              <TextField
                fullWidth
                label="Email Addresses"
                placeholder="Enter email addresses separated by commas"
                helperText="You can add collaborators later from the board settings"
                sx={{ mb: 3 }}
              />

              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel>Permission Level</InputLabel>
                <Select defaultValue="view" label="Permission Level">
                  <MenuItem value="view">Can view</MenuItem>
                  <MenuItem value="comment">Can comment</MenuItem>
                  <MenuItem value="edit">Can edit</MenuItem>
                </Select>
              </FormControl>

              <Typography variant="body2" color="text.secondary" paragraph>
                Collaborators will receive an email invitation to join this
                board.
              </Typography>
            </Grid>
          </Grid>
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
          to="/boards"
          startIcon={<ArrowBackIcon />}
          sx={{ mr: 2 }}
        >
          Back to Boards
        </Button>

        <Typography variant="h4" component="h1">
          Create New Board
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
                activeStep === 0 ? () => navigate("/boards") : handleBack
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
              {activeStep === steps.length - 1 ? "Create Board" : "Next"}
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default AddBoardPage;
