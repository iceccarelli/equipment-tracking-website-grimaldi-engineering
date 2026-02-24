import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  Grid,
  TextField,
  InputAdornment,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Card,
  CardContent,
  IconButton,
  Divider,
  Chip,
  CircularProgress,
  Paper,
} from "@mui/material";
import {
  Search as SearchIcon,
  FilterList as FilterListIcon,
  Add as AddIcon,
  Sort as SortIcon,
  ViewList as ViewListIcon,
  ViewModule as ViewModuleIcon,
  Refresh as RefreshIcon,
} from "@mui/icons-material";
import EquipmentCard from "../../components/equipment/EquipmentCard";
import EquipmentFilter from "../../components/equipment/EquipmentFilter";
import { fetchEquipment } from "../../store/slices/equipmentSlice";
import { useThemeContext } from "../../contexts/ThemeContext";

const EquipmentListPage = () => {
  const dispatch = useDispatch();
  const { theme } = useThemeContext();

  // Get equipment data from Redux store
  const { items, loading, error } = useSelector((state) => state.equipment);
  console.log("Equipment items:", items);
  console.log("Loading state:", loading);

  // Log entire Redux state for debugging
  const entireState = useSelector((state) => state);
  console.log("Entire Redux state:", entireState);

  // Local state for UI
  const [searchTerm, setSearchTerm] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("name");
  const [filters, setFilters] = useState({
    status: [],
    category: [],
    location: [],
  });

  // Load equipment on component mount
  useEffect(() => {
    console.log("Dispatching fetchEquipment");
    dispatch(fetchEquipment());
  }, [dispatch]);

  // Handle filter changes
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setFilterOpen(false);
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Handle sort change
  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  // Filter and sort equipment
  const filteredEquipment = items
    ? items
        .filter((item) => {
          // Search term filter
          if (
            searchTerm &&
            !item.name.toLowerCase().includes(searchTerm.toLowerCase())
          ) {
            return false;
          }

          // Status filter
          if (
            filters.status.length > 0 &&
            !filters.status.includes(item.status)
          ) {
            return false;
          }

          // Category filter
          if (
            filters.category.length > 0 &&
            !filters.category.includes(item.category)
          ) {
            return false;
          }

          // Location filter
          if (
            filters.location.length > 0 &&
            !filters.location.includes(item.location)
          ) {
            return false;
          }

          return true;
        })
        .sort((a, b) => {
          switch (sortBy) {
            case "name":
              return a.name.localeCompare(b.name);
            case "status":
              return a.status.localeCompare(b.status);
            case "category":
              return a.category.localeCompare(b.category);
            case "lastMaintenance":
              return new Date(b.lastMaintenance) - new Date(a.lastMaintenance);
            default:
              return 0;
          }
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
          Equipment
        </Typography>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          component={RouterLink}
          to="/equipment/add"
        >
          Add Equipment
        </Button>
      </Box>

      {/* Search and Filter Bar */}
      <Paper elevation={2} sx={{ p: 2, mb: 3, borderRadius: 2 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              placeholder="Search equipment..."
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
            <FormControl fullWidth>
              <InputLabel id="sort-label">Sort By</InputLabel>
              <Select
                labelId="sort-label"
                value={sortBy}
                label="Sort By"
                onChange={handleSortChange}
                startAdornment={
                  <InputAdornment position="start">
                    <SortIcon />
                  </InputAdornment>
                }
              >
                <MenuItem value="name">Name</MenuItem>
                <MenuItem value="status">Status</MenuItem>
                <MenuItem value="category">Category</MenuItem>
                <MenuItem value="lastMaintenance">Last Maintenance</MenuItem>
              </Select>
            </FormControl>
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
                color={viewMode === "grid" ? "primary" : "default"}
                onClick={() => setViewMode("grid")}
              >
                <ViewModuleIcon />
              </IconButton>
              <IconButton
                color="default"
                onClick={() => dispatch(fetchEquipment())}
                title="Refresh equipment data"
              >
                <RefreshIcon />
              </IconButton>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Filter Panel */}
      {filterOpen && (
        <Paper elevation={2} sx={{ mb: 3, borderRadius: 2 }}>
          <CardContent>
            <EquipmentFilter
              filters={filters}
              onFilterChange={handleFilterChange}
              onClose={() => setFilterOpen(false)}
            />
          </CardContent>
        </Paper>
      )}

      {/* Active filters display */}
      {(filters.status.length > 0 ||
        filters.category.length > 0 ||
        filters.location.length > 0) && (
        <Box sx={{ mb: 3, display: "flex", flexWrap: "wrap", gap: 1 }}>
          <Typography
            variant="body2"
            sx={{ mr: 1, display: "flex", alignItems: "center" }}
          >
            Active Filters:
          </Typography>

          {filters.status.map((status) => (
            <Chip
              key={`status-${status}`}
              label={`Status: ${status}`}
              onDelete={() =>
                setFilters({
                  ...filters,
                  status: filters.status.filter((s) => s !== status),
                })
              }
              size="small"
            />
          ))}

          {filters.category.map((category) => (
            <Chip
              key={`category-${category}`}
              label={`Category: ${category}`}
              onDelete={() =>
                setFilters({
                  ...filters,
                  category: filters.category.filter((c) => c !== category),
                })
              }
              size="small"
            />
          ))}

          {filters.location.map((location) => (
            <Chip
              key={`location-${location}`}
              label={`Location: ${location}`}
              onDelete={() =>
                setFilters({
                  ...filters,
                  location: filters.location.filter((l) => l !== location),
                })
              }
              size="small"
            />
          ))}

          <Chip
            label="Clear All"
            onDelete={() =>
              setFilters({
                status: [],
                category: [],
                location: [],
              })
            }
            size="small"
            color="primary"
          />
        </Box>
      )}

      {/* Loading state */}
      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {/* Error state */}
      {error && (
        <Paper
          elevation={2}
          sx={{ p: 3, my: 4, borderRadius: 2, bgcolor: "error.light" }}
        >
          <Typography color="error" align="center" variant="h6">
            Error: {error}
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
            <Button
              variant="contained"
              color="primary"
              onClick={() => dispatch(fetchEquipment())}
              startIcon={<RefreshIcon />}
            >
              Retry
            </Button>
          </Box>
        </Paper>
      )}

      {/* Empty state */}
      {!loading && !error && filteredEquipment.length === 0 && (
        <Paper
          elevation={2}
          sx={{ p: 4, my: 4, textAlign: "center", borderRadius: 2 }}
        >
          <Typography variant="h6">No equipment found</Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
            {searchTerm || Object.values(filters).some((f) => f.length > 0)
              ? "Try adjusting your search or filters"
              : "Add your first equipment to get started"}
          </Typography>
          {!(
            searchTerm || Object.values(filters).some((f) => f.length > 0)
          ) && (
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              component={RouterLink}
              to="/equipment/add"
              sx={{ mt: 2 }}
            >
              Add Equipment
            </Button>
          )}
        </Paper>
      )}

      {/* Equipment list */}
      {!loading && !error && filteredEquipment.length > 0 && (
        <Grid container spacing={3}>
          {filteredEquipment.map((equipment) => (
            <Grid
              item
              xs={12}
              sm={viewMode === "grid" ? 6 : 12}
              md={viewMode === "grid" ? 4 : 12}
              key={equipment.id}
            >
              <EquipmentCard equipment={equipment} viewMode={viewMode} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default EquipmentListPage;
