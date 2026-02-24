import React from "react";
import { Box, Typography, Paper, Grid, Button, Divider } from "@mui/material";
import { useParams, Link as RouterLink } from "react-router-dom";
import { useThemeContext } from "../../contexts/ThemeContext";
import {
  Build as BuildIcon,
  QrCode as QrCodeIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  History as HistoryIcon,
  Image as ImageIcon,
  Notes as NotesIcon,
  Assignment as AssignmentIcon,
} from "@mui/icons-material";

const EquipmentDetailPage = () => {
  const { id } = useParams();
  const { theme } = useThemeContext();

  // Mock equipment data
  const equipment = {
    id,
    name: `Equipment #${id}`,
    type: "Heavy Machinery",
    model: "XYZ-2000",
    serialNumber: "SN12345678",
    manufacturer: "Industrial Solutions Inc.",
    purchaseDate: "2022-05-15",
    purchasePrice: "$12,500",
    location: "Warehouse B, Section 3",
    assignedTo: "John Smith",
    status: "Operational",
    lastMaintenance: "2023-02-10",
    nextMaintenance: "2023-05-10",
    description:
      "This is a high-performance industrial equipment used for manufacturing operations. It requires regular maintenance and inspection to ensure optimal performance and safety.",
    images: [
      "https://via.placeholder.com/500",
      "https://via.placeholder.com/500",
    ],
    specifications: [
      { name: "Power", value: "220V, 3-phase" },
      { name: "Weight", value: "450 kg" },
      { name: "Dimensions", value: "120 x 80 x 160 cm" },
      { name: "Max Capacity", value: "2000 kg" },
      { name: "Operating Temperature", value: "-10°C to 50°C" },
    ],
    maintenanceHistory: [
      {
        date: "2023-02-10",
        type: "Routine Inspection",
        technician: "Mike Johnson",
        cost: "$350",
        notes: "All systems functioning normally. Replaced air filter.",
      },
      {
        date: "2022-11-05",
        type: "Oil Change",
        technician: "Sarah Williams",
        cost: "$180",
        notes: "Changed oil and lubricants. Checked hydraulic system.",
      },
      {
        date: "2022-08-20",
        type: "Repair",
        technician: "Mike Johnson",
        cost: "$750",
        notes: "Fixed issue with control panel. Replaced faulty wiring.",
      },
    ],
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            {equipment.name}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            {equipment.type} • {equipment.model} • SN: {equipment.serialNumber}
          </Typography>
        </Box>

        <Box>
          <Button variant="outlined" startIcon={<QrCodeIcon />} sx={{ mr: 1 }}>
            QR Code
          </Button>
          <Button
            component={RouterLink}
            to={`/equipment/edit/${id}`}
            variant="outlined"
            startIcon={<EditIcon />}
            sx={{ mr: 1 }}
          >
            Edit
          </Button>
          <Button variant="outlined" color="error" startIcon={<DeleteIcon />}>
            Delete
          </Button>
        </Box>
      </Box>

      {/* Status Indicator */}
      <Paper
        elevation={2}
        sx={{
          p: 2,
          mb: 4,
          borderRadius: 2,
          bgcolor:
            equipment.status === "Operational"
              ? "success.light"
              : equipment.status === "Under Maintenance"
              ? "warning.light"
              : equipment.status === "Out of Service"
              ? "error.light"
              : "info.light",
          color:
            equipment.status === "Operational"
              ? "success.contrastText"
              : equipment.status === "Under Maintenance"
              ? "warning.contrastText"
              : equipment.status === "Out of Service"
              ? "error.contrastText"
              : "info.contrastText",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="h6">Status: {equipment.status}</Typography>

          <Box>
            <Button
              variant="contained"
              startIcon={<BuildIcon />}
              component={RouterLink}
              to={`/maintenance/log/${id}`}
              sx={{
                bgcolor: "background.paper",
                color: "text.primary",
                "&:hover": {
                  bgcolor: "background.default",
                },
              }}
            >
              Log Maintenance
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Main Content */}
      <Grid container spacing={4}>
        {/* Left Column */}
        <Grid item xs={12} md={8}>
          {/* Details */}
          <Paper elevation={2} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
            <Typography
              variant="h5"
              component="h2"
              fontWeight="bold"
              gutterBottom
            >
              Equipment Details
            </Typography>

            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Manufacturer
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {equipment.manufacturer}
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Model
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {equipment.model}
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Serial Number
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {equipment.serialNumber}
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Purchase Date
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {equipment.purchaseDate}
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Purchase Price
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {equipment.purchasePrice}
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Location
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {equipment.location}
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Assigned To
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {equipment.assignedTo}
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Last Maintenance
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {equipment.lastMaintenance}
                </Typography>
              </Grid>
            </Grid>

            <Typography variant="subtitle2" color="text.secondary">
              Description
            </Typography>
            <Typography variant="body1" paragraph>
              {equipment.description}
            </Typography>
          </Paper>

          {/* Specifications */}
          <Paper elevation={2} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
            <Typography
              variant="h5"
              component="h2"
              fontWeight="bold"
              gutterBottom
            >
              Specifications
            </Typography>

            <Grid container spacing={2}>
              {equipment.specifications.map((spec, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 1,
                      bgcolor:
                        theme.palette.mode === "dark"
                          ? "rgba(255,255,255,0.05)"
                          : "rgba(0,0,0,0.03)",
                    }}
                  >
                    <Typography variant="subtitle2" color="text.secondary">
                      {spec.name}
                    </Typography>
                    <Typography variant="body1">{spec.value}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>

          {/* Maintenance History */}
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Typography variant="h5" component="h2" fontWeight="bold">
                Maintenance History
              </Typography>

              <Button
                component={RouterLink}
                to={`/maintenance/history?equipment=${id}`}
                color="primary"
                startIcon={<HistoryIcon />}
              >
                View Full History
              </Button>
            </Box>

            {equipment.maintenanceHistory.map((record, index) => (
              <React.Fragment key={index}>
                <Box sx={{ mb: 3 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mb: 1,
                    }}
                  >
                    <Typography variant="subtitle1" fontWeight="medium">
                      {record.type}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {record.date}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mb: 1,
                    }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      Technician: {record.technician}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Cost: {record.cost}
                    </Typography>
                  </Box>

                  <Typography variant="body2">{record.notes}</Typography>
                </Box>

                {index < equipment.maintenanceHistory.length - 1 && (
                  <Divider sx={{ mb: 3 }} />
                )}
              </React.Fragment>
            ))}
          </Paper>
        </Grid>

        {/* Right Column */}
        <Grid item xs={12} md={4}>
          {/* Quick Info */}
          <Paper elevation={2} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
            <Typography variant="h6" component="h3" gutterBottom>
              Maintenance Schedule
            </Typography>

            <Box
              sx={{
                p: 2,
                borderRadius: 1,
                bgcolor:
                  theme.palette.mode === "dark"
                    ? "rgba(255,255,255,0.05)"
                    : "rgba(0,0,0,0.03)",
                mb: 2,
              }}
            >
              <Typography variant="subtitle2" color="text.secondary">
                Next Scheduled Maintenance
              </Typography>
              <Typography variant="body1" fontWeight="medium" color="primary">
                {equipment.nextMaintenance}
              </Typography>
            </Box>

            <Button
              fullWidth
              variant="outlined"
              component={RouterLink}
              to={`/maintenance?equipment=${id}`}
            >
              View Schedule
            </Button>
          </Paper>

          {/* Images */}
          <Paper elevation={2} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Typography variant="h6" component="h3">
                Images
              </Typography>

              <Button startIcon={<ImageIcon />} size="small">
                Add Image
              </Button>
            </Box>

            <Grid container spacing={1}>
              {equipment.images.map((image, index) => (
                <Grid item xs={6} key={index}>
                  <Box
                    component="img"
                    src={image}
                    alt={`${equipment.name} - Image ${index + 1}`}
                    sx={{
                      width: "100%",
                      height: 120,
                      objectFit: "cover",
                      borderRadius: 1,
                      cursor: "pointer",
                      transition: "transform 0.2s",
                      "&:hover": {
                        transform: "scale(1.05)",
                      },
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          </Paper>

          {/* Related Items */}
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" component="h3" gutterBottom>
              Related Items
            </Typography>

            <Button
              fullWidth
              variant="outlined"
              startIcon={<NotesIcon />}
              sx={{ mb: 2 }}
            >
              View Notes
            </Button>

            <Button
              fullWidth
              variant="outlined"
              startIcon={<AssignmentIcon />}
              component={RouterLink}
              to={`/boards?equipment=${id}`}
            >
              Related Boards
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default EquipmentDetailPage;
