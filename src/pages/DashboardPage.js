import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Typography,
  Grid,
  Paper,
  Button,
  Card,
  CardContent,
  CardActions,
  Divider,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Chip,
  LinearProgress,
  Tooltip,
  useMediaQuery,
  CircularProgress,
  Stack,
  alpha,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  Add as AddIcon,
  Refresh as RefreshIcon,
  MoreVert as MoreVertIcon,
  Notifications as NotificationsIcon,
  Build as BuildIcon,
  Dashboard as DashboardIcon,
  Storage as StorageIcon,
  Assignment as AssignmentIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  ArrowForward as ArrowForwardIcon,
  CalendarToday as CalendarTodayIcon,
  Timeline as TimelineIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  BarChart as BarChartIcon,
} from "@mui/icons-material";
import { fetchEquipment } from "../store/slices/equipmentSlice";
import { fetchMaintenanceTasks } from "../store/slices/maintenanceSlice";
import { useThemeContext } from "../contexts/ThemeContext";
import { useAuth } from "../contexts/AuthProvider";
import { useNetwork } from "../contexts/NetworkContext";

// Chart components (using recharts)
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { theme } = useThemeContext();
  const { user } = useAuth();
  const { isOnline } = useNetwork();
  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down("md"));
  const isTablet = useMediaQuery(muiTheme.breakpoints.down("lg"));

  // Get data from Redux store
  const { items: equipment, loading: equipmentLoading } = useSelector(
    (state) => state.equipment
  );
  const { tasks: maintenanceTasks, loading: maintenanceLoading } = useSelector(
    (state) => state.maintenance
  );

  // Local state for dashboard
  const [refreshing, setRefreshing] = useState(false);
  const [activityPeriod, setActivityPeriod] = useState("week");

  // Load data on component mount
  useEffect(() => {
    if (!equipment || equipment.length === 0) {
      dispatch(fetchEquipment());
    }

    if (!maintenanceTasks || maintenanceTasks.length === 0) {
      dispatch(fetchMaintenanceTasks());
    }
  }, [dispatch, equipment, maintenanceTasks]);

  // Handle refresh
  const handleRefresh = () => {
    setRefreshing(true);
    Promise.all([
      dispatch(fetchEquipment()),
      dispatch(fetchMaintenanceTasks()),
    ]).finally(() => {
      setTimeout(() => setRefreshing(false), 1000);
    });
  };

  // Calculate statistics
  const calculateStatistics = () => {
    if (!equipment || !maintenanceTasks) {
      return {
        totalEquipment: 0,
        operationalEquipment: 0,
        maintenanceDue: 0,
        activeBoards: 0,
        notifications: 0,
      };
    }

    const operationalEquipment = equipment.filter(
      (item) => item.status === "Operational"
    ).length;
    const maintenanceDue = maintenanceTasks.filter(
      (task) => task.status === "scheduled" || task.status === "overdue"
    ).length;

    return {
      totalEquipment: equipment.length,
      operationalEquipment,
      operationalPercentage: Math.round(
        (operationalEquipment / equipment.length) * 100
      ),
      maintenanceDue,
      activeBoards: 24, // Mock data
      notifications: 5, // Mock data
    };
  };

  const stats = calculateStatistics();

  // Mock data for charts
  const activityData = [
    { name: "Mon", equipment: 12, maintenance: 5 },
    { name: "Tue", equipment: 19, maintenance: 8 },
    { name: "Wed", equipment: 15, maintenance: 10 },
    { name: "Thu", equipment: 22, maintenance: 12 },
    { name: "Fri", equipment: 28, maintenance: 15 },
    { name: "Sat", equipment: 18, maintenance: 7 },
    { name: "Sun", equipment: 10, maintenance: 3 },
  ];

  const equipmentStatusData = [
    {
      name: "Operational",
      value: stats.operationalEquipment,
      color: muiTheme.palette.success.main,
    },
    {
      name: "Maintenance",
      value: equipment
        ? equipment.filter((item) => item.status === "Needs Maintenance").length
        : 0,
      color: muiTheme.palette.warning.main,
    },
    {
      name: "Repair",
      value: equipment
        ? equipment.filter((item) => item.status === "Under Repair").length
        : 0,
      color: muiTheme.palette.error.main,
    },
    {
      name: "Inspection",
      value: equipment
        ? equipment.filter((item) => item.status === "Needs Inspection").length
        : 0,
      color: muiTheme.palette.info.main,
    },
  ];

  const maintenanceTypeData = [
    { name: "Preventive", count: 35 },
    { name: "Corrective", count: 22 },
    { name: "Predictive", count: 18 },
    { name: "Condition-Based", count: 15 },
    { name: "Run-to-Failure", count: 10 },
  ];

  // Get recent equipment (5 most recent)
  const recentEquipment = equipment
    ? [...equipment]
        .sort((a, b) => new Date(b.purchaseDate) - new Date(a.purchaseDate))
        .slice(0, 5)
    : [];

  // Get upcoming maintenance (5 most recent)
  const upcomingMaintenance = maintenanceTasks
    ? [...maintenanceTasks]
        .filter(
          (task) => task.status === "scheduled" || task.status === "overdue"
        )
        .sort((a, b) => new Date(a.scheduledDate) - new Date(b.scheduledDate))
        .slice(0, 5)
    : [];

  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case "Operational":
        return "success";
      case "Needs Maintenance":
        return "warning";
      case "Under Repair":
        return "error";
      case "Needs Inspection":
        return "info";
      default:
        return "default";
    }
  };

  // Get maintenance status color
  const getMaintenanceStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "success";
      case "overdue":
        return "error";
      case "in-progress":
        return "info";
      case "scheduled":
        return "primary";
      default:
        return "default";
    }
  };

  // Loading state
  const isLoading = equipmentLoading || maintenanceLoading || refreshing;

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      {/* Welcome Section */}
      <Box sx={{ mb: 4 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={8}>
            <Typography
              variant="h4"
              component="h1"
              gutterBottom
              fontWeight="bold"
            >
              Welcome back, {user?.name || "User"}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Here's what's happening with your equipment today.
            </Typography>
          </Grid>
          <Grid
            item
            xs={12}
            md={4}
            sx={{
              display: "flex",
              justifyContent: { xs: "flex-start", md: "flex-end" },
            }}
          >
            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              onClick={handleRefresh}
              disabled={isLoading}
              sx={{ mr: 1 }}
            >
              Refresh
            </Button>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              component={RouterLink}
              to="/equipment/add"
            >
              Add Equipment
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* Loading indicator */}
      {isLoading && <LinearProgress sx={{ mb: 4, borderRadius: 1 }} />}

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={2}
            sx={{
              p: 3,
              borderRadius: 2,
              height: "100%",
              background: `linear-gradient(135deg, ${alpha(
                muiTheme.palette.primary.main,
                0.1
              )} 0%, ${alpha(muiTheme.palette.primary.main, 0.2)} 100%)`,
              border: `1px solid ${alpha(muiTheme.palette.primary.main, 0.1)}`,
              transition:
                "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: 4,
              },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Avatar
                sx={{
                  bgcolor: "primary.main",
                  width: 48,
                  height: 48,
                  mr: 2,
                }}
              >
                <StorageIcon />
              </Avatar>
              <Box>
                <Typography variant="h4" component="div" fontWeight="bold">
                  {stats.totalEquipment}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Equipment
                </Typography>
              </Box>
            </Box>
            <LinearProgress
              variant="determinate"
              value={stats.operationalPercentage || 0}
              sx={{ mb: 1, height: 8, borderRadius: 4 }}
            />
            <Typography variant="caption" color="text.secondary">
              {stats.operationalPercentage || 0}% Operational
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={2}
            sx={{
              p: 3,
              borderRadius: 2,
              height: "100%",
              background: `linear-gradient(135deg, ${alpha(
                muiTheme.palette.warning.main,
                0.1
              )} 0%, ${alpha(muiTheme.palette.warning.main, 0.2)} 100%)`,
              border: `1px solid ${alpha(muiTheme.palette.warning.main, 0.1)}`,
              transition:
                "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: 4,
              },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Avatar
                sx={{
                  bgcolor: "warning.main",
                  width: 48,
                  height: 48,
                  mr: 2,
                }}
              >
                <BuildIcon />
              </Avatar>
              <Box>
                <Typography variant="h4" component="div" fontWeight="bold">
                  {stats.maintenanceDue}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Maintenance Due
                </Typography>
              </Box>
            </Box>
            <Button
              variant="outlined"
              size="small"
              color="warning"
              component={RouterLink}
              to="/maintenance/schedule"
              endIcon={<ArrowForwardIcon />}
              fullWidth
              sx={{ mt: 1 }}
            >
              View Schedule
            </Button>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={2}
            sx={{
              p: 3,
              borderRadius: 2,
              height: "100%",
              background: `linear-gradient(135deg, ${alpha(
                muiTheme.palette.info.main,
                0.1
              )} 0%, ${alpha(muiTheme.palette.info.main, 0.2)} 100%)`,
              border: `1px solid ${alpha(muiTheme.palette.info.main, 0.1)}`,
              transition:
                "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: 4,
              },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Avatar
                sx={{
                  bgcolor: "info.main",
                  width: 48,
                  height: 48,
                  mr: 2,
                }}
              >
                <DashboardIcon />
              </Avatar>
              <Box>
                <Typography variant="h4" component="div" fontWeight="bold">
                  {stats.activeBoards}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Active Boards
                </Typography>
              </Box>
            </Box>
            <Button
              variant="outlined"
              size="small"
              color="info"
              component={RouterLink}
              to="/boards"
              endIcon={<ArrowForwardIcon />}
              fullWidth
              sx={{ mt: 1 }}
            >
              View Boards
            </Button>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={2}
            sx={{
              p: 3,
              borderRadius: 2,
              height: "100%",
              background: `linear-gradient(135deg, ${alpha(
                muiTheme.palette.success.main,
                0.1
              )} 0%, ${alpha(muiTheme.palette.success.main, 0.2)} 100%)`,
              border: `1px solid ${alpha(muiTheme.palette.success.main, 0.1)}`,
              transition:
                "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: 4,
              },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Avatar
                sx={{
                  bgcolor: "success.main",
                  width: 48,
                  height: 48,
                  mr: 2,
                }}
              >
                <NotificationsIcon />
              </Avatar>
              <Box>
                <Typography variant="h4" component="div" fontWeight="bold">
                  {stats.notifications}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Notifications
                </Typography>
              </Box>
            </Box>
            <Button
              variant="outlined"
              size="small"
              color="success"
              component={RouterLink}
              to="/notifications"
              endIcon={<ArrowForwardIcon />}
              fullWidth
              sx={{ mt: 1 }}
            >
              View All
            </Button>
          </Paper>
        </Grid>
      </Grid>

      {/* Main Dashboard Content */}
      <Grid container spacing={3}>
        {/* Left Column */}
        <Grid item xs={12} lg={8}>
          {/* Activity Overview */}
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2, mb: 3 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Typography variant="h6" fontWeight="bold">
                Activity Overview
              </Typography>
              <Box>
                <Button
                  size="small"
                  variant={activityPeriod === "week" ? "contained" : "text"}
                  onClick={() => setActivityPeriod("week")}
                  sx={{ minWidth: "auto", px: 1.5 }}
                >
                  Week
                </Button>
                <Button
                  size="small"
                  variant={activityPeriod === "month" ? "contained" : "text"}
                  onClick={() => setActivityPeriod("month")}
                  sx={{ minWidth: "auto", px: 1.5 }}
                >
                  Month
                </Button>
                <Button
                  size="small"
                  variant={activityPeriod === "year" ? "contained" : "text"}
                  onClick={() => setActivityPeriod("year")}
                  sx={{ minWidth: "auto", px: 1.5 }}
                >
                  Year
                </Button>
              </Box>
            </Box>

            <Box sx={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={activityData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke={alpha(muiTheme.palette.text.primary, 0.1)}
                  />
                  <XAxis
                    dataKey="name"
                    stroke={muiTheme.palette.text.secondary}
                  />
                  <YAxis stroke={muiTheme.palette.text.secondary} />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: muiTheme.palette.background.paper,
                      borderColor: muiTheme.palette.divider,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="equipment"
                    stackId="1"
                    stroke={muiTheme.palette.primary.main}
                    fill={alpha(muiTheme.palette.primary.main, 0.6)}
                  />
                  <Area
                    type="monotone"
                    dataKey="maintenance"
                    stackId="1"
                    stroke={muiTheme.palette.secondary.main}
                    fill={alpha(muiTheme.palette.secondary.main, 0.6)}
                  />
                  <Legend />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* Recent Equipment */}
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2, mb: 3 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Typography variant="h6" fontWeight="bold">
                Recent Equipment
              </Typography>
              <Button
                size="small"
                endIcon={<ArrowForwardIcon />}
                component={RouterLink}
                to="/equipment"
              >
                View All
              </Button>
            </Box>

            {equipmentLoading ? (
              <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                <CircularProgress />
              </Box>
            ) : recentEquipment.length === 0 ? (
              <Box sx={{ py: 4, textAlign: "center" }}>
                <Typography color="text.secondary">
                  No equipment found. Add your first equipment to get started.
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  component={RouterLink}
                  to="/equipment/add"
                  sx={{ mt: 2 }}
                >
                  Add Equipment
                </Button>
              </Box>
            ) : (
              <List sx={{ width: "100%" }}>
                {recentEquipment.map((item, index) => (
                  <React.Fragment key={item.id}>
                    <ListItem
                      alignItems="flex-start"
                      component={RouterLink}
                      to={`/equipment/${item.id}`}
                      sx={{
                        textDecoration: "none",
                        color: "inherit",
                        borderRadius: 1,
                        "&:hover": {
                          bgcolor: "action.hover",
                        },
                      }}
                    >
                      <ListItemAvatar>
                        <Avatar
                          alt={item.name}
                          src={item.image}
                          variant="rounded"
                          sx={{ width: 56, height: 56, borderRadius: 2 }}
                        >
                          {item.name.charAt(0)}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Typography variant="subtitle1" fontWeight="medium">
                            {item.name}
                          </Typography>
                        }
                        secondary={
                          <React.Fragment>
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              component="span"
                            >
                              {item.category} • {item.location}
                            </Typography>
                            <Box sx={{ mt: 0.5 }}>
                              <Chip
                                label={item.status}
                                size="small"
                                color={getStatusColor(item.status)}
                                sx={{ mr: 1 }}
                              />
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                component="span"
                              >
                                Last Maintenance: {item.lastMaintenance}
                              </Typography>
                            </Box>
                          </React.Fragment>
                        }
                        sx={{ ml: 1 }}
                      />
                      <ListItemSecondaryAction>
                        <IconButton edge="end" aria-label="more">
                          <MoreVertIcon />
                        </IconButton>
                      </ListItemSecondaryAction>
                    </ListItem>
                    {index < recentEquipment.length - 1 && (
                      <Divider variant="inset" component="li" />
                    )}
                  </React.Fragment>
                ))}
              </List>
            )}
          </Paper>

          {/* Equipment Status Distribution */}
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Equipment Status Distribution
            </Typography>

            <Box sx={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={equipmentStatusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                    label={({ name, percent }) =>
                      `${name}: ${(percent * 100).toFixed(0)}%`
                    }
                  >
                    {equipmentStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: muiTheme.palette.background.paper,
                      borderColor: muiTheme.palette.divider,
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        {/* Right Column */}
        <Grid item xs={12} lg={4}>
          {/* Upcoming Maintenance */}
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2, mb: 3 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Typography variant="h6" fontWeight="bold">
                Upcoming Maintenance
              </Typography>
              <Button
                size="small"
                endIcon={<ArrowForwardIcon />}
                component={RouterLink}
                to="/maintenance/schedule"
              >
                View All
              </Button>
            </Box>

            {maintenanceLoading ? (
              <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                <CircularProgress />
              </Box>
            ) : upcomingMaintenance.length === 0 ? (
              <Box sx={{ py: 4, textAlign: "center" }}>
                <Typography color="text.secondary">
                  No upcoming maintenance tasks.
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  component={RouterLink}
                  to="/maintenance/log/new"
                  sx={{ mt: 2 }}
                >
                  Schedule Maintenance
                </Button>
              </Box>
            ) : (
              <List sx={{ width: "100%" }}>
                {upcomingMaintenance.map((task, index) => (
                  <React.Fragment key={task.id}>
                    <ListItem
                      alignItems="flex-start"
                      component={RouterLink}
                      to={`/maintenance/log/${task.id}`}
                      sx={{
                        textDecoration: "none",
                        color: "inherit",
                        borderRadius: 1,
                        "&:hover": {
                          bgcolor: "action.hover",
                        },
                      }}
                    >
                      <ListItemAvatar>
                        <Avatar
                          sx={{
                            bgcolor:
                              getMaintenanceStatusColor(task.status) + ".main",
                            color:
                              getMaintenanceStatusColor(task.status) +
                              ".contrastText",
                          }}
                        >
                          {task.status === "overdue" ? (
                            <WarningIcon />
                          ) : (
                            <CalendarTodayIcon />
                          )}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Typography variant="subtitle2" fontWeight="medium">
                            {task.title}
                          </Typography>
                        }
                        secondary={
                          <React.Fragment>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              component="div"
                            >
                              {task.equipment.name}
                            </Typography>
                            <Box
                              sx={{
                                mt: 0.5,
                                display: "flex",
                                alignItems: "center",
                              }}
                            >
                              <Chip
                                label={
                                  task.status.charAt(0).toUpperCase() +
                                  task.status.slice(1)
                                }
                                size="small"
                                color={getMaintenanceStatusColor(task.status)}
                                sx={{ mr: 1 }}
                              />
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                {new Date(
                                  task.scheduledDate
                                ).toLocaleDateString()}
                              </Typography>
                            </Box>
                          </React.Fragment>
                        }
                      />
                    </ListItem>
                    {index < upcomingMaintenance.length - 1 && (
                      <Divider variant="inset" component="li" />
                    )}
                  </React.Fragment>
                ))}
              </List>
            )}
          </Paper>

          {/* Maintenance by Type */}
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2, mb: 3 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Maintenance by Type
            </Typography>

            <Box sx={{ height: 250 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={maintenanceTypeData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke={alpha(muiTheme.palette.text.primary, 0.1)}
                  />
                  <XAxis
                    dataKey="name"
                    stroke={muiTheme.palette.text.secondary}
                  />
                  <YAxis stroke={muiTheme.palette.text.secondary} />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: muiTheme.palette.background.paper,
                      borderColor: muiTheme.palette.divider,
                    }}
                  />
                  <Bar
                    dataKey="count"
                    fill={muiTheme.palette.primary.main}
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>

          {/* Quick Actions */}
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Quick Actions
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<AddIcon />}
                  component={RouterLink}
                  to="/equipment/add"
                  sx={{
                    py: 1.5,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    height: "100%",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <Typography variant="button" display="block">
                      Add Equipment
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Register new item
                    </Typography>
                  </Box>
                </Button>
              </Grid>

              <Grid item xs={6}>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<BuildIcon />}
                  component={RouterLink}
                  to="/maintenance/log/new"
                  sx={{
                    py: 1.5,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    height: "100%",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <Typography variant="button" display="block">
                      Log Maintenance
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Record activity
                    </Typography>
                  </Box>
                </Button>
              </Grid>

              <Grid item xs={6}>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<AssignmentIcon />}
                  component={RouterLink}
                  to="/boards/new"
                  sx={{
                    py: 1.5,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    height: "100%",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <Typography variant="button" display="block">
                      Create Board
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Organize tasks
                    </Typography>
                  </Box>
                </Button>
              </Grid>

              <Grid item xs={6}>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<TimelineIcon />}
                  component={RouterLink}
                  to="/reports"
                  sx={{
                    py: 1.5,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    height: "100%",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <Typography variant="button" display="block">
                      Generate Report
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      View analytics
                    </Typography>
                  </Box>
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;
