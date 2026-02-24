import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  TextField,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemSecondaryAction,
  IconButton,
  Tabs,
  Tab,
  Badge,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useThemeContext } from "../../contexts/ThemeContext";
import {
  Edit as EditIcon,
  Save as SaveIcon,
  Person as PersonIcon,
  Security as SecurityIcon,
  Notifications as NotificationsIcon,
  History as HistoryIcon,
  Settings as SettingsIcon,
  ChevronRight as ChevronRightIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Work as WorkIcon,
  LocationOn as LocationIcon,
  CalendarToday as CalendarIcon,
} from "@mui/icons-material";

const ProfilePage = () => {
  const { theme } = useThemeContext();
  const [tabValue, setTabValue] = useState(0);
  const [editMode, setEditMode] = useState(false);

  // Mock user data
  const [userData, setUserData] = useState({
    id: 1,
    name: "John Smith",
    email: "john.smith@example.com",
    phone: "+1 (555) 123-4567",
    position: "Maintenance Manager",
    department: "Operations",
    location: "Main Facility",
    joinDate: "2020-05-15",
    bio: "Experienced maintenance manager with over 10 years in industrial equipment maintenance and team leadership.",
    avatar: "https://via.placeholder.com/150",
    notifications: 3,
    recentActivities: [
      {
        id: 1,
        type: "maintenance",
        action: "logged",
        item: "Forklift #F-2023-01",
        date: "2023-04-01 14:30",
      },
      {
        id: 2,
        type: "equipment",
        action: "added",
        item: "Generator #G-2022-05",
        date: "2023-03-28 09:15",
      },
      {
        id: 3,
        type: "board",
        action: "updated",
        item: "Maintenance Schedule",
        date: "2023-03-25 16:45",
      },
      {
        id: 4,
        type: "maintenance",
        action: "scheduled",
        item: "HVAC System #HVAC-2020-03",
        date: "2023-03-20 11:20",
      },
      {
        id: 5,
        type: "equipment",
        action: "updated",
        item: "Drill Press #DP-2021-12",
        date: "2023-03-15 13:10",
      },
    ],
    stats: {
      equipmentManaged: 24,
      maintenanceLogged: 87,
      boardsCreated: 12,
      tasksCompleted: 156,
    },
  });

  const [formData, setFormData] = useState({
    name: userData.name,
    email: userData.email,
    phone: userData.phone,
    position: userData.position,
    department: userData.department,
    location: userData.location,
    bio: userData.bio,
  });

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleEditToggle = () => {
    if (editMode) {
      // Save changes
      setUserData((prev) => ({
        ...prev,
        ...formData,
      }));
    }
    setEditMode(!editMode);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const renderProfileInfo = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} md={4}>
        <Paper
          elevation={2}
          sx={{ p: 3, borderRadius: 2, textAlign: "center" }}
        >
          <Box sx={{ position: "relative", display: "inline-block", mb: 2 }}>
            <Avatar
              src={userData.avatar}
              alt={userData.name}
              sx={{ width: 150, height: 150, mx: "auto" }}
            />
            {!editMode && (
              <IconButton
                sx={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  bgcolor: "background.paper",
                  "&:hover": { bgcolor: "action.hover" },
                }}
                size="small"
              >
                <EditIcon fontSize="small" />
              </IconButton>
            )}
          </Box>

          <Typography variant="h5" gutterBottom>
            {userData.name}
          </Typography>
          <Typography variant="body1" color="text.secondary" gutterBottom>
            {userData.position}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {userData.department} • {userData.location}
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Grid container spacing={2} sx={{ textAlign: "center" }}>
            <Grid item xs={6}>
              <Typography variant="h6">
                {userData.stats.equipmentManaged}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Equipment
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="h6">
                {userData.stats.maintenanceLogged}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Maintenance
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="h6">
                {userData.stats.boardsCreated}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Boards
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="h6">
                {userData.stats.tasksCompleted}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Tasks
              </Typography>
            </Grid>
          </Grid>

          <Divider sx={{ my: 2 }} />

          <List sx={{ textAlign: "left" }}>
            <ListItem button component={RouterLink} to="/settings">
              <ListItemIcon>
                <SettingsIcon />
              </ListItemIcon>
              <ListItemText primary="Settings" />
              <ListItemSecondaryAction>
                <IconButton edge="end">
                  <ChevronRightIcon />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>

            <ListItem button component={RouterLink} to="/notifications">
              <ListItemIcon>
                <Badge badgeContent={userData.notifications} color="error">
                  <NotificationsIcon />
                </Badge>
              </ListItemIcon>
              <ListItemText primary="Notifications" />
              <ListItemSecondaryAction>
                <IconButton edge="end">
                  <ChevronRightIcon />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>

            <ListItem button component={RouterLink} to="/profile/security">
              <ListItemIcon>
                <SecurityIcon />
              </ListItemIcon>
              <ListItemText primary="Security" />
              <ListItemSecondaryAction>
                <IconButton edge="end">
                  <ChevronRightIcon />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>
          </List>
        </Paper>
      </Grid>

      <Grid item xs={12} md={8}>
        <Paper elevation={2} sx={{ p: 3, borderRadius: 2, mb: 3 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography variant="h6">Profile Information</Typography>

            <Button
              variant={editMode ? "contained" : "outlined"}
              startIcon={editMode ? <SaveIcon /> : <EditIcon />}
              onClick={handleEditToggle}
            >
              {editMode ? "Save Changes" : "Edit Profile"}
            </Button>
          </Box>

          <Divider sx={{ mb: 3 }} />

          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                disabled={!editMode}
                InputProps={{
                  startAdornment: <PersonIcon color="action" sx={{ mr: 1 }} />,
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                disabled={!editMode}
                InputProps={{
                  startAdornment: <EmailIcon color="action" sx={{ mr: 1 }} />,
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                disabled={!editMode}
                InputProps={{
                  startAdornment: <PhoneIcon color="action" sx={{ mr: 1 }} />,
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Position"
                name="position"
                value={formData.position}
                onChange={handleInputChange}
                disabled={!editMode}
                InputProps={{
                  startAdornment: <WorkIcon color="action" sx={{ mr: 1 }} />,
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Department"
                name="department"
                value={formData.department}
                onChange={handleInputChange}
                disabled={!editMode}
                InputProps={{
                  startAdornment: <WorkIcon color="action" sx={{ mr: 1 }} />,
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                disabled={!editMode}
                InputProps={{
                  startAdornment: (
                    <LocationIcon color="action" sx={{ mr: 1 }} />
                  ),
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Bio"
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                disabled={!editMode}
                multiline
                rows={4}
              />
            </Grid>

            <Grid item xs={12}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <CalendarIcon color="action" sx={{ mr: 1 }} />
                <Typography variant="body2" color="text.secondary">
                  Member since:{" "}
                  {new Date(userData.joinDate).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>

        <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom>
            Recent Activity
          </Typography>

          <Divider sx={{ mb: 2 }} />

          <List>
            {userData.recentActivities.map((activity) => (
              <ListItem key={activity.id} sx={{ py: 1 }}>
                <ListItemIcon>
                  {activity.type === "maintenance" ? (
                    <BuildIcon color="primary" />
                  ) : activity.type === "equipment" ? (
                    <InventoryIcon color="secondary" />
                  ) : (
                    <DashboardIcon color="info" />
                  )}
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Typography variant="body1">
                      <Typography component="span" fontWeight="medium">
                        {activity.action}
                      </Typography>{" "}
                      {activity.type === "maintenance"
                        ? "maintenance for"
                        : activity.type}{" "}
                      <Typography
                        component="span"
                        fontWeight="medium"
                        color="primary"
                      >
                        {activity.item}
                      </Typography>
                    </Typography>
                  }
                  secondary={activity.date}
                />
              </ListItem>
            ))}
          </List>

          <Box sx={{ textAlign: "center", mt: 2 }}>
            <Button
              component={RouterLink}
              to="/profile/activity"
              endIcon={<HistoryIcon />}
            >
              View All Activity
            </Button>
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );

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
        <Typography variant="h4" component="h1">
          My Profile
        </Typography>
      </Box>

      {/* Profile Content */}
      {renderProfileInfo()}
    </Box>
  );
};

// Import these icons for the activity section
const BuildIcon = () => <span>🔧</span>;
const InventoryIcon = () => <span>📦</span>;
const DashboardIcon = () => <span>📊</span>;

export default ProfilePage;
