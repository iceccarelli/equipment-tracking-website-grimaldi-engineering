import React, { useState } from 'react';
import {
  Box,
  Paper,
  TextField,
  InputAdornment,
  IconButton,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Slider,
  Button,
  Grid,
  Collapse,
  Divider,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterListIcon,
  Clear as ClearIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon
} from '@mui/icons-material';

const EquipmentFilter = ({ onFilterChange, categories = [], locations = [] }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  // Filter state
  const [filters, setFilters] = useState({
    search: '',
    status: [],
    category: '',
    location: '',
    priceRange: [0, 50000],
    assignedTo: '',
    maintenanceStatus: ''
  });
  
  // UI state
  const [expanded, setExpanded] = useState(!isMobile);
  const [priceRange, setPriceRange] = useState([0, 50000]);
  
  // Status options
  const statusOptions = [
    { value: 'operational', label: 'Operational', color: 'success' },
    { value: 'maintenance', label: 'Maintenance', color: 'warning' },
    { value: 'repair', label: 'Repair', color: 'error' },
    { value: 'retired', label: 'Retired', color: 'default' }
  ];
  
  // Maintenance status options
  const maintenanceStatusOptions = [
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'due', label: 'Due Soon' },
    { value: 'overdue', label: 'Overdue' },
    { value: 'completed', label: 'Completed' },
    { value: 'none', label: 'No Schedule' }
  ];
  
  // Handle search input change
  const handleSearchChange = (event) => {
    const newFilters = {
      ...filters,
      search: event.target.value
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };
  
  // Handle status chip toggle
  const handleStatusToggle = (status) => {
    const newStatus = filters.status.includes(status)
      ? filters.status.filter(s => s !== status)
      : [...filters.status, status];
    
    const newFilters = {
      ...filters,
      status: newStatus
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };
  
  // Handle select input changes
  const handleSelectChange = (event) => {
    const { name, value } = event.target;
    const newFilters = {
      ...filters,
      [name]: value
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };
  
  // Handle price range change
  const handlePriceRangeChange = (event, newValue) => {
    setPriceRange(newValue);
  };
  
  const handlePriceRangeChangeCommitted = (event, newValue) => {
    const newFilters = {
      ...filters,
      priceRange: newValue
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };
  
  // Clear all filters
  const handleClearFilters = () => {
    const clearedFilters = {
      search: '',
      status: [],
      category: '',
      location: '',
      priceRange: [0, 50000],
      assignedTo: '',
      maintenanceStatus: ''
    };
    setFilters(clearedFilters);
    setPriceRange([0, 50000]);
    onFilterChange(clearedFilters);
  };
  
  // Toggle expanded state
  const toggleExpanded = () => {
    setExpanded(!expanded);
  };
  
  // Format price for display
  const formatPrice = (value) => {
    return `$${value.toLocaleString()}`;
  };
  
  return (
    <Paper sx={{ p: 2, mb: 3 }}>
      {/* Search and expand/collapse */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search equipment..."
          value={filters.search}
          onChange={handleSearchChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
            endAdornment: filters.search && (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  onClick={() => {
                    const newFilters = { ...filters, search: '' };
                    setFilters(newFilters);
                    onFilterChange(newFilters);
                  }}
                >
                  <ClearIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            )
          }}
          size="small"
        />
        
        <Button
          startIcon={<FilterListIcon />}
          endIcon={expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          onClick={toggleExpanded}
          sx={{ ml: 2, minWidth: 100, display: { xs: 'flex', md: 'none' } }}
        >
          Filters
        </Button>
      </Box>
      
      {/* Filter options */}
      <Collapse in={expanded}>
        <Box sx={{ mt: 2 }}>
          {/* Status filter */}
          <Typography variant="subtitle2" gutterBottom>
            Status
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
            {statusOptions.map((option) => (
              <Chip
                key={option.value}
                label={option.label}
                color={option.color}
                variant={filters.status.includes(option.value) ? "filled" : "outlined"}
                onClick={() => handleStatusToggle(option.value)}
                clickable
              />
            ))}
          </Box>
          
          <Grid container spacing={2}>
            {/* Category filter */}
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Category</InputLabel>
                <Select
                  name="category"
                  value={filters.category}
                  onChange={handleSelectChange}
                  label="Category"
                >
                  <MenuItem value="">All Categories</MenuItem>
                  {categories.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            
            {/* Location filter */}
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Location</InputLabel>
                <Select
                  name="location"
                  value={filters.location}
                  onChange={handleSelectChange}
                  label="Location"
                >
                  <MenuItem value="">All Locations</MenuItem>
                  {locations.map((location) => (
                    <MenuItem key={location} value={location}>
                      {location}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            
            {/* Assigned To filter */}
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Assigned To</InputLabel>
                <Select
                  name="assignedTo"
                  value={filters.assignedTo}
                  onChange={handleSelectChange}
                  label="Assigned To"
                >
                  <MenuItem value="">Anyone</MenuItem>
                  <MenuItem value="unassigned">Unassigned</MenuItem>
                  <MenuItem value="me">Assigned to Me</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            {/* Maintenance Status filter */}
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Maintenance</InputLabel>
                <Select
                  name="maintenanceStatus"
                  value={filters.maintenanceStatus}
                  onChange={handleSelectChange}
                  label="Maintenance"
                >
                  <MenuItem value="">All</MenuItem>
                  {maintenanceStatusOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
          
          {/* Price Range filter */}
          <Box sx={{ mt: 3, px: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Price Range
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography variant="body2" sx={{ minWidth: 60 }}>
                {formatPrice(priceRange[0])}
              </Typography>
              <Slider
                value={priceRange}
                onChange={handlePriceRangeChange}
                onChangeCommitted={handlePriceRangeChangeCommitted}
                valueLabelDisplay="auto"
                valueLabelFormat={formatPrice}
                min={0}
                max={50000}
                step={1000}
                sx={{ mx: 2 }}
              />
              <Typography variant="body2" sx={{ minWidth: 60 }}>
                {formatPrice(priceRange[1])}
              </Typography>
            </Box>
          </Box>
          
          <Divider sx={{ my: 2 }} />
          
          {/* Actions */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              variant="outlined"
              startIcon={<ClearIcon />}
              onClick={handleClearFilters}
              sx={{ mr: 1 }}
            >
              Clear Filters
            </Button>
            <Button
              variant="contained"
              startIcon={<FilterListIcon />}
              onClick={() => onFilterChange(filters)}
            >
              Apply Filters
            </Button>
          </Box>
        </Box>
      </Collapse>
    </Paper>
  );
};

export default EquipmentFilter;
