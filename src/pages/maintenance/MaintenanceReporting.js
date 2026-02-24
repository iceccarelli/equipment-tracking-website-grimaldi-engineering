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
  Switch,
  FormControlLabel,
  useTheme
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Close as CloseIcon,
  Assessment as AssessmentIcon,
  PictureAsPdf as PictureAsPdfIcon,
  Download as DownloadIcon,
  Print as PrintIcon,
  FilterList as FilterListIcon,
  Search as SearchIcon,
  BarChart as BarChartIcon,
  PieChart as PieChartIcon,
  Timeline as TimelineIcon,
  TableChart as TableChartIcon
} from '@mui/icons-material';
import { format } from 'date-fns';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip as ChartTooltip, 
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  ChartTooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

const MaintenanceReporting = ({ 
  equipment = [], 
  maintenanceRecords = [],
  onGenerateReport,
  onExportData
}) => {
  const theme = useTheme();
  const [reportType, setReportType] = useState('summary');
  const [dateRange, setDateRange] = useState('year');
  const [equipmentId, setEquipmentId] = useState('all');
  const [maintenanceType, setMaintenanceType] = useState('all');
  const [showCost, setShowCost] = useState(true);
  const [showTime, setShowTime] = useState(true);
  const [showCount, setShowCount] = useState(true);
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState('pdf');
  
  // Filter records based on selected filters
  const filteredRecords = React.useMemo(() => {
    let records = [...maintenanceRecords];
    
    // Filter by date range
    if (dateRange !== 'all') {
      const now = new Date();
      let startDate;
      
      switch (dateRange) {
        case 'month':
          startDate = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
          break;
        case 'quarter':
          startDate = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());
          break;
        case 'year':
          startDate = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
          break;
        default:
          startDate = new Date(0); // Beginning of time
      }
      
      records = records.filter(record => {
        const recordDate = new Date(record.completedAt || record.createdAt);
        return recordDate >= startDate;
      });
    }
    
    // Filter by equipment
    if (equipmentId !== 'all') {
      records = records.filter(record => record.equipmentId === equipmentId);
    }
    
    // Filter by maintenance type
    if (maintenanceType !== 'all') {
      records = records.filter(record => record.maintenanceType === maintenanceType);
    }
    
    return records;
  }, [maintenanceRecords, dateRange, equipmentId, maintenanceType]);
  
  // Calculate report data
  const reportData = React.useMemo(() => {
    // Get unique maintenance types
    const maintenanceTypes = [...new Set(filteredRecords.map(record => record.maintenanceType || 'Unspecified'))];
    
    // Get unique equipment IDs
    const equipmentIds = [...new Set(filteredRecords.map(record => record.equipmentId))];
    
    // Group records by month
    const recordsByMonth = filteredRecords.reduce((acc, record) => {
      const date = new Date(record.completedAt || record.createdAt);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthLabel = format(date, 'MMM yyyy');
      
      if (!acc[monthKey]) {
        acc[monthKey] = {
          monthKey,
          monthLabel,
          totalCost: 0,
          totalTime: 0,
          count: 0,
          byType: {}
        };
        
        // Initialize counts for each maintenance type
        maintenanceTypes.forEach(type => {
          acc[monthKey].byType[type] = {
            cost: 0,
            time: 0,
            count: 0
          };
        });
      }
      
      const type = record.maintenanceType || 'Unspecified';
      
      acc[monthKey].totalCost += (record.totalCost || 0);
      acc[monthKey].totalTime += (record.duration || 0);
      acc[monthKey].count += 1;
      
      acc[monthKey].byType[type].cost += (record.totalCost || 0);
      acc[monthKey].byType[type].time += (record.duration || 0);
      acc[monthKey].byType[type].count += 1;
      
      return acc;
    }, {});
    
    // Group records by equipment
    const recordsByEquipment = filteredRecords.reduce((acc, record) => {
      const equipmentId = record.equipmentId;
      const equipment = getEquipmentById(equipmentId);
      
      if (!acc[equipmentId]) {
        acc[equipmentId] = {
          equipmentId,
          equipmentName: equipment.name,
          totalCost: 0,
          totalTime: 0,
          count: 0,
          byType: {}
        };
        
        // Initialize counts for each maintenance type
        maintenanceTypes.forEach(type => {
          acc[equipmentId].byType[type] = {
            cost: 0,
            time: 0,
            count: 0
          };
        });
      }
      
      const type = record.maintenanceType || 'Unspecified';
      
      acc[equipmentId].totalCost += (record.totalCost || 0);
      acc[equipmentId].totalTime += (record.duration || 0);
      acc[equipmentId].count += 1;
      
      acc[equipmentId].byType[type].cost += (record.totalCost || 0);
      acc[equipmentId].byType[type].time += (record.duration || 0);
      acc[equipmentId].byType[type].count += 1;
      
      return acc;
    }, {});
    
    // Group records by maintenance type
    const recordsByType = filteredRecords.reduce((acc, record) => {
      const type = record.maintenanceType || 'Unspecified';
      
      if (!acc[type]) {
        acc[type] = {
          type,
          totalCost: 0,
          totalTime: 0,
          count: 0,
          byEquipment: {}
        };
        
        // Initialize counts for each equipment
        equipmentIds.forEach(id => {
          acc[type].byEquipment[id] = {
            cost: 0,
            time: 0,
            count: 0
          };
        });
      }
      
      const equipmentId = record.equipmentId;
      
      acc[type].totalCost += (record.totalCost || 0);
      acc[type].totalTime += (record.duration || 0);
      acc[type].count += 1;
      
      if (!acc[type].byEquipment[equipmentId]) {
        acc[type].byEquipment[equipmentId] = {
          cost: 0,
          time: 0,
          count: 0
        };
      }
      
      acc[type].byEquipment[equipmentId].cost += (record.totalCost || 0);
      acc[type].byEquipment[equipmentId].time += (record.duration || 0);
      acc[type].byEquipment[equipmentId].count += 1;
      
      return acc;
    }, {});
    
    // Calculate totals
    const totalCost = filteredRecords.reduce((sum, record) => sum + (record.totalCost || 0), 0);
    const totalTime = filteredRecords.reduce((sum, record) => sum + (record.duration || 0), 0);
    const totalCount = filteredRecords.length;
    
    // Sort months chronologically
    const sortedMonths = Object.values(recordsByMonth).sort((a, b) => a.monthKey.localeCompare(b.monthKey));
    
    // Sort equipment by total cost (descending)
    const sortedEquipment = Object.values(recordsByEquipment).sort((a, b) => b.totalCost - a.totalCost);
    
    // Sort types by total cost (descending)
    const sortedTypes = Object.values(recordsByType).sort((a, b) => b.totalCost - a.totalCost);
    
    return {
      totalCost,
      totalTime,
      totalCount,
      byMonth: sortedMonths,
      byEquipment: sortedEquipment,
      byType: sortedTypes,
      maintenanceTypes,
      equipmentIds
    };
  }, [filteredRecords]);
  
  // Handle export dialog open
  const handleExportDialogOpen = () => {
    setExportDialogOpen(true);
  };
  
  // Handle export dialog close
  const handleExportDialogClose = () => {
    setExportDialogOpen(false);
  };
  
  // Handle export data
  const handleExportData = () => {
    if (onExportData) {
      onExportData({
        format: exportFormat,
        reportType,
        dateRange,
        equipmentId,
        maintenanceType,
        reportData,
        showCost,
        showTime,
        showCount
      });
    }
    handleExportDialogClose();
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
  
  // Format time (minutes to hours and minutes)
  const formatTime = (minutes) => {
    if (!minutes && minutes !== 0) return 'N/A';
    
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    
    if (hours === 0) {
      return `${mins} min${mins !== 1 ? 's' : ''}`;
    } else if (mins === 0) {
      return `${hours} hr${hours !== 1 ? 's' : ''}`;
    } else {
      return `${hours} hr${hours !== 1 ? 's' : ''} ${mins} min${mins !== 1 ? 's' : ''}`;
    }
  };
  
  // Get chart colors
  const getChartColors = () => {
    return [
      theme.palette.primary.main,
      theme.palette.secondary.main,
      theme.palette.success.main,
      theme.palette.error.main,
      theme.palette.warning.main,
      theme.palette.info.main,
      ...Array(10).fill().map((_, i) => `hsl(${i * 36}, 70%, 50%)`)
    ];
  };
  
  // Render monthly trend chart
  const renderMonthlyTrendChart = () => {
    const months = reportData.byMonth.map(month => month.monthLabel);
    
    const datasets = [];
    
    if (showCost) {
      datasets.push({
        label: 'Cost',
        data: reportData.byMonth.map(month => month.totalCost),
        backgroundColor: theme.palette.primary.main,
        borderColor: theme.palette.primary.main,
        yAxisID: 'y',
        type: 'line'
      });
    }
    
    if (showCount) {
      datasets.push({
        label: 'Count',
        data: reportData.byMonth.map(month => month.count),
        backgroundColor: theme.palette.secondary.main,
        borderColor: theme.palette.secondary.main,
        yAxisID: 'y1',
        type: 'bar'
      });
    }
    
    if (showTime) {
      datasets.push({
        label: 'Time (hours)',
        data: reportData.byMonth.map(month => Math.round(month.totalTime / 60 * 10) / 10),
        backgroundColor: theme.palette.success.main,
        borderColor: theme.palette.success.main,
        yAxisID: 'y2',
        type: 'line'
      });
    }
    
    const data = {
      labels: months,
      datasets
    };
    
    const options = {
      responsive: true,
      interaction: {
        mode: 'index',
        intersect: false,
      },
      scales: {
        y: {
          type: 'linear',
          display: showCost,
          position: 'left',
          title: {
            display: true,
            text: 'Cost ($)'
          },
          ticks: {
            callback: (value) => '$' + value
          }
        },
        y1: {
          type: 'linear',
          display: showCount,
          position: 'right',
          grid: {
            drawOnChartArea: false,
          },
          title: {
            display: true,
            text: 'Count'
          }
        },
        y2: {
          type: 'linear',
          display: showTime,
          position: 'right',
          grid: {
            drawOnChartArea: false,
          },
          title: {
            display: true,
            text: 'Time (hours)'
          }
        }
      }
    };
    
    return (
      <Box sx={{ height: 400, mt: 2 }}>
        <Line options={options} data={data} />
      </Box>
    );
  };
  
  // Render equipment comparison chart
  const renderEquipmentComparisonChart = () => {
    const equipmentNames = reportData.byEquipment.map(item => item.equipmentName);
    
    const datasets = [];
    
    if (showCost) {
      datasets.push({
        label: 'Cost',
        data: reportData.byEquipment.map(item => item.totalCost),
        backgroundColor: theme.palette.primary.main
      });
    }
    
    if (showCount) {
      datasets.push({
        label: 'Count',
        data: reportData.byEquipment.map(item => item.count),
        backgroundColor: theme.palette.secondary.main
      });
    }
    
    if (showTime) {
      datasets.push({
        label: 'Time (hours)',
        data: reportData.byEquipment.map(item => Math.round(item.totalTime / 60 * 10) / 10),
        backgroundColor: theme.palette.success.main
      });
    }
    
    const data = {
      labels: equipmentNames,
      datasets
    };
    
    const options = {
      responsive: true,
      scales: {
        x: {
          stacked: false,
        },
        y: {
          stacked: false,
        }
      }
    };
    
    return (
      <Box sx={{ height: 400, mt: 2 }}>
        <Bar options={options} data={data} />
      </Box>
    );
  };
  
  // Render maintenance type distribution chart
  const renderTypeDistributionChart = () => {
    const types = reportData.byType.map(item => item.type);
    
    let data;
    
    if (showCost) {
      data = {
        labels: types,
        datasets: [
          {
            label: 'Cost Distribution',
            data: reportData.byType.map(item => item.totalCost),
            backgroundColor: getChartColors(),
            borderWidth: 1
          }
        ]
      };
    } else if (showCount) {
      data = {
        labels: types,
        datasets: [
          {
            label: 'Count Distribution',
            data: reportData.byType.map(item => item.count),
            backgroundColor: getChartColors(),
            borderWidth: 1
          }
        ]
      };
    } else if (showTime) {
      data = {
        labels: types,
        datasets: [
          {
            label: 'Time Distribution',
            data: reportData.byType.map(item => Math.round(item.totalTime / 60 * 10) / 10),
            backgroundColor: getChartColors(),
            borderWidth: 1
          }
        ]
      };
    } else {
      // Default to count if nothing is selected
      data = {
        labels: types,
        datasets: [
          {
            label: 'Count Distribution',
            data: reportData.byType.map(item => item.count),
            backgroundColor: getChartColors(),
            borderWidth: 1
          }
        ]
      };
    }
    
    const options = {
      responsive: true,
      plugins: {
        legend: {
          position: 'right',
        }
      }
    };
    
    return (
      <Box sx={{ height: 400, mt: 2, display: 'flex', justifyContent: 'center' }}>
        <Box sx={{ width: '70%', height: '100%' }}>
          <Pie options={options} data={data} />
        </Box>
      </Box>
    );
  };
  
  // Render summary table
  const renderSummaryTable = () => {
    return (
      <TableContainer component={Paper} sx={{ mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Category</TableCell>
              {showCost && <TableCell align="right">Total Cost</TableCell>}
              {showTime && <TableCell align="right">Total Time</TableCell>}
              {showCount && <TableCell align="right">Record Count</TableCell>}
              {showCost && showCount && <TableCell align="right">Avg. Cost per Record</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell component="th" scope="row">Overall</TableCell>
              {showCost && <TableCell align="right">{formatCurrency(reportData.totalCost)}</TableCell>}
              {showTime && <TableCell align="right">{formatTime(reportData.totalTime)}</TableCell>}
              {showCount && <TableCell align="right">{reportData.totalCount}</TableCell>}
              {showCost && showCount && (
                <TableCell align="right">
                  {formatCurrency(reportData.totalCount ? reportData.totalCost / reportData.totalCount : 0)}
                </TableCell>
              )}
            </TableRow>
            
            <TableRow>
              <TableCell colSpan={5} sx={{ py: 0 }}>
                <Divider />
              </TableCell>
            </TableRow>
            
            <TableRow>
              <TableCell colSpan={5}>
                <Typography variant="subtitle2">By Maintenance Type</Typography>
              </TableCell>
            </TableRow>
            
            {reportData.byType.map((item) => (
              <TableRow key={item.type}>
                <TableCell>{item.type}</TableCell>
                {showCost && <TableCell align="right">{formatCurrency(item.totalCost)}</TableCell>}
                {showTime && <TableCell align="right">{formatTime(item.totalTime)}</TableCell>}
                {showCount && <TableCell align="right">{item.count}</TableCell>}
                {showCost && showCount && (
                  <TableCell align="right">
                    {formatCurrency(item.count ? item.totalCost / item.count : 0)}
                  </TableCell>
                )}
              </TableRow>
            ))}
            
            <TableRow>
              <TableCell colSpan={5} sx={{ py: 0 }}>
                <Divider />
              </TableCell>
            </TableRow>
            
            <TableRow>
              <TableCell colSpan={5}>
                <Typography variant="subtitle2">By Equipment (Top 5)</Typography>
              </TableCell>
            </TableRow>
            
            {reportData.byEquipment.slice(0, 5).map((item) => (
              <TableRow key={item.equipmentId}>
                <TableCell>{item.equipmentName}</TableCell>
                {showCost && <TableCell align="right">{formatCurrency(item.totalCost)}</TableCell>}
                {showTime && <TableCell align="right">{formatTime(item.totalTime)}</TableCell>}
                {showCount && <TableCell align="right">{item.count}</TableCell>}
                {showCost && showCount && (
                  <TableCell align="right">
                    {formatCurrency(item.count ? item.totalCost / item.count : 0)}
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    );
  };
  
  return (
    <>
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">Maintenance Reporting</Typography>
          <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
            onClick={handleExportDialogOpen}
          >
            Export Report
          </Button>
        </Box>
        
        <Paper sx={{ p: 2 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Report Type</InputLabel>
                <Select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  label="Report Type"
                >
                  <MenuItem value="summary">
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <AssessmentIcon fontSize="small" sx={{ mr: 1 }} />
                      Summary Report
                    </Box>
                  </MenuItem>
                  <MenuItem value="trend">
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <TimelineIcon fontSize="small" sx={{ mr: 1 }} />
                      Monthly Trend
                    </Box>
                  </MenuItem>
                  <MenuItem value="equipment">
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <BarChartIcon fontSize="small" sx={{ mr: 1 }} />
                      Equipment Comparison
                    </Box>
                  </MenuItem>
                  <MenuItem value="type">
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <PieChartIcon fontSize="small" sx={{ mr: 1 }} />
                      Type Distribution
                    </Box>
                  </MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Date Range</InputLabel>
                <Select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  label="Date Range"
                >
                  <MenuItem value="month">Last Month</MenuItem>
                  <MenuItem value="quarter">Last Quarter</MenuItem>
                  <MenuItem value="year">Last Year</MenuItem>
                  <MenuItem value="all">All Time</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Equipment</InputLabel>
                <Select
                  value={equipmentId}
                  onChange={(e) => setEquipmentId(e.target.value)}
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
            
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Maintenance Type</InputLabel>
                <Select
                  value={maintenanceType}
                  onChange={(e) => setMaintenanceType(e.target.value)}
                  label="Maintenance Type"
                >
                  <MenuItem value="all">All Types</MenuItem>
                  {[...new Set(maintenanceRecords.map(record => record.maintenanceType).filter(Boolean))].map((type) => (
                    <MenuItem key={type} value={type}>
                      {type}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
          
          <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
            <Typography variant="subtitle2">Show Metrics:</Typography>
            
            <FormControlLabel
              control={
                <Switch
                  checked={showCost}
                  onChange={(e) => setShowCost(e.target.checked)}
                  color="primary"
                />
              }
              label="Cost"
            />
            
            <FormControlLabel
              control={
                <Switch
                  checked={showTime}
                  onChange={(e) => setShowTime(e.target.checked)}
                  color="primary"
                />
              }
              label="Time"
            />
            
            <FormControlLabel
              control={
                <Switch
                  checked={showCount}
                  onChange={(e) => setShowCount(e.target.checked)}
                  color="primary"
                />
              }
              label="Count"
            />
          </Box>
        </Paper>
      </Box>
      
      <Paper sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6">
            {reportType === 'summary' && 'Summary Report'}
            {reportType === 'trend' && 'Monthly Trend Analysis'}
            {reportType === 'equipment' && 'Equipment Comparison'}
            {reportType === 'type' && 'Maintenance Type Distribution'}
          </Typography>
          
          <Box>
            <Chip 
              label={`${reportData.totalCount} Records`} 
              color="primary" 
              size="small" 
              sx={{ mr: 1 }}
            />
            
            <Chip 
              label={`${formatCurrency(reportData.totalCost)}`} 
              color="secondary" 
              size="small" 
            />
          </Box>
        </Box>
        
        {reportType === 'summary' && renderSummaryTable()}
        {reportType === 'trend' && renderMonthlyTrendChart()}
        {reportType === 'equipment' && renderEquipmentComparisonChart()}
        {reportType === 'type' && renderTypeDistributionChart()}
        
        {filteredRecords.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <AssessmentIcon sx={{ fontSize: 48, color: 'text.secondary', opacity: 0.5, mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No data available
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Try changing your filters to see maintenance data.
            </Typography>
          </Box>
        )}
      </Paper>
      
      {/* Export Dialog */}
      <Dialog
        open={exportDialogOpen}
        onClose={handleExportDialogClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">Export Report</Typography>
            <IconButton onClick={handleExportDialogClose} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </DialogTitle>
        
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 0.5 }}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Export Format</InputLabel>
                <Select
                  value={exportFormat}
                  onChange={(e) => setExportFormat(e.target.value)}
                  label="Export Format"
                >
                  <MenuItem value="pdf">
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <PictureAsPdfIcon fontSize="small" sx={{ mr: 1 }} />
                      PDF Document
                    </Box>
                  </MenuItem>
                  <MenuItem value="excel">
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <TableChartIcon fontSize="small" sx={{ mr: 1 }} />
                      Excel Spreadsheet
                    </Box>
                  </MenuItem>
                  <MenuItem value="csv">
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <DescriptionIcon fontSize="small" sx={{ mr: 1 }} />
                      CSV File
                    </Box>
                  </MenuItem>
                  <MenuItem value="image">
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <ImageIcon fontSize="small" sx={{ mr: 1 }} />
                      PNG Image
                    </Box>
                  </MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12}>
              <Typography variant="body2" color="text.secondary">
                The report will include the current view with the selected filters and metrics.
              </Typography>
            </Grid>
          </Grid>
        </DialogContent>
        
        <DialogActions>
          <Button onClick={handleExportDialogClose} color="inherit">
            Cancel
          </Button>
          <Button 
            variant="contained" 
            onClick={handleExportData}
            startIcon={<DownloadIcon />}
          >
            Export
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default MaintenanceReporting;
