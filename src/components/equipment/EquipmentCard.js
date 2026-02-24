import React from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Box,
  Chip,
  IconButton,
  Tooltip,
  Divider,
  LinearProgress,
  useTheme,
} from "@mui/material";
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Build as BuildIcon,
  QrCode as QrCodeIcon,
  MoreVert as MoreVertIcon,
  LocationOn as LocationIcon,
  Person as PersonIcon,
  Warning as WarningIcon,
} from "@mui/icons-material";

// Status color mapping
const getStatusColor = (status) => {
  switch (status) {
    case "operational":
      return "success";
    case "maintenance":
      return "warning";
    case "repair":
      return "error";
    case "retired":
      return "default";
    default:
      return "primary";
  }
};

// Format currency
const formatCurrency = (value) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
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

const EquipmentCard = ({
  equipment,
  onEdit,
  onDelete,
  onLogMaintenance,
  // Provide a default no-op function if onShowQR is not passed in
  onShowQR = () => {},
}) => {
  const theme = useTheme();
  const {
    id,
    name,
    description,
    status,
    category,
    purchasePrice,
    location,
    assignedTo,
    nextScheduledMaintenance,
    lastMaintenance,
    manufacturer,
    model,
    image,
  } = equipment;

  const daysUntilMaintenance = getDaysUntilMaintenance(
    nextScheduledMaintenance
  );
  const isMaintenanceDue =
    daysUntilMaintenance !== null && daysUntilMaintenance <= 7;
  const isMaintenanceOverdue =
    daysUntilMaintenance !== null && daysUntilMaintenance <= 0;

  // Calculate maintenance progress
  const getMaintenanceProgress = () => {
    if (!nextScheduledMaintenance || !lastMaintenance) return 100;

    const lastDate = new Date(lastMaintenance);
    const nextDate = new Date(nextScheduledMaintenance);
    const today = new Date();

    const totalDays = (nextDate - lastDate) / (1000 * 60 * 60 * 24);
    const daysElapsed = (today - lastDate) / (1000 * 60 * 60 * 24);

    const progress = Math.min(
      100,
      Math.max(0, (daysElapsed / totalDays) * 100)
    );
    return progress;
  };

  const maintenanceProgress = getMaintenanceProgress();

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 6,
        },
      }}
    >
      {/* Status indicator */}
      <Box
        sx={{
          height: 4,
          bgcolor: `${getStatusColor(status)}.main`,
          borderTopLeftRadius: theme.shape.borderRadius,
          borderTopRightRadius: theme.shape.borderRadius,
        }}
      />

      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        {/* Header */}
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
          <Chip
            label={status.charAt(0).toUpperCase() + status.slice(1)}
            color={getStatusColor(status)}
            size="small"
          />
          <Chip label={category} variant="outlined" size="small" />
        </Box>

        {/* Title */}
        <Typography
          variant="h6"
          component={Link}
          to={`/equipment/${id}`}
          sx={{
            textDecoration: "none",
            color: "text.primary",
            "&:hover": {
              color: "primary.main",
            },
          }}
        >
          {name}
        </Typography>

        {/* Manufacturer & Model */}
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {manufacturer} {model}
        </Typography>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {description}
        </Typography>

        {/* Details */}
        <Box sx={{ mt: 2 }}>
          {/* Location */}
          {location && (
            <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
              <LocationIcon fontSize="small" color="action" sx={{ mr: 1 }} />
              <Typography variant="body2" color="text.secondary">
                {location}
              </Typography>
            </Box>
          )}

          {/* Assigned To */}
          {assignedTo && (
            <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
              <PersonIcon fontSize="small" color="action" sx={{ mr: 1 }} />
              <Typography variant="body2" color="text.secondary">
                Assigned to {assignedTo}
              </Typography>
            </Box>
          )}

          {/* Purchase Price */}
          {purchasePrice && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Value: {formatCurrency(purchasePrice)}
            </Typography>
          )}
        </Box>

        {/* Maintenance Status */}
        {nextScheduledMaintenance && (
          <Box sx={{ mt: 2 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 0.5,
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Next Maintenance
              </Typography>
              {isMaintenanceDue && (
                <Tooltip
                  title={
                    isMaintenanceOverdue
                      ? "Maintenance Overdue!"
                      : "Maintenance Due Soon"
                  }
                >
                  <WarningIcon
                    fontSize="small"
                    color={isMaintenanceOverdue ? "error" : "warning"}
                  />
                </Tooltip>
              )}
            </Box>
            <LinearProgress
              variant="determinate"
              value={maintenanceProgress}
              color={
                isMaintenanceOverdue
                  ? "error"
                  : isMaintenanceDue
                  ? "warning"
                  : "primary"
              }
              sx={{ mb: 0.5, height: 6, borderRadius: 1 }}
            />
            <Typography
              variant="caption"
              color={
                isMaintenanceOverdue
                  ? "error.main"
                  : isMaintenanceDue
                  ? "warning.main"
                  : "text.secondary"
              }
            >
              {isMaintenanceOverdue
                ? `Overdue by ${Math.abs(daysUntilMaintenance)} days`
                : `${daysUntilMaintenance} days remaining`}
            </Typography>
          </Box>
        )}
      </CardContent>

      <Divider />

      {/* Actions */}
      <CardActions sx={{ justifyContent: "space-between", px: 2 }}>
        <Box>
          <Tooltip title="Edit">
            <IconButton size="small" onClick={() => onEdit(id)}>
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Log Maintenance">
            <IconButton size="small" onClick={() => onLogMaintenance(id)}>
              <BuildIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Show QR Code">
            <IconButton size="small" onClick={() => onShowQR(id)}>
              <QrCodeIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
        <Box>
          <Tooltip title="Delete">
            <IconButton size="small" onClick={() => onDelete(id)}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="More Options">
            <IconButton size="small">
              <MoreVertIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </CardActions>
    </Card>
  );
};

export default EquipmentCard;
