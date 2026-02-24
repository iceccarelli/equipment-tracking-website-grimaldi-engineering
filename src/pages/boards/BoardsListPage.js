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
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useThemeContext } from "../../contexts/ThemeContext";
import {
  Add as AddIcon,
  Search as SearchIcon,
  FilterList as FilterListIcon,
  Sort as SortIcon,
  ViewModule as GridViewIcon,
  ViewList as ListViewIcon,
  MoreVert as MoreVertIcon,
} from "@mui/icons-material";

const BoardsListPage = () => {
  const { theme } = useThemeContext();
  const [tabValue, setTabValue] = useState(0);
  const [viewMode, setViewMode] = useState("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const [sortAnchorEl, setSortAnchorEl] = useState(null);
  const [activeFilters, setActiveFilters] = useState([]);
  const [sortBy, setSortBy] = useState("recent");

  // Mock data for boards
  const allBoards = [
    {
      id: 1,
      name: "Equipment Maintenance Schedule",
      type: "schedule",
      items: 12,
      createdBy: "John Smith",
      createdAt: "2023-03-15",
      updatedAt: "2023-04-01",
      color: "#4caf50",
    },
    {
      id: 2,
      name: "Warehouse Layout",
      type: "diagram",
      items: 8,
      createdBy: "Sarah Johnson",
      createdAt: "2023-02-20",
      updatedAt: "2023-03-25",
      color: "#2196f3",
    },
    {
      id: 3,
      name: "Safety Procedures",
      type: "document",
      items: 15,
      createdBy: "Mike Williams",
      createdAt: "2023-01-10",
      updatedAt: "2023-03-30",
      color: "#ff9800",
    },
    {
      id: 4,
      name: "Equipment Training Materials",
      type: "document",
      items: 7,
      createdBy: "John Smith",
      createdAt: "2023-03-05",
      updatedAt: "2023-03-20",
      color: "#9c27b0",
    },
    {
      id: 5,
      name: "Inventory Tracking",
      type: "spreadsheet",
      items: 24,
      createdBy: "Emily Davis",
      createdAt: "2023-02-15",
      updatedAt: "2023-04-02",
      color: "#f44336",
    },
    {
      id: 6,
      name: "Project Timeline",
      type: "schedule",
      items: 18,
      createdBy: "Sarah Johnson",
      createdAt: "2023-03-22",
      updatedAt: "2023-03-28",
      color: "#00bcd4",
    },
  ];

  // Filter boards based on tab, search query, and active filters
  const getFilteredBoards = () => {
    let filtered = [...allBoards];

    // Filter by tab
    if (tabValue === 1) {
      filtered = filtered.filter((board) => board.createdBy === "John Smith"); // My boards
    } else if (tabValue === 2) {
      filtered = filtered.filter((board) => board.createdBy !== "John Smith"); // Shared with me
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (board) =>
          board.name.toLowerCase().includes(query) ||
          board.type.toLowerCase().includes(query)
      );
    }

    // Apply active filters
    if (activeFilters.length > 0) {
      filtered = filtered.filter((board) => activeFilters.includes(board.type));
    }

    // Apply sorting
    if (sortBy === "recent") {
      filtered.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    } else if (sortBy === "oldest") {
      filtered.sort((a, b) => new Date(a.updatedAt) - new Date(b.updatedAt));
    } else if (sortBy === "name-asc") {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
      filtered.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "items") {
      filtered.sort((a, b) => b.items - a.items);
    }

    return filtered;
  };

  const filteredBoards = getFilteredBoards();

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleViewModeChange = (mode) => {
    setViewMode(mode);
  };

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

  const renderBoardCard = (board) => {
    return (
      <Grid
        item
        xs={12}
        sm={6}
        md={viewMode === "grid" ? 4 : 12}
        key={board.id}
      >
        <Paper
          elevation={2}
          sx={{
            p: 3,
            height: "100%",
            borderRadius: 2,
            borderLeft: `5px solid ${board.color}`,
            transition: "transform 0.2s",
            "&:hover": {
              transform: "translateY(-5px)",
            },
            display: "flex",
            flexDirection: viewMode === "grid" ? "column" : "row",
            alignItems: viewMode === "grid" ? "flex-start" : "center",
            justifyContent:
              viewMode === "grid" ? "flex-start" : "space-between",
          }}
        >
          <Box sx={{ flex: 1, width: viewMode === "grid" ? "100%" : "auto" }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: viewMode === "grid" ? 2 : 0,
              }}
            >
              <Typography
                variant={viewMode === "grid" ? "h6" : "subtitle1"}
                component="h2"
                fontWeight="bold"
                sx={{
                  mb: viewMode === "grid" ? 1 : 0,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  maxWidth: viewMode === "grid" ? "100%" : "200px",
                }}
              >
                {board.name}
              </Typography>

              {viewMode === "grid" && (
                <IconButton size="small">
                  <MoreVertIcon fontSize="small" />
                </IconButton>
              )}
            </Box>

            {viewMode === "grid" && (
              <>
                <Chip
                  label={board.type}
                  size="small"
                  sx={{ mb: 2, textTransform: "capitalize" }}
                />

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 1 }}
                >
                  {board.items} items
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 2 }}
                >
                  Updated {board.updatedAt}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mt: "auto",
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    By {board.createdBy}
                  </Typography>

                  <Button
                    component={RouterLink}
                    to={`/boards/${board.id}`}
                    variant="outlined"
                    size="small"
                  >
                    Open
                  </Button>
                </Box>
              </>
            )}
          </Box>

          {viewMode === "list" && (
            <>
              <Box sx={{ display: "flex", alignItems: "center", mx: 2 }}>
                <Chip
                  label={board.type}
                  size="small"
                  sx={{ mr: 2, textTransform: "capitalize" }}
                />
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mr: 2 }}
                >
                  {board.items} items
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Updated {board.updatedAt}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mr: 2 }}
                >
                  By {board.createdBy}
                </Typography>

                <Button
                  component={RouterLink}
                  to={`/boards/${board.id}`}
                  variant="outlined"
                  size="small"
                  sx={{ mr: 1 }}
                >
                  Open
                </Button>

                <IconButton size="small">
                  <MoreVertIcon fontSize="small" />
                </IconButton>
              </Box>
            </>
          )}
        </Paper>
      </Grid>
    );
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
          Boards
        </Typography>

        <Button
          component={RouterLink}
          to="/boards/add"
          variant="contained"
          startIcon={<AddIcon />}
        >
          Create Board
        </Button>
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          aria-label="board tabs"
        >
          <Tab label="All Boards" />
          <Tab label="My Boards" />
          <Tab label="Shared with Me" />
        </Tabs>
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
            placeholder="Search boards..."
            size="small"
            value={searchQuery}
            onChange={handleSearchChange}
            sx={{ minWidth: 200 }}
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
            Filter
          </Button>
          <Menu
            anchorEl={filterAnchorEl}
            open={Boolean(filterAnchorEl)}
            onClose={handleFilterClose}
          >
            <MenuItem onClick={() => handleFilterToggle("schedule")}>
              <Box
                component="span"
                sx={{
                  visibility: activeFilters.includes("schedule")
                    ? "visible"
                    : "hidden",
                  mr: 1,
                }}
              >
                ✓
              </Box>
              Schedule
            </MenuItem>
            <MenuItem onClick={() => handleFilterToggle("diagram")}>
              <Box
                component="span"
                sx={{
                  visibility: activeFilters.includes("diagram")
                    ? "visible"
                    : "hidden",
                  mr: 1,
                }}
              >
                ✓
              </Box>
              Diagram
            </MenuItem>
            <MenuItem onClick={() => handleFilterToggle("document")}>
              <Box
                component="span"
                sx={{
                  visibility: activeFilters.includes("document")
                    ? "visible"
                    : "hidden",
                  mr: 1,
                }}
              >
                ✓
              </Box>
              Document
            </MenuItem>
            <MenuItem onClick={() => handleFilterToggle("spreadsheet")}>
              <Box
                component="span"
                sx={{
                  visibility: activeFilters.includes("spreadsheet")
                    ? "visible"
                    : "hidden",
                  mr: 1,
                }}
              >
                ✓
              </Box>
              Spreadsheet
            </MenuItem>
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
            <MenuItem onClick={() => handleSortChange("recent")}>
              <Box
                component="span"
                sx={{
                  visibility: sortBy === "recent" ? "visible" : "hidden",
                  mr: 1,
                }}
              >
                ✓
              </Box>
              Recently Updated
            </MenuItem>
            <MenuItem onClick={() => handleSortChange("oldest")}>
              <Box
                component="span"
                sx={{
                  visibility: sortBy === "oldest" ? "visible" : "hidden",
                  mr: 1,
                }}
              >
                ✓
              </Box>
              Oldest First
            </MenuItem>
            <MenuItem onClick={() => handleSortChange("name-asc")}>
              <Box
                component="span"
                sx={{
                  visibility: sortBy === "name-asc" ? "visible" : "hidden",
                  mr: 1,
                }}
              >
                ✓
              </Box>
              Name (A-Z)
            </MenuItem>
            <MenuItem onClick={() => handleSortChange("name-desc")}>
              <Box
                component="span"
                sx={{
                  visibility: sortBy === "name-desc" ? "visible" : "hidden",
                  mr: 1,
                }}
              >
                ✓
              </Box>
              Name (Z-A)
            </MenuItem>
            <MenuItem onClick={() => handleSortChange("items")}>
              <Box
                component="span"
                sx={{
                  visibility: sortBy === "items" ? "visible" : "hidden",
                  mr: 1,
                }}
              >
                ✓
              </Box>
              Most Items
            </MenuItem>
          </Menu>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton
            color={viewMode === "grid" ? "primary" : "default"}
            onClick={() => handleViewModeChange("grid")}
          >
            <GridViewIcon />
          </IconButton>
          <IconButton
            color={viewMode === "list" ? "primary" : "default"}
            onClick={() => handleViewModeChange("list")}
          >
            <ListViewIcon />
          </IconButton>
        </Box>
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
              sx={{ textTransform: "capitalize" }}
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

      {/* Boards Grid/List */}
      {filteredBoards.length > 0 ? (
        <Grid container spacing={3}>
          {filteredBoards.map((board) => renderBoardCard(board))}
        </Grid>
      ) : (
        <Paper
          elevation={0}
          sx={{
            p: 5,
            textAlign: "center",
            bgcolor:
              theme.palette.mode === "dark"
                ? "rgba(255,255,255,0.05)"
                : "rgba(0,0,0,0.03)",
            borderRadius: 2,
          }}
        >
          <Typography variant="h6" gutterBottom>
            No boards found
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            {searchQuery
              ? "Try adjusting your search or filters"
              : "Create your first board to get started"}
          </Typography>
          {!searchQuery && (
            <Button
              component={RouterLink}
              to="/boards/add"
              variant="contained"
              startIcon={<AddIcon />}
            >
              Create Board
            </Button>
          )}
        </Paper>
      )}
    </Box>
  );
};

export default BoardsListPage;
