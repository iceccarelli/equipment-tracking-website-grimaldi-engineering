import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Tabs,
  Tab,
  TextField,
  InputAdornment,
  IconButton,
  Menu,
  MenuItem,
  Chip,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  FormControl,
  InputLabel,
  Select,
  Link,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useThemeContext } from "../../contexts/ThemeContext";
import {
  Search as SearchIcon,
  FilterList as FilterListIcon,
  Sort as SortIcon,
  History as HistoryIcon,
  Build as BuildIcon,
  CheckCircle as CheckCircleIcon,
  DateRange as DateRangeIcon,
} from "@mui/icons-material";

const MaintenanceHistoryPage = () => {
  const { theme } = useThemeContext();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const [sortAnchorEl, setSortAnchorEl] = useState(null);
  const [activeFilters, setActiveFilters] = useState([]);
  const [sortBy, setSortBy] = useState("date-desc");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [dateRange, setDateRange] = useState("all");

  // Mock data for maintenance history
  const allMaintenanceRecords = [
    {
      id: 1,
      equipment: "Forklift #F-2023-01",
      equipmentId: 101,
      type: "Routine Inspection",
      completedDate: "2023-03-15",
      technician: "John Smith",
      duration: "1.5 hours",
      cost: "$320",
      parts: ["Air filter", "Oil filter"],
      notes:
        "All systems functioning normally. Replaced air filter and oil filter as preventive maintenance.",
    },
    {
      id: 2,
      equipment: "Generator #G-2022-05",
      equipmentId: 102,
      type: "Repair",
      completedDate: "2023-03-10",
      technician: "Mike Williams",
      duration: "4 hours",
      cost: "$750",
      parts: ["Voltage regulator", "Wiring harness"],
      notes:
        "Replaced faulty voltage regulator and damaged wiring harness. Tested under load for 30 minutes.",
    },
    {
      id: 3,
      equipment: "HVAC System #HVAC-2020-03",
      equipmentId: 103,
      type: "Filter Replacement",
      completedDate: "2023-03-05",
      technician: "Sarah Johnson",
      duration: "45 minutes",
      cost: "$120",
      parts: ["HEPA filters (3)"],
      notes: "Replaced all air filters and cleaned air intake vents.",
    },
    {
      id: 4,
      equipment: "Drill Press #DP-2021-12",
      equipmentId: 104,
      type: "Calibration",
      completedDate: "2023-02-28",
      technician: "John Smith",
      duration: "2 hours",
      cost: "$280",
      parts: [],
      notes:
        "Calibrated according to manufacturer specifications. Adjusted alignment and verified accuracy.",
    },
    {
      id: 5,
      equipment: "Conveyor Belt #CB-2019-08",
      equipmentId: 105,
      type: "Belt Replacement",
      completedDate: "2023-02-20",
      technician: "Mike Williams",
      duration: "3 hours",
      cost: "$650",
      parts: ["Conveyor belt", "Drive roller"],
      notes:
        "Replaced worn conveyor belt and damaged drive roller. Adjusted tension and alignment.",
    },
    {
      id: 6,
      equipment: "CNC Machine #CNC-2022-02",
      equipmentId: 106,
      type: "Software Update",
      completedDate: "2023-02-15",
      technician: "Sarah Johnson",
      duration: "2.5 hours",
      cost: "$0",
      parts: [],
      notes:
        "Updated firmware to version 3.1.5. Performed test cuts to verify operation.",
    },
    {
      id: 7,
      equipment: "Forklift #F-2023-02",
      equipmentId: 107,
      type: "Battery Replacement",
      completedDate: "2023-02-10",
      technician: "John Smith",
      duration: "1 hour",
      cost: "$420",
      parts: ["Battery"],
      notes: "Replaced battery and tested charging system.",
    },
    {
      id: 8,
      equipment: "Packaging Machine #PM-2021-05",
      equipmentId: 108,
      type: "Lubrication",
      completedDate: "2023-02-05",
      technician: "Mike Williams",
      duration: "1 hour",
      cost: "$120",
      parts: ["Food-grade lubricant"],
      notes:
        "Applied food-grade lubricant to all moving parts. Cleaned excess lubricant.",
    },
    {
      id: 9,
      equipment: "Forklift #F-2023-01",
      equipmentId: 101,
      type: "Tire Replacement",
      completedDate: "2023-01-25",
      technician: "John Smith",
      duration: "2 hours",
      cost: "$580",
      parts: ["Front tires (2)"],
      notes: "Replaced worn front tires. Checked alignment and pressure.",
    },
    {
      id: 10,
      equipment: "HVAC System #HVAC-2020-03",
      equipmentId: 103,
      type: "Refrigerant Check",
      completedDate: "2023-01-20",
      technician: "Sarah Johnson",
      duration: "1 hour",
      cost: "$150",
      parts: [],
      notes:
        "Checked refrigerant levels and system pressure. All within normal range.",
    },
  ];

  // Filter maintenance records based on search query, active filters, and date range
  const getFilteredRecords = () => {
    let filtered = [...allMaintenanceRecords];

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (record) =>
          record.equipment.toLowerCase().includes(query) ||
          record.type.toLowerCase().includes(query) ||
          record.technician.toLowerCase().includes(query) ||
          record.notes.toLowerCase().includes(query)
      );
    }

    // Apply active filters (maintenance types)
    if (activeFilters.length > 0) {
      filtered = filtered.filter((record) =>
        activeFilters.includes(record.type)
      );
    }

    // Apply date range filter
    if (dateRange !== "all") {
      const now = new Date();
      const cutoffDate = new Date();

      if (dateRange === "last-30") {
        cutoffDate.setDate(now.getDate() - 30);
      } else if (dateRange === "last-90") {
        cutoffDate.setDate(now.getDate() - 90);
      } else if (dateRange === "last-180") {
        cutoffDate.setDate(now.getDate() - 180);
      } else if (dateRange === "last-365") {
        cutoffDate.setDate(now.getDate() - 365);
      }

      filtered = filtered.filter(
        (record) => new Date(record.completedDate) >= cutoffDate
      );
    }

    // Apply sorting
    if (sortBy === "date-desc") {
      filtered.sort(
        (a, b) => new Date(b.completedDate) - new Date(a.completedDate)
      );
    } else if (sortBy === "date-asc") {
      filtered.sort(
        (a, b) => new Date(a.completedDate) - new Date(b.completedDate)
      );
    } else if (sortBy === "cost-high") {
      filtered.sort(
        (a, b) =>
          parseFloat(b.cost.replace("$", "")) -
          parseFloat(a.cost.replace("$", ""))
      );
    } else if (sortBy === "cost-low") {
      filtered.sort(
        (a, b) =>
          parseFloat(a.cost.replace("$", "")) -
          parseFloat(b.cost.replace("$", ""))
      );
    } else if (sortBy === "equipment") {
      filtered.sort((a, b) => a.equipment.localeCompare(b.equipment));
    }

    return filtered;
  };

  const filteredRecords = getFilteredRecords();

  // Get unique maintenance types for filter menu
  const maintenanceTypes = [
    ...new Set(allMaintenanceRecords.map((record) => record.type)),
  ];

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleFilterClick = (event) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setFilterAnchorEl(null);
  };

  const handleSortClick = (event) => {
    setSortAnchorEl(event.currentTarget);
  };

  const handleSortClose = () => {
    setSortAnchorEl(null);
  };

  const handleFilterToggle = (filter) => {
    if (activeFilters.includes(filter)) {
      setActiveFilters(activeFilters.filter((f) => f !== filter));
    } else {
      setActiveFilters([...activeFilters, filter]);
    }
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
    handleSortClose();
  };

  const handleFilterClear = () => {
    setActiveFilters([]);
    handleFilterClose();
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleDateRangeChange = (event) => {
    setDateRange(event.target.value);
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
        <Typography variant="h4" component="h1">
          Maintenance History
        </Typography>

        <Button
          component={RouterLink}
          to="/maintenance"
          variant="outlined"
          startIcon={<BuildIcon />}
        >
          View Schedule
        </Button>
      </Box>

      {/* Filters and Search */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <TextField
            placeholder="Search maintenance history..."
            size="small"
            value={searchQuery}
            onChange={handleSearchChange}
            sx={{ minWidth: 250 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
          />

          <Button
            variant="outlined"
            startIcon={<FilterListIcon />}
            onClick={handleFilterClick}
            color={activeFilters.length > 0 ? "primary" : "inherit"}
          >
            Filter Types
          </Button>
          <Menu
            anchorEl={filterAnchorEl}
            open={Boolean(filterAnchorEl)}
            onClose={handleFilterClose}
          >
            {maintenanceTypes.map((type) => (
              <MenuItem key={type} onClick={() => handleFilterToggle(type)}>
                <Box
                  component="span"
                  sx={{
                    visibility: activeFilters.includes(type)
                      ? "visible"
                      : "hidden",
                    mr: 1,
                  }}
                >
                  ✓
                </Box>
                {type}
              </MenuItem>
            ))}
            <Divider />
            <MenuItem onClick={handleFilterClear}>Clear Filters</MenuItem>
          </Menu>

          <Button
            variant="outlined"
            startIcon={<SortIcon />}
            onClick={handleSortClick}
          >
            Sort
          </Button>
          <Menu
            anchorEl={sortAnchorEl}
            open={Boolean(sortAnchorEl)}
            onClose={handleSortClose}
          >
            <MenuItem onClick={() => handleSortChange("date-desc")}>
              <Box
                component="span"
                sx={{
                  visibility: sortBy === "date-desc" ? "visible" : "hidden",
                  mr: 1,
                }}
              >
                ✓
              </Box>
              Date (Newest First)
            </MenuItem>
            <MenuItem onClick={() => handleSortChange("date-asc")}>
              <Box
                component="span"
                sx={{
                  visibility: sortBy === "date-asc" ? "visible" : "hidden",
                  mr: 1,
                }}
              >
                ✓
              </Box>
              Date (Oldest First)
            </MenuItem>
            <MenuItem onClick={() => handleSortChange("cost-high")}>
              <Box
                component="span"
                sx={{
                  visibility: sortBy === "cost-high" ? "visible" : "hidden",
                  mr: 1,
                }}
              >
                ✓
              </Box>
              Cost (Highest First)
            </MenuItem>
            <MenuItem onClick={() => handleSortChange("cost-low")}>
              <Box
                component="span"
                sx={{
                  visibility: sortBy === "cost-low" ? "visible" : "hidden",
                  mr: 1,
                }}
              >
                ✓
              </Box>
              Cost (Lowest First)
            </MenuItem>
            <MenuItem onClick={() => handleSortChange("equipment")}>
              <Box
                component="span"
                sx={{
                  visibility: sortBy === "equipment" ? "visible" : "hidden",
                  mr: 1,
                }}
              >
                ✓
              </Box>
              Equipment Name
            </MenuItem>
          </Menu>
        </Box>

        <FormControl sx={{ minWidth: 150 }}>
          <InputLabel>Date Range</InputLabel>
          <Select
            value={dateRange}
            label="Date Range"
            onChange={handleDateRangeChange}
            size="small"
            startAdornment={
              <InputAdornment position="start">
                <DateRangeIcon fontSize="small" />
              </InputAdornment>
            }
          >
            <MenuItem value="all">All Time</MenuItem>
            <MenuItem value="last-30">Last 30 Days</MenuItem>
            <MenuItem value="last-90">Last 90 Days</MenuItem>
            <MenuItem value="last-180">Last 6 Months</MenuItem>
            <MenuItem value="last-365">Last Year</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
          {activeFilters.map((filter) => (
            <Chip
              key={filter}
              label={filter}
              onDelete={() => handleFilterToggle(filter)}
              size="small"
            />
          ))}
          <Chip
            label="Clear All"
            onClick={handleFilterClear}
            size="small"
            variant="outlined"
          />
        </Box>
      )}

      {/* Maintenance History Table */}
      <Paper elevation={2} sx={{ borderRadius: 2 }}>
        <TableContainer>
          <Table sx={{ minWidth: 650 }}>
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell>
                <TableCell>Equipment</TableCell>
                <TableCell>Maintenance Type</TableCell>
                <TableCell>Technician</TableCell>
                <TableCell>Duration</TableCell>
                <TableCell>Cost</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredRecords
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((record) => (
                  <TableRow
                    key={record.id}
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    <TableCell>{record.completedDate}</TableCell>
                    <TableCell component="th" scope="row">
                      <Link
                        component={RouterLink}
                        to={`/equipment/${record.equipmentId}`}
                        underline="hover"
                        color="inherit"
                      >
                        {record.equipment}
                      </Link>
                    </TableCell>
                    <TableCell>{record.type}</TableCell>
                    <TableCell>{record.technician}</TableCell>
                    <TableCell>{record.duration}</TableCell>
                    <TableCell>{record.cost}</TableCell>
                    <TableCell>
                      <Button
                        variant="outlined"
                        size="small"
                        component={RouterLink}
                        to={`/maintenance/log/${record.id}/view`}
                        startIcon={<HistoryIcon />}
                      >
                        Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}

              {filteredRecords.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 3 }}>
                    <Typography variant="body1" color="text.secondary">
                      No maintenance records found
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 2 }}
                    >
                      {searchQuery || activeFilters.length > 0
                        ? "Try adjusting your search or filters"
                        : "Log maintenance activities to build history"}
                    </Typography>
                    {!searchQuery && activeFilters.length === 0 && (
                      <Button
                        component={RouterLink}
                        to="/maintenance/log/new"
                        variant="contained"
                        startIcon={<BuildIcon />}
                      >
                        Log Maintenance
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredRecords.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>

      {/* Summary Stats */}
      <Grid container spacing={3} sx={{ mt: 3 }}>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>
              Total Maintenance Cost
            </Typography>
            <Typography variant="h3" color="primary" fontWeight="bold">
              $
              {filteredRecords
                .reduce(
                  (sum, record) =>
                    sum + parseFloat(record.cost.replace("$", "")),
                  0
                )
                .toLocaleString()}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Based on {filteredRecords.length} maintenance records
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>
              Total Maintenance Hours
            </Typography>
            <Typography variant="h3" color="secondary" fontWeight="bold">
              {filteredRecords
                .reduce((sum, record) => {
                  const hours = parseFloat(record.duration.split(" ")[0]);
                  return sum + hours;
                }, 0)
                .toFixed(1)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Across all maintenance activities
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>
              Most Common Maintenance
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <CheckCircleIcon color="success" sx={{ mr: 1, fontSize: 32 }} />
              <Typography variant="h5" fontWeight="medium">
                {(() => {
                  const typeCounts = {};
                  filteredRecords.forEach((record) => {
                    typeCounts[record.type] =
                      (typeCounts[record.type] || 0) + 1;
                  });

                  let mostCommonType = "";
                  let highestCount = 0;

                  Object.entries(typeCounts).forEach(([type, count]) => {
                    if (count > highestCount) {
                      mostCommonType = type;
                      highestCount = count;
                    }
                  });

                  return mostCommonType || "None";
                })()}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Based on frequency of maintenance types
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default MaintenanceHistoryPage;
