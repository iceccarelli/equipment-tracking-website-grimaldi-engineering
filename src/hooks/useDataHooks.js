import React, { useEffect, useState, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchEquipment } from '../store/slices/equipmentSlice';
import { fetchMaintenanceTasks } from '../store/slices/maintenanceSlice';
import { selectEquipmentNeedsRefresh, selectMaintenanceNeedsRefresh } from '../store/store';

// Custom hook for data fetching with caching
export const useDataFetching = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Get data and refresh status from Redux store
  const equipment = useSelector(state => state.equipment.items);
  const maintenanceTasks = useSelector(state => state.maintenance.tasks);
  const equipmentNeedsRefresh = useSelector(selectEquipmentNeedsRefresh);
  const maintenanceNeedsRefresh = useSelector(selectMaintenanceNeedsRefresh);
  
  // Check if data is already in cache and valid
  const shouldFetchEquipment = !equipment || equipment.length === 0 || equipmentNeedsRefresh;
  const shouldFetchMaintenance = !maintenanceTasks || maintenanceTasks.length === 0 || maintenanceNeedsRefresh;
  
  // Fetch data function with caching logic
  const fetchData = useCallback(async (forceRefresh = false) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const fetchPromises = [];
      
      // Only fetch if needed or forced refresh
      if (shouldFetchEquipment || forceRefresh) {
        fetchPromises.push(dispatch(fetchEquipment()));
      }
      
      if (shouldFetchMaintenance || forceRefresh) {
        fetchPromises.push(dispatch(fetchMaintenanceTasks()));
      }
      
      // If any data needs to be fetched, wait for all promises
      if (fetchPromises.length > 0) {
        await Promise.all(fetchPromises);
      }
      
    } catch (err) {
      setError(err.message || 'Failed to fetch data');
      console.error('Data fetching error:', err);
    } finally {
      setIsLoading(false);
    }
  }, [
    dispatch, 
    shouldFetchEquipment, 
    shouldFetchMaintenance
  ]);
  
  // Initial data fetch on mount
  useEffect(() => {
    fetchData();
  }, [fetchData]);
  
  return {
    equipment,
    maintenanceTasks,
    isLoading,
    error,
    refreshData: (forceRefresh = true) => fetchData(forceRefresh)
  };
};

// Custom hook for memoized calculations
export const useStatsCalculation = (equipment, maintenanceTasks) => {
  // Memoized calculation of statistics
  return React.useMemo(() => {
    if (!equipment || !maintenanceTasks) {
      return {
        totalEquipment: 0,
        operationalEquipment: 0,
        operationalPercentage: 0,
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
  }, [equipment, maintenanceTasks]);
};

// Custom hook for recent equipment (with memoization)
export const useRecentEquipment = (equipment, limit = 5) => {
  return React.useMemo(() => {
    if (!equipment || equipment.length === 0) return [];
    
    return [...equipment]
      .sort((a, b) => new Date(b.purchaseDate) - new Date(a.purchaseDate))
      .slice(0, limit);
  }, [equipment, limit]);
};

// Custom hook for upcoming maintenance (with memoization)
export const useUpcomingMaintenance = (maintenanceTasks, limit = 5) => {
  return React.useMemo(() => {
    if (!maintenanceTasks || maintenanceTasks.length === 0) return [];
    
    return [...maintenanceTasks]
      .filter(task => task.status === "scheduled" || task.status === "overdue")
      .sort((a, b) => new Date(a.scheduledDate) - new Date(b.scheduledDate))
      .slice(0, limit);
  }, [maintenanceTasks, limit]);
};
