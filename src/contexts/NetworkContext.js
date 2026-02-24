import React, { createContext, useState, useEffect, useContext } from "react";
import { useDispatch } from "react-redux";
import {
  setSyncStatus,
  addToSyncQueue,
  removeFromSyncQueue,
  processSyncQueue,
} from "../store/slices/syncSlice";

// Create context
export const NetworkContext = createContext();

export const NetworkProvider = ({ children }) => {
  const dispatch = useDispatch();
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [syncInProgress, setSyncInProgress] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState(null);
  const [syncSettings, setSyncSettings] = useState({
    autoSync: true,
    syncInterval: 5, // minutes
    syncOnReconnect: true,
    backgroundSync: true,
    prioritizeImages: false,
    compressionEnabled: true,
    maxRetries: 3,
    conflictResolution: "server-wins", // 'server-wins', 'client-wins', 'manual'
  });

  // Monitor online status
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      dispatch(setSyncStatus({ isOnline: true }));

      // Trigger sync when coming back online if enabled
      if (syncSettings.syncOnReconnect) {
        handleSync();
      }
    };

    const handleOffline = () => {
      setIsOnline(false);
      dispatch(setSyncStatus({ isOnline: false }));
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [dispatch, syncSettings.syncOnReconnect]);

  // Set up periodic sync if enabled
  useEffect(() => {
    let syncInterval;

    if (syncSettings.autoSync && isOnline) {
      syncInterval = setInterval(() => {
        handleSync();
      }, syncSettings.syncInterval * 60 * 1000);
    }

    return () => {
      if (syncInterval) {
        clearInterval(syncInterval);
      }
    };
  }, [syncSettings.autoSync, syncSettings.syncInterval, isOnline]);

  // Register for background sync if supported and enabled
  useEffect(() => {
    if (
      syncSettings.backgroundSync &&
      "serviceWorker" in navigator &&
      "SyncManager" in window
    ) {
      navigator.serviceWorker.ready
        .then((registration) => {
          registration.sync.register("sync-data");
        })
        .catch((err) => {
          console.error("Background sync registration failed:", err);
        });
    }
  }, [syncSettings.backgroundSync]);

  // Handle sync process
  const handleSync = async () => {
    if (syncInProgress || !isOnline) return;

    try {
      setSyncInProgress(true);
      dispatch(setSyncStatus({ isSyncing: true }));

      // Process the sync queue
      await dispatch(processSyncQueue()).unwrap();

      // Update last sync time
      const now = new Date();
      setLastSyncTime(now);
      dispatch(setSyncStatus({ lastSyncTime: now.toISOString() }));
    } catch (error) {
      console.error("Sync failed:", error);
    } finally {
      setSyncInProgress(false);
      dispatch(setSyncStatus({ isSyncing: false }));
    }
  };

  // Add operation to sync queue
  const addToQueue = (operation) => {
    dispatch(addToSyncQueue(operation));

    // If online and auto-sync enabled, process immediately
    if (isOnline && syncSettings.autoSync) {
      handleSync();
    }
  };

  // Remove operation from sync queue
  const removeFromQueue = (operationId) => {
    dispatch(removeFromSyncQueue(operationId));
  };

  // Update sync settings
  const updateSyncSettings = (newSettings) => {
    setSyncSettings((prev) => ({
      ...prev,
      ...newSettings,
    }));
  };

  // Force sync now
  const syncNow = () => {
    if (isOnline && !syncInProgress) {
      handleSync();
    }
  };

  // Context value
  const contextValue = {
    isOnline,
    syncInProgress,
    lastSyncTime,
    syncSettings,
    addToQueue,
    removeFromQueue,
    updateSyncSettings,
    syncNow,
    // Add these properties to match what MainLayout is expecting
    syncQueue: [], // Empty array as default
    syncData: syncNow, // Alias syncNow as syncData
  };

  return (
    <NetworkContext.Provider value={contextValue}>
      {children}
    </NetworkContext.Provider>
  );
};

// Custom hook to use the network context
//export const NetworkContext = () => useContext(NetworkContext);
export const useNetwork = () => useContext(NetworkContext);

export const useNetworkContext = () => useContext(NetworkContext);

export default NetworkProvider;
