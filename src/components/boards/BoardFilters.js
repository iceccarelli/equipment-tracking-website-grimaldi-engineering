import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  IconButton,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Paper,
  Chip,
  Divider,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Tooltip,
  useTheme
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  FilterList as FilterListIcon,
  Sort as SortIcon,
  ViewModule as ViewModuleIcon,
  ViewList as ViewListIcon,
  Search as SearchIcon,
  Clear as ClearIcon,
  Label as LabelIcon,
  Person as PersonIcon,
  CalendarToday as CalendarTodayIcon,
  Share as ShareIcon
} from '@mui/icons-material';
import { format } from 'date-fns';

const BoardFilters = ({ 
  filters, 
  onFilterChange, 
  onClearFilters,
  boardTypes = [],
  collaborators = []
}) => {
  const theme = useTheme();
  const [filterMenuAnchorEl, setFilterMenuAnchorEl] = useState(null);
  const [sortMenuAnchorEl, setSortMenuAnchorEl] = useState(null);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [localFilters, setLocalFilters] = useState(filters);
  
  // Update local filters when props change
  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);
  
  // Handle filter menu open
  const handleFilterMenuOpen = (event) => {
    setFilterMenuAnchorEl(event.currentTarget);
  };
  
  // Handle filter menu close
  const handleFilterMenuClose = () => {
    setFilterMenuAnchorEl(null);
  };
  
  // Handle sort menu open
  const handleSortMenuOpen = (event) => {
    setSortMenuAnchorEl(event.currentTarget);
  };
  
  // Handle sort menu close
  const handleSortMenuClose = () => {
    setSortMenuAnchorEl(null);
  };
  
  // Handle filter dialog open
  const handleFilterDialogOpen = () => {
    setFilterDialogOpen(true);
    handleFilterMenuClose();
  };
  
  // Handle filter dialog close
  const handleFilterDialogClose = () => {
    setFilterDialogOpen(false);
  };
  
  // Handle filter change
  const handleFilterChange = (name, value) => {
    const newFilters = {
      ...localFilters,
      [name]: value
    };
    setLocalFilters(newFilters);
  };
  
  // Handle apply filters
  const handleApplyFilters = () => {
    onFilterChange(localFilters);
    handleFilterDialogClose();
  };
  
  // Handle clear filters
  const handleClearFilters = () => {
    const clearedFilters = {
      search: '',
      type: '',
      collaborator: '',
      dateRange: 'all',
      sortBy: 'updatedAt',
      sortOrder: 'desc',
      view: 'grid'
    };
    setLocalFilters(clearedFilters);
    onClearFilters(clearedFilters);
    handleFilterDialogClose();
  };
  
  // Handle sort selection
  const handleSortSelection = (sortBy, sortOrder) => {
    const newFilters = {
      ...localFilters,
      sortBy,
      sortOrder
    };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
    handleSortMenuClose();
  };
  
  // Handle view change
  const handleViewChange = (view) => {
    const newFilters = {
      ...localFilters,
      view
    };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };
  
  // Get sort label
  const getSortLabel = () => {
    const { sortBy, sortOrder } = localFilters;
    let label = '';
    
    switch (sortBy) {
      case 'name':
        label = 'Name';
        break;
      case 'createdAt':
        label = 'Created Date';
        break;
      case 'updatedAt':
        label = 'Updated Date';
        break;
      case 'type':
        label = 'Type';
        break;
      default:
        label = 'Updated Date';
    }
    
    return `${label} (${sortOrder === 'asc' ? 'A-Z' : 'Z-A'})`;
  };
  
  // Date range options
  const dateRangeOptions = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'year', label: 'This Year' }
  ];
  
  // Check if filters are active
  const hasActiveFilters = 
    localFilters.search || 
    localFilters.type || 
    localFilters.collaborator || 
    localFilters.dateRange !== 'all';
  
  return (
    <Box sx={{ mb: 3 }}>
      <Paper sx={{ p: 2 }}>
        <Grid container spacing={2} alignItems="center">
          {/* Search */}
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              placeholder="Search boards..."
              value={localFilters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              InputProps={{
                startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />,
                endAdornment: localFilters.search ? (
                  <IconButton 
                    size="small" 
                    onClick={() => handleFilterChange('search', '')}
                  >
                    <ClearIcon fontSize="small" />
                  </IconButton>
                ) : null
              }}
              size="small"
            />
          </Grid>
          
          {/* Filter Button */}
          <Grid item>
            <Button
              variant="outlined"
              startIcon={<FilterListIcon />}
              onClick={handleFilterMenuOpen}
              color={hasActiveFilters ? 'primary' : 'inherit'}
            >
              Filter
              {hasActiveFilters && (
                <Chip 
                  label={Object.values(localFilters).filter(v => v && v !== 'all' && v !== 'grid' && v !== 'list' && v !== 'updatedAt' && v !== 'desc').length} 
                  size="small" 
                  color="primary"
                  sx={{ ml: 1 }}
                />
              )}
            </Button>
            
            {/* Filter Menu */}
            <Menu
              anchorEl={filterMenuAnchorEl}
              open={Boolean(filterMenuAnchorEl)}
              onClose={handleFilterMenuClose}
            >
              <MenuItem onClick={handleFilterDialogOpen}>
                <ListItemIcon>
                  <FilterListIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>Advanced Filters</ListItemText>
              </MenuItem>
              
              <Divider />
              
              <MenuItem onClick={handleClearFilters} disabled={!hasActiveFilters}>
                <ListItemIcon>
                  <ClearIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>Clear Filters</ListItemText>
              </MenuItem>
            </Menu>
          </Grid>
          
          {/* Sort Button */}
          <Grid item>
            <Button
              variant="outlined"
              startIcon={<SortIcon />}
              onClick={handleSortMenuOpen}
            >
              {getSortLabel()}
            </Button>
            
            {/* Sort Menu */}
            <Menu
              anchorEl={sortMenuAnchorEl}
              open={Boolean(sortMenuAnchorEl)}
              onClose={handleSortMenuClose}
            >
              <MenuItem onClick={() => handleSortSelection('name', 'asc')}>
                <ListItemText>Name (A-Z)</ListItemText>
              </MenuItem>
              <MenuItem onClick={() => handleSortSelection('name', 'desc')}>
                <ListItemText>Name (Z-A)</ListItemText>
              </MenuItem>
              <Divider />
              <MenuItem onClick={() => handleSortSelection('updatedAt', 'desc')}>
                <ListItemText>Recently Updated</ListItemText>
              </MenuItem>
              <MenuItem onClick={() => handleSortSelection('updatedAt', 'asc')}>
                <ListItemText>Oldest Updated</ListItemText>
              </MenuItem>
              <Divider />
              <MenuItem onClick={() => handleSortSelection('createdAt', 'desc')}>
                <ListItemText>Recently Created</ListItemText>
              </MenuItem>
              <MenuItem onClick={() => handleSortSelection('createdAt', 'asc')}>
                <ListItemText>Oldest Created</ListItemText>
              </MenuItem>
              <Divider />
              <MenuItem onClick={() => handleSortSelection('type', 'asc')}>
                <ListItemText>Type (A-Z)</ListItemText>
              </MenuItem>
              <MenuItem onClick={() => handleSortSelection('type', 'desc')}>
                <ListItemText>Type (Z-A)</ListItemText>
              </MenuItem>
            </Menu>
          </Grid>
          
          {/* View Toggle */}
          <Grid item>
            <Box sx={{ display: 'flex', border: `1px solid ${theme.palette.divider}`, borderRadius: 1 }}>
              <Tooltip title="Grid View">
                <IconButton 
                  color={localFilters.view === 'grid' ? 'primary' : 'default'}
                  onClick={() => handleViewChange('grid')}
                >
                  <ViewModuleIcon />
                </IconButton>
              </Tooltip>
              <Tooltip title="List View">
                <IconButton 
                  color={localFilters.view === 'list' ? 'primary' : 'default'}
                  onClick={() => handleViewChange('list')}
                >
                  <ViewListIcon />
                </IconButton>
              </Tooltip>
            </Box>
          </Grid>
          
          {/* Spacer */}
          <Grid item xs />
          
          {/* Active Filters Display */}
          {hasActiveFilters && (
            <Grid item>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {localFilters.type && (
                  <Chip 
                    icon={<LabelIcon />}
                    label={`Type: ${localFilters.type}`}
                    onDelete={() => handleFilterChange('type', '')}
                    size="small"
                  />
                )}
                
                {localFilters.collaborator && (
                  <Chip 
                    icon={<PersonIcon />}
                    label={`Collaborator: ${localFilters.collaborator}`}
                    onDelete={() => handleFilterChange('collaborator', '')}
                    size="small"
                  />
                )}
                
                {localFilters.dateRange !== 'all' && (
                  <Chip 
                    icon={<CalendarTodayIcon />}
                    label={`Date: ${dateRangeOptions.find(o => o.value === localFilters.dateRange)?.label}`}
                    onDelete={() => handleFilterChange('dateRange', 'all')}
                    size="small"
                  />
                )}
              </Box>
            </Grid>
          )}
        </Grid>
      </Paper>
      
      {/* Advanced Filter Dialog */}
      <Dialog
        open={filterDialogOpen}
        onClose={handleFilterDialogClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Advanced Filters</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 0.5 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Search"
                value={localFilters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                placeholder="Search by board name or description"
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Board Type"
                value={localFilters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
              >
                <MenuItem value="">All Types</MenuItem>
                {boardTypes.map((type) => (
                  <MenuItem key={type.value} value={type.value}>
                    {type.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Date Range"
                value={localFilters.dateRange}
                onChange={(e) => handleFilterChange('dateRange', e.target.value)}
              >
                {dateRangeOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                select
                label="Collaborator"
                value={localFilters.collaborator}
                onChange={(e) => handleFilterChange('collaborator', e.target.value)}
              >
                <MenuItem value="">All Collaborators</MenuItem>
                {collaborators.map((user) => (
                  <MenuItem key={user.id} value={user.id}>
                    {user.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClearFilters} color="inherit">
            Clear Filters
          </Button>
          <Button onClick={handleFilterDialogClose} color="inherit">
            Cancel
          </Button>
          <Button onClick={handleApplyFilters} variant="contained">
            Apply Filters
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BoardFilters;
