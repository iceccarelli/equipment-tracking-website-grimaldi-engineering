import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Paper,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Tooltip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Tabs,
  Tab,
  useTheme
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Close as CloseIcon,
  AttachMoney as AttachMoneyIcon,
  Build as BuildIcon,
  Receipt as ReceiptIcon,
  Description as DescriptionIcon,
  Image as ImageIcon,
  PictureAsPdf as PictureAsPdfIcon,
  Download as DownloadIcon,
  Print as PrintIcon,
  FilterList as FilterListIcon,
  Search as SearchIcon
} from '@mui/icons-material';
import { format } from 'date-fns';

const MaintenanceCostTracker = ({ 
  equipment = [], 
  maintenanceRecords = [],
  onGenerateReport
}) => {
  const theme = useTheme();
  const [tabValue, setTabValue] = useState(0);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [reportDialogOpen, setReportDialogOpen] = useState(false);
  const [reportType, setReportType] = useState('summary');
  const [reportDateRange, setReportDateRange] = useState('year');
  const [reportEquipmentId, setReportEquipmentId] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMenuAnchorEl, setFilterMenuAnchorEl] = useState(null);
  
  // Calculate cost metrics
  const costMetrics = React.useMemo(() => {
    // Filter records by search term if provided
    const filteredRecords = searchTerm 
      ? maintenanceRecords.filter(record => 
          record.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          getEquipmentById(record.equipmentId).name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          record.maintenanceType?.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : maintenanceRecords;
    
    // Calculate total costs
    const totalCost = filteredRecords.reduce((sum, record) => sum + (record.totalCost || 0), 0);
    const laborCost = filteredRecords.reduce((sum, record) => sum + (record.laborCost || 0), 0);
    const partsCost = filteredRecords.reduce((sum, record) => sum + (record.partsCost || 0), 0);
    
    // Calculate costs by equipment
    const costsByEquipment = {};
    filteredRecords.forEach(record => {
      const equipmentId = record.equipmentId;
      if (!costsByEquipment[equipmentId]) {
        costsByEquipment[equipmentId] = {
          equipmentId,
          equipmentName: getEquipmentById(equipmentId).name,
          totalCost: 0,
          recordCount: 0
        };
      }
      costsByEquipment[equipmentId].totalCost += (record.totalCost || 0);
      costsByEquipment[equipmentId].recordCount += 1;
    });
    
    // Calculate costs by maintenance type
    const costsByType = {};
    filteredRecords.forEach(record => {
      const type = record.maintenanceType || 'Unspecified';
      if (!costsByType[type]) {
        costsByType[type] = {
          type,
          totalCost: 0,
          recordCount: 0
        };
      }
      costsByType[type].totalCost += (record.totalCost || 0);
      costsByType[type].recordCount += 1;
    });
    
    // Calculate costs by month
    const costsByMonth = {};
    filteredRecords.forEach(record => {
      const date = new Date(record.completedAt || record.createdAt);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthLabel = format(date, 'MMM yyyy');
      
      if (!costsByMonth[monthKey]) {
        costsByMonth[monthKey] = {
          monthKey,
          monthLabel,
          totalCost: 0,
          recordCount: 0
        };
      }
      costsByMonth[monthKey].totalCost += (record.totalCost || 0);
      costsByMonth[monthKey].recordCount += 1;
    });
    
    return {
      totalCost,
      laborCost,
      partsCost,
      costsByEquipment: Object.values(costsByEquipment).sort((a, b) => b.totalCost - a.totalCost),
      costsByType: Object.values(costsByType).sort((a, b) => b.totalCost - a.totalCost),
      costsByMonth: Object.values(costsByMonth).sort((a, b) => a.monthKey.localeCompare(b.monthKey))
    };
  }, [maintenanceRecords, searchTerm]);
  
  // Handle tab change
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setPage(0);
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
  
  // Handle report dialog open
  const handleReportDialogOpen = () => {
    setReportDialogOpen(true);
  };
  
  // Handle report dialog close
  const handleReportDialogClose = () => {
    setReportDialogOpen(false);
  };
  
  // Handle generate report
  const handleGenerateReport = () => {
    if (onGenerateReport) {
      onGenerateReport({
        type: reportType,
        dateRange: reportDateRange,
        equipmentId: reportEquipmentId,
        costMetrics
      });
    }
    handleReportDialogClose();
  };
  
  // Handle filter menu open
  const handleFilterMenuOpen = (event) => {
    setFilterMenuAnchorEl(event.currentTarget);
  };
  
  // Handle filter menu close
  const handleFilterMenuClose = () => {
    setFilterMenuAnchorEl(null);
  };
  
  // Get equipment by ID
  const getEquipmentById = (id) => {
    return equipment.find(item => item.id === id) || { name: 'Unknown Equipment' };
  };
  
  // Format currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value || 0);
  };
  
  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return format(new Date(dateString), 'MMM d, yyyy');
  };
  
  // Filter records by search term
  const filteredRecords = searchTerm 
    ? maintenanceRecords.filter(record => 
        record.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        getEquipmentById(record.equipmentId).name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.maintenanceType?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : maintenanceRecords;
  
  // Sort records by date (newest first)
  const sortedRecords = [...filteredRecords].sort((a, b) => {
    const dateA = new Date(a.completedAt || a.createdAt);
    const dateB = new Date(b.completedAt || b.createdAt);
    return dateB - dateA;
  });
  
  // Paginate records
  const paginatedRecords = sortedRecords.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );
  
  return (
    <>
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">Maintenance Cost Tracking</Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              placeholder="Search records..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              size="small"
              InputProps={{
                startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />,
                endAdornment: searchTerm ? (
                  <IconButton 
                    size="small" 
                    onClick={() => setSearchTerm('')}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                ) : null
              }}
              sx={{ width: 250 }}
            />
            <Button
              variant="outlined"
              startIcon={<ReceiptIcon />}
              onClick={handleReportDialogOpen}
            >
              Generate Report
            </Button>
          </Box>
        </Box>
        
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={{ p: 2, height: '100%' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <AttachMoneyIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="subtitle1">Total Cost</Typography>
              </Box>
              <Typography variant="h4" color="primary" fontWeight="bold">
                {formatCurrency(costMetrics.totalCost)}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {filteredRecords.length} maintenance records
              </Typography>
            </Paper>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={{ p: 2, height: '100%' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <BuildIcon color="secondary" sx={{ mr: 1 }} />
                <Typography variant="subtitle1">Labor Cost</Typography>
              </Box>
              <Typography variant="h4" color="secondary" fontWeight="bold">
                {formatCurrency(costMetrics.laborCost)}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {Math.round((costMetrics.laborCost / costMetrics.totalCost) * 100) || 0}% of total cost
              </Typography>
            </Paper>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={{ p: 2, height: '100%' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <DescriptionIcon color="info" sx={{ mr: 1 }} />
                <Typography variant="subtitle1">Parts Cost</Typography>
              </Box>
              <Typography variant="h4" color="info" fontWeight="bold">
                {formatCurrency(costMetrics.partsCost)}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {Math.round((costMetrics.partsCost / costMetrics.totalCost) * 100) || 0}% of total cost
              </Typography>
            </Paper>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Paper sx={{ p: 2, height: '100%' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <PictureAsPdfIcon color="error" sx={{ mr: 1 }} />
                <Typography variant="subtitle1">Reports</Typography>
              </Box>
              <Button
                variant="outlined"
                fullWidth
                startIcon={<ReceiptIcon />}
                onClick={handleReportDialogOpen}
                sx={{ mt: 1 }}
              >
                Generate Report
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Box>
      
      <Paper sx={{ mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          indicatorColor="primary"
          textColor="primary"
          variant="fullWidth"
        >
          <Tab label="All Records" />
          <Tab label="By Equipment" />
          <Tab label="By Type" />
          <Tab label="By Month" />
        </Tabs>
        
        <Divider />
        
        {/* All Records Tab */}
        {tabValue === 0 && (
          <>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell>Equipment</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell align="right">Labor Cost</TableCell>
                    <TableCell align="right">Parts Cost</TableCell>
                    <TableCell align="right">Total Cost</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedRecords.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell>{formatDate(record.completedAt || record.createdAt)}</TableCell>
                      <TableCell>{getEquipmentById(record.equipmentId).name}</TableCell>
                      <TableCell>
                        <Chip 
                          label={record.maintenanceType || 'Unspecified'} 
                          size="small" 
                          color={record.maintenanceType === 'Repair' ? 'error' : 
                                 record.maintenanceType === 'Preventive' ? 'success' : 
                                 'default'}
                        />
                      </TableCell>
                      <TableCell>{record.description}</TableCell>
                      <TableCell align="right">{formatCurrency(record.laborCost)}</TableCell>
                      <TableCell align="right">{formatCurrency(record.partsCost)}</TableCell>
                      <TableCell align="right">{formatCurrency(record.totalCost)}</TableCell>
                    </TableRow>
                  ))}
                  
                  {paginatedRecords.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={7} align="center" sx={{ py: 3 }}>
                        <Typography variant="body1" color="text.secondary">
                          No maintenance records found
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
            
            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={sortedRecords.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </>
        )}
        
        {/* By Equipment Tab */}
        {tabValue === 1 && (
          <>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Equipment</TableCell>
                    <TableCell align="right">Records</TableCell>
                    <TableCell align="right">Total Cost</TableCell>
                    <TableCell align="right">Avg. Cost per Record</TableCell>
                    <TableCell align="right">% of Total</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {costMetrics.costsByEquipment.map((item) => (
                    <TableRow key={item.equipmentId}>
                      <TableCell>{item.equipmentName}</TableCell>
                      <TableCell align="right">{item.recordCount}</TableCell>
                      <TableCell align="right">{formatCurrency(item.totalCost)}</TableCell>
                      <TableCell align="right">
                        {formatCurrency(item.totalCost / item.recordCount)}
                      </TableCell>
                      <TableCell align="right">
                        {Math.round((item.totalCost / costMetrics.totalCost) * 100)}%
                      </TableCell>
                    </TableRow>
                  ))}
                  
                  {costMetrics.costsByEquipment.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                        <Typography variant="body1" color="text.secondary">
                          No maintenance records found
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        )}
        
        {/* By Type Tab */}
        {tabValue === 2 && (
          <>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Maintenance Type</TableCell>
                    <TableCell align="right">Records</TableCell>
                    <TableCell align="right">Total Cost</TableCell>
                    <TableCell align="right">Avg. Cost per Record</TableCell>
                    <TableCell align="right">% of Total</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {costMetrics.costsByType.map((item) => (
                    <TableRow key={item.type}>
                      <TableCell>
                        <Chip 
                          label={item.type} 
                          size="small" 
                          color={item.type === 'Repair' ? 'error' : 
                                 item.type === 'Preventive' ? 'success' : 
                                 'default'}
                        />
                      </TableCell>
                      <TableCell align="right">{item.recordCount}</TableCell>
                      <TableCell align="right">{formatCurrency(item.totalCost)}</TableCell>
                      <TableCell align="right">
                        {formatCurrency(item.totalCost / item.recordCount)}
                      </TableCell>
                      <TableCell align="right">
                        {Math.round((item.totalCost / costMetrics.totalCost) * 100)}%
                      </TableCell>
                    </TableRow>
                  ))}
                  
                  {costMetrics.costsByType.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                        <Typography variant="body1" color="text.secondary">
                          No maintenance records found
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        )}
        
        {/* By Month Tab */}
        {tabValue === 3 && (
          <>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Month</TableCell>
                    <TableCell align="right">Records</TableCell>
                    <TableCell align="right">Total Cost</TableCell>
                    <TableCell align="right">Avg. Cost per Record</TableCell>
                    <TableCell align="right">% of Total</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {costMetrics.costsByMonth.map((item) => (
                    <TableRow key={item.monthKey}>
                      <TableCell>{item.monthLabel}</TableCell>
                      <TableCell align="right">{item.recordCount}</TableCell>
                      <TableCell align="right">{formatCurrency(item.totalCost)}</TableCell>
                      <TableCell align="right">
                        {formatCurrency(item.totalCost / item.recordCount)}
                      </TableCell>
                      <TableCell align="right">
                        {Math.round((item.totalCost / costMetrics.totalCost) * 100)}%
                      </TableCell>
                    </TableRow>
                  ))}
                  
                  {costMetrics.costsByMonth.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                        <Typography variant="body1" color="text.secondary">
                          No maintenance records found
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        )}
      </Paper>
      
      {/* Generate Report Dialog */}
      <Dialog
        open={reportDialogOpen}
        onClose={handleReportDialogClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">Generate Maintenance Cost Report</Typography>
            <IconButton onClick={handleReportDialogClose} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </DialogTitle>
        
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 0.5 }}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Report Type</InputLabel>
                <Select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  label="Report Type"
                >
                  <MenuItem value="summary">Summary Report</MenuItem>
                  <MenuItem value="detailed">Detailed Report</MenuItem>
                  <MenuItem value="equipment">Equipment Breakdown</MenuItem>
                  <MenuItem value="monthly">Monthly Trend</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Date Range</InputLabel>
                <Select
                  value={reportDateRange}
                  onChange={(e) => setReportDateRange(e.target.value)}
                  label="Date Range"
                >
                  <MenuItem value="month">Last Month</MenuItem>
                  <MenuItem value="quarter">Last Quarter</MenuItem>
                  <MenuItem value="year">Last Year</MenuItem>
                  <MenuItem value="all">All Time</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Equipment</InputLabel>
                <Select
                  value={reportEquipmentId}
                  onChange={(e) => setReportEquipmentId(e.target.value)}
                  label="Equipment"
                >
                  <MenuItem value="all">All Equipment</MenuItem>
                  {equipment.map((item) => (
                    <MenuItem key={item.id} value={item.id}>
                      {item.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        
        <DialogActions>
          <Button onClick={handleReportDialogClose} color="inherit">
            Cancel
          </Button>
          <Button 
            variant="contained" 
            onClick={handleGenerateReport}
            startIcon={<ReceiptIcon />}
          >
            Generate Report
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default MaintenanceCostTracker;
