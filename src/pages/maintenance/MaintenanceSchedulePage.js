import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  Grid,
  Paper,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  IconButton,
  TextField,
  InputAdornment,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
  CircularProgress,
  Divider,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  FilterList as FilterListIcon,
  Search as SearchIcon,
  CalendarMonth as CalendarMonthIcon,
  ViewList as ViewListIcon,
  Refresh as RefreshIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
  Schedule as ScheduleIcon,
} from "@mui/icons-material";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { format, isAfter, isBefore, parseISO, addDays } from "date-fns";
import {
  fetchMaintenanceTasks,
  updateMaintenanceTask,
} from "../../store/slices/maintenanceSlice";
import { useThemeContext } from "../../contexts/ThemeContext";

// Tab panel component
function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`maintenance-tabpanel-${index}`}
      aria-labelledby={`maintenance-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

const MaintenanceSchedulePage = () => {
  const dispatch = useDispatch();
  const { theme } = useThemeContext();
  const { tasks, loading, error } = useSelector((state) => state.maintenance);

  // Log for debugging
  console.log("Maintenance tasks:", tasks);
  console.log("Loading state:", loading);

  // Local state
  const [tabValue, setTabValue] = useState(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState("list");
  const [filters, setFilters] = useState({
    status: [],
    priority: [],
    equipment: [],
  });
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [completeDialogOpen, setCompleteDialogOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [completionNotes, setCompletionNotes] = useState("");

  // Load maintenance tasks on component mount
  useEffect(() => {
    console.log("Dispatching fetchMaintenanceTasks");
    dispatch(fetchMaintenanceTasks());
  }, [dispatch]);

  // Handle tab change
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // Handle page change
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  // Handle rows per page change
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Handle filter changes
  const handleFilterChange = (type, value) => {
    setFilters((prev) => {
      const newFilters = { ...prev };

      if (newFilters[type].includes(value)) {
        newFilters[type] = newFilters[type].filter((item) => item !== value);
      } else {
        newFilters[type] = [...newFilters[type], value];
      }

      return newFilters;
    });
  };

  // Clear all filters
  const clearFilters = () => {
    setFilters({
      status: [],
      priority: [],
      equipment: [],
    });
    setSearchTerm("");
  };

  // Open complete task dialog
  const handleOpenCompleteDialog = (task) => {
    setSelectedTask(task);
    setCompletionNotes("");
    setCompleteDialogOpen(true);
  };

  // Close complete task dialog
  const handleCloseCompleteDialog = () => {
    setCompleteDialogOpen(false);
    setSelectedTask(null);
  };

  // Complete task
  const handleCompleteTask = () => {
    if (selectedTask) {
      dispatch(
        updateMaintenanceTask({
          id: selectedTask.id,
          status: "completed",
          completedDate: new Date().toISOString(),
          completionNotes,
        })
      );
      handleCloseCompleteDialog();
    }
  };

  // Get status chip color
  const getStatusColor = (status) => {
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

  // Get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <CheckCircleIcon fontSize="small" />;
      case "overdue":
        return <ErrorIcon fontSize="small" />;
      case "in-progress":
        return <InfoIcon fontSize="small" />;
      case "scheduled":
        return <ScheduleIcon fontSize="small" />;
      default:
        return null;
    }
  };

  // Get priority chip color
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "error";
      case "medium":
        return "warning";
      case "low":
        return "success";
      default:
        return "default";
    }
  };

  // Filter tasks based on tab and search/filters
  const filterTasks = () => {
    if (!tasks) return [];

    return tasks
      .filter((task) => {
        // Tab filters
        if (tabValue === 1 && task.status !== "overdue") return false;
        if (tabValue === 2 && task.status !== "scheduled") return false;
        if (tabValue === 3 && task.status !== "in-progress") return false;
        if (tabValue === 4 && task.status !== "completed") return false;

        // Search term
        if (
          searchTerm &&
          !task.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
          !task.equipment.name.toLowerCase().includes(searchTerm.toLowerCase())
        ) {
          return false;
        }

        // Status filter
        if (
          filters.status.length > 0 &&
          !filters.status.includes(task.status)
        ) {
          return false;
        }

        // Priority filter
        if (
          filters.priority.length > 0 &&
          !filters.priority.includes(task.priority)
        ) {
          return false;
        }

        // Equipment filter
        if (
          filters.equipment.length > 0 &&
          !filters.equipment.includes(task.equipment.id)
        ) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        // Sort by date (most recent first)
        return new Date(b.scheduledDate) - new Date(a.scheduledDate);
      });
  };

  const filteredTasks = filterTasks();

  // Get unique equipment options for filter
  const equipmentOptions = tasks
    ? [...new Set(tasks.map((task) => task.equipment.id))].map((id) => {
        const equipment = tasks.find(
          (task) => task.equipment.id === id
        ).equipment;
        return { id, name: equipment.name };
      })
    : [];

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
          Maintenance Schedule
        </Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          component={RouterLink}
          to="/maintenance/log/new"
        >
          Schedule Maintenance
        </Button>
      </Box>

      {/* Tabs */}
      <Paper elevation={2} sx={{ borderRadius: 2 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          indicatorColor="primary"
          textColor="primary"
          variant="scrollable"
          scrollButtons="auto"
          sx={{ borderBottom: 1, borderColor: "divider" }}
        >
          <Tab label="All Tasks" />
          <Tab
            label={
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <span>Overdue</span>
                {tasks &&
                  tasks.filter((task) => task.status === "overdue").length >
                    0 && (
                    <Chip
                      size="small"
                      color="error"
                      label={
                        tasks.filter((task) => task.status === "overdue").length
                      }
                      sx={{ ml: 1 }}
                    />
                  )}
              </Box>
            }
          />
          <Tab label="Scheduled" />
          <Tab label="In Progress" />
          <Tab label="Completed" />
        </Tabs>

        {/* Search and Filter Bar */}
        <Box sx={{ p: 2, borderBottom: 1, borderColor: "divider" }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Search maintenance tasks..."
                value={searchTerm}
                onChange={handleSearchChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={6} md={2}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<FilterListIcon />}
                onClick={() => setFilterOpen(!filterOpen)}
              >
                Filter
              </Button>
            </Grid>
            <Grid item xs={6} md={2}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="View Date"
                  value={selectedDate}
                  onChange={(newDate) => setSelectedDate(newDate)}
                  renderInput={(params) => <TextField {...params} fullWidth />}
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} md={2}>
              <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                <IconButton
                  color={viewMode === "list" ? "primary" : "default"}
                  onClick={() => setViewMode("list")}
                >
                  <ViewListIcon />
                </IconButton>
                <IconButton
                  color={viewMode === "calendar" ? "primary" : "default"}
                  onClick={() => setViewMode("calendar")}
                >
                  <CalendarMonthIcon />
                </IconButton>
                <IconButton
                  color="default"
                  onClick={() => dispatch(fetchMaintenanceTasks())}
                  title="Refresh maintenance tasks"
                >
                  <RefreshIcon />
                </IconButton>
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Filter Panel */}
        {filterOpen && (
          <Box sx={{ p: 2, borderBottom: 1, borderColor: "divider" }}>
            <Typography variant="subtitle1" gutterBottom>
              Filters
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <Typography variant="subtitle2" gutterBottom>
                  Status
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {["scheduled", "in-progress", "completed", "overdue"].map(
                    (status) => (
                      <Chip
                        key={status}
                        label={status.charAt(0).toUpperCase() + status.slice(1)}
                        color={
                          filters.status.includes(status)
                            ? getStatusColor(status)
                            : "default"
                        }
                        onClick={() => handleFilterChange("status", status)}
                        variant={
                          filters.status.includes(status)
                            ? "filled"
                            : "outlined"
                        }
                      />
                    )
                  )}
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="subtitle2" gutterBottom>
                  Priority
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {["high", "medium", "low"].map((priority) => (
                    <Chip
                      key={priority}
                      label={
                        priority.charAt(0).toUpperCase() + priority.slice(1)
                      }
                      color={
                        filters.priority.includes(priority)
                          ? getPriorityColor(priority)
                          : "default"
                      }
                      onClick={() => handleFilterChange("priority", priority)}
                      variant={
                        filters.priority.includes(priority)
                          ? "filled"
                          : "outlined"
                      }
                    />
                  ))}
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="subtitle2" gutterBottom>
                  Equipment
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {equipmentOptions.map((equipment) => (
                    <Chip
                      key={equipment.id}
                      label={equipment.name}
                      onClick={() =>
                        handleFilterChange("equipment", equipment.id)
                      }
                      variant={
                        filters.equipment.includes(equipment.id)
                          ? "filled"
                          : "outlined"
                      }
                      color={
                        filters.equipment.includes(equipment.id)
                          ? "primary"
                          : "default"
                      }
                    />
                  ))}
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 2, display: "flex", justifyContent: "flex-end" }}>
              <Button onClick={clearFilters} sx={{ mr: 1 }}>
                Clear All
              </Button>
              <Button
                variant="contained"
                color="primary"
                onClick={() => setFilterOpen(false)}
              >
                Apply Filters
              </Button>
            </Box>
          </Box>
        )}

        {/* Active filters display */}
        {(filters.status.length > 0 ||
          filters.priority.length > 0 ||
          filters.equipment.length > 0 ||
          searchTerm) && (
          <Box
            sx={{
              px: 2,
              py: 1,
              borderBottom: 1,
              borderColor: "divider",
              display: "flex",
              flexWrap: "wrap",
              gap: 1,
            }}
          >
            <Typography
              variant="body2"
              sx={{ mr: 1, display: "flex", alignItems: "center" }}
            >
              Active Filters:
            </Typography>

            {searchTerm && (
              <Chip
                label={`Search: ${searchTerm}`}
                onDelete={() => setSearchTerm("")}
                size="small"
              />
            )}

            {filters.status.map((status) => (
              <Chip
                key={`status-${status}`}
                label={`Status: ${
                  status.charAt(0).toUpperCase() + status.slice(1)
                }`}
                onDelete={() => handleFilterChange("status", status)}
                size="small"
                color={getStatusColor(status)}
              />
            ))}

            {filters.priority.map((priority) => (
              <Chip
                key={`priority-${priority}`}
                label={`Priority: ${
                  priority.charAt(0).toUpperCase() + priority.slice(1)
                }`}
                onDelete={() => handleFilterChange("priority", priority)}
                size="small"
                color={getPriorityColor(priority)}
              />
            ))}

            {filters.equipment.map((equipmentId) => {
              const equipment = equipmentOptions.find(
                (e) => e.id === equipmentId
              );
              return (
                <Chip
                  key={`equipment-${equipmentId}`}
                  label={`Equipment: ${
                    equipment ? equipment.name : equipmentId
                  }`}
                  onDelete={() => handleFilterChange("equipment", equipmentId)}
                  size="small"
                  color="primary"
                />
              );
            })}

            <Chip
              label="Clear All"
              onDelete={clearFilters}
              size="small"
              variant="outlined"
            />
          </Box>
        )}

        {/* Tab Panels */}
        <TabPanel value={tabValue} index={0}>
          {renderMaintenanceContent()}
        </TabPanel>
        <TabPanel value={tabValue} index={1}>
          {renderMaintenanceContent()}
        </TabPanel>
        <TabPanel value={tabValue} index={2}>
          {renderMaintenanceContent()}
        </TabPanel>
        <TabPanel value={tabValue} index={3}>
          {renderMaintenanceContent()}
        </TabPanel>
        <TabPanel value={tabValue} index={4}>
          {renderMaintenanceContent()}
        </TabPanel>
      </Paper>

      {/* Complete Task Dialog */}
      <Dialog
        open={completeDialogOpen}
        onClose={handleCloseCompleteDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Complete Maintenance Task</DialogTitle>
        <DialogContent>
          <Typography variant="subtitle1" gutterBottom>
            {selectedTask?.title}
          </Typography>
          <Typography variant="body2" color="textSecondary" gutterBottom>
            Equipment: {selectedTask?.equipment.name}
          </Typography>
          <Divider sx={{ my: 2 }} />
          <TextField
            autoFocus
            margin="dense"
            label="Completion Notes"
            fullWidth
            multiline
            rows={4}
            value={completionNotes}
            onChange={(e) => setCompletionNotes(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseCompleteDialog}>Cancel</Button>
          <Button
            onClick={handleCompleteTask}
            color="primary"
            variant="contained"
          >
            Complete Task
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );

  // Render maintenance content based on view mode
  function renderMaintenanceContent() {
    // Loading state
    if (loading) {
      return (
        <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
          <CircularProgress />
        </Box>
      );
    }

    // Error state
    if (error) {
      return (
        <Box sx={{ p: 3, my: 2, textAlign: "center" }}>
          <Typography color="error" variant="h6">
            Error: {error}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => dispatch(fetchMaintenanceTasks())}
            startIcon={<RefreshIcon />}
            sx={{ mt: 2 }}
          >
            Retry
          </Button>
        </Box>
      );
    }

    // Empty state
    if (filteredTasks.length === 0) {
      return (
        <Box sx={{ p: 4, my: 2, textAlign: "center" }}>
          <Typography variant="h6">No maintenance tasks found</Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
            {searchTerm || Object.values(filters).some((f) => f.length > 0)
              ? "Try adjusting your search or filters"
              : "Schedule your first maintenance task to get started"}
          </Typography>
          {!(
            searchTerm || Object.values(filters).some((f) => f.length > 0)
          ) && (
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              component={RouterLink}
              to="/maintenance/log/new"
              sx={{ mt: 2 }}
            >
              Schedule Maintenance
            </Button>
          )}
        </Box>
      );
    }

    // List view
    if (viewMode === "list") {
      return (
        <Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Status</TableCell>
                  <TableCell>Title</TableCell>
                  <TableCell>Equipment</TableCell>
                  <TableCell>Scheduled Date</TableCell>
                  <TableCell>Priority</TableCell>
                  <TableCell>Assigned To</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredTasks
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((task) => (
                    <TableRow
                      key={task.id}
                      sx={{
                        "&:last-child td, &:last-child th": { border: 0 },
                        bgcolor:
                          task.status === "overdue"
                            ? "error.lighter"
                            : "inherit",
                      }}
                    >
                      <TableCell>
                        <Tooltip
                          title={
                            task.status.charAt(0).toUpperCase() +
                            task.status.slice(1)
                          }
                        >
                          <Chip
                            icon={getStatusIcon(task.status)}
                            label={
                              task.status.charAt(0).toUpperCase() +
                              task.status.slice(1)
                            }
                            color={getStatusColor(task.status)}
                            size="small"
                          />
                        </Tooltip>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight="medium">
                          {task.title}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          {task.description.substring(0, 60)}
                          {task.description.length > 60 ? "..." : ""}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {task.equipment.name}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          {task.equipment.location}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        {format(new Date(task.scheduledDate), "MMM d, yyyy")}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={
                            task.priority.charAt(0).toUpperCase() +
                            task.priority.slice(1)
                          }
                          color={getPriorityColor(task.priority)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>{task.assignedTo}</TableCell>
                      <TableCell>
                        <Box sx={{ display: "flex" }}>
                          {task.status !== "completed" && (
                            <Tooltip title="Complete Task">
                              <IconButton
                                size="small"
                                color="success"
                                onClick={() => handleOpenCompleteDialog(task)}
                              >
                                <CheckCircleIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          )}
                          <Tooltip title="Edit Task">
                            <IconButton
                              size="small"
                              color="primary"
                              component={RouterLink}
                              to={`/maintenance/log/${task.id}`}
                            >
                              <EditIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete Task">
                            <IconButton size="small" color="error">
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredTasks.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Box>
      );
    }

    // Calendar view
    return (
      <Box sx={{ p: 2 }}>
        <Typography variant="subtitle1" gutterBottom>
          Calendar view is not implemented in this demo.
        </Typography>
        <Button
          variant="outlined"
          startIcon={<ViewListIcon />}
          onClick={() => setViewMode("list")}
        >
          Switch to List View
        </Button>
      </Box>
    );
  }
};

export default MaintenanceSchedulePage;
