import React from 'react';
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
  Cell
} from "recharts";
import { useTheme } from "@mui/material/styles";
import { Box, Grid, Typography, useMediaQuery } from '@mui/material';

// This component is lazy loaded in the Dashboard
const DashboardCharts = ({ activityPeriod, equipmentData, maintenanceData }) => {
  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down("sm"));
  
  // Mock data for charts - in a real app, this would be derived from props
  const activityData = [
    { name: "Mon", equipment: 12, maintenance: 5 },
    { name: "Tue", equipment: 19, maintenance: 8 },
    { name: "Wed", equipment: 15, maintenance: 10 },
    { name: "Thu", equipment: 22, maintenance: 12 },
    { name: "Fri", equipment: 28, maintenance: 15 },
    { name: "Sat", equipment: 18, maintenance: 7 },
    { name: "Sun", equipment: 10, maintenance: 3 },
  ];

  // Calculate equipment status data
  const equipmentStatusData = React.useMemo(() => {
    if (!equipmentData) return [];
    
    const operational = equipmentData.filter(item => item.status === "Operational").length;
    const maintenance = equipmentData.filter(item => item.status === "Needs Maintenance").length;
    const repair = equipmentData.filter(item => item.status === "Under Repair").length;
    const inspection = equipmentData.filter(item => item.status === "Needs Inspection").length;
    
    return [
      {
        name: "Operational",
        value: operational,
        color: muiTheme.palette.success.main,
      },
      {
        name: "Maintenance",
        value: maintenance,
        color: muiTheme.palette.warning.main,
      },
      {
        name: "Repair",
        value: repair,
        color: muiTheme.palette.error.main,
      },
      {
        name: "Inspection",
        value: inspection,
        color: muiTheme.palette.info.main,
      },
    ].filter(item => item.value > 0); // Only include non-zero values
  }, [equipmentData, muiTheme.palette]);

  const maintenanceTypeData = [
    { name: "Preventive", count: 35 },
    { name: "Corrective", count: 22 },
    { name: "Predictive", count: 18 },
    { name: "Condition-Based", count: 15 },
    { name: "Run-to-Failure", count: 10 },
  ];

  // Optimize chart rendering with simplified options for mobile
  const chartHeight = isMobile ? 200 : 300;
  const simplifiedOptions = isMobile ? { 
    strokeWidth: 1,
    activeDot: { r: 4 },
    hideXAxis: true
  } : {
    strokeWidth: 2,
    activeDot: { r: 6 },
    hideXAxis: false
  };

  return (
    <Grid container spacing={3}>
      {/* Activity Chart */}
      <Grid item xs={12}>
        <Typography variant="subtitle1" gutterBottom>
          Activity Trends
        </Typography>
        <Box sx={{ height: chartHeight, width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={activityData}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={muiTheme.palette.divider} />
              {!simplifiedOptions.hideXAxis && (
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 12 }}
                  stroke={muiTheme.palette.text.secondary}
                />
              )}
              <YAxis 
                tick={{ fontSize: 12 }}
                stroke={muiTheme.palette.text.secondary}
              />
              <RechartsTooltip 
                contentStyle={{ 
                  backgroundColor: muiTheme.palette.background.paper,
                  borderColor: muiTheme.palette.divider
                }}
              />
              <Area
                type="monotone"
                dataKey="equipment"
                stackId="1"
                stroke={muiTheme.palette.primary.main}
                fill={muiTheme.palette.primary.light}
                strokeWidth={simplifiedOptions.strokeWidth}
                activeDot={simplifiedOptions.activeDot}
              />
              <Area
                type="monotone"
                dataKey="maintenance"
                stackId="1"
                stroke={muiTheme.palette.secondary.main}
                fill={muiTheme.palette.secondary.light}
                strokeWidth={simplifiedOptions.strokeWidth}
                activeDot={simplifiedOptions.activeDot}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      </Grid>

      {/* Equipment Status Chart */}
      <Grid item xs={12} md={6}>
        <Typography variant="subtitle1" gutterBottom>
          Equipment Status
        </Typography>
        <Box sx={{ height: chartHeight, width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={equipmentStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={isMobile ? 60 : 80}
                fill="#8884d8"
                dataKey="value"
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
                  borderColor: muiTheme.palette.divider
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Box>
      </Grid>

      {/* Maintenance Type Chart */}
      <Grid item xs={12} md={6}>
        <Typography variant="subtitle1" gutterBottom>
          Maintenance Types
        </Typography>
        <Box sx={{ height: chartHeight, width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={maintenanceTypeData}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={muiTheme.palette.divider} />
              {!simplifiedOptions.hideXAxis && (
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 12 }}
                  stroke={muiTheme.palette.text.secondary}
                />
              )}
              <YAxis 
                tick={{ fontSize: 12 }}
                stroke={muiTheme.palette.text.secondary}
              />
              <RechartsTooltip 
                contentStyle={{ 
                  backgroundColor: muiTheme.palette.background.paper,
                  borderColor: muiTheme.palette.divider
                }}
              />
              <Bar 
                dataKey="count" 
                fill={muiTheme.palette.info.main} 
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </Grid>
    </Grid>
  );
};

export default DashboardCharts;
