import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

const initialState = {
  isOnline: navigator.onLine,
  isSyncing: false,
  lastSyncTime: null,
  queue: [],
  errors: [],
  history: [],
  settings: {
    autoSync: true,
    syncInterval: 5, // minutes
    syncOnReconnect: true,
    backgroundSync: true,
    prioritizeImages: false,
    compressionEnabled: true,
    maxRetries: 3,
    conflictResolution: "server-wins", // 'server-wins', 'client-wins', 'manual'
  },
};

export const syncSlice = createSlice({
  name: "sync",
  initialState,
  reducers: {
    setSyncStatus: (state, action) => {
      return { ...state, ...action.payload };
    },
    addToSyncQueue: (state, action) => {
      const operation = {
        id: uuidv4(),
        createdAt: new Date().toISOString(),
        status: "PENDING",
        retryCount: 0,
        ...action.payload,
      };
      state.queue.push(operation);
    },
    removeFromSyncQueue: (state, action) => {
      state.queue = state.queue.filter((item) => item.id !== action.payload);
    },
    updateSyncQueueItem: (state, action) => {
      const { id, ...updates } = action.payload;
      const index = state.queue.findIndex((item) => item.id === id);
      if (index !== -1) {
        state.queue[index] = { ...state.queue[index], ...updates };
      }
    },
    addSyncError: (state, action) => {
      const error = {
        id: uuidv4(),
        timestamp: new Date().toISOString(),
        ...action.payload,
      };
      state.errors.push(error);
    },
    removeSyncError: (state, action) => {
      state.errors = state.errors.filter(
        (error) => error.id !== action.payload
      );
    },
    clearSyncErrors: (state) => {
      state.errors = [];
    },
    addSyncHistoryEntry: (state, action) => {
      const entry = {
        id: uuidv4(),
        timestamp: new Date().toISOString(),
        ...action.payload,
      };
      state.history.unshift(entry);

      // Keep only the last 50 entries
      if (state.history.length > 50) {
        state.history = state.history.slice(0, 50);
      }
    },
    updateSyncSettings: (state, action) => {
      state.settings = { ...state.settings, ...action.payload };
    },
    resetSyncState: (state) => {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    // Handle async thunks here
  },
});

// Export actions
export const {
  setSyncStatus,
  addToSyncQueue,
  removeFromSyncQueue,
  updateSyncQueueItem,
  addSyncError,
  removeSyncError,
  clearSyncErrors,
  addSyncHistoryEntry,
  updateSyncSettings,
  resetSyncState,
} = syncSlice.actions;

// Thunk for processing the sync queue
export const processSyncQueue = () => async (dispatch, getState) => {
  const { sync } = getState();

  // If already syncing or offline, don't proceed
  if (sync.isSyncing || !sync.isOnline) {
    return;
  }

  dispatch(setSyncStatus({ isSyncing: true }));

  try {
    const startTime = Date.now();
    let successCount = 0;
    let failureCount = 0;

    // Get pending items from the queue
    const pendingItems = sync.queue.filter((item) => item.status === "PENDING");

    if (pendingItems.length === 0) {
      // Nothing to sync
      dispatch(setSyncStatus({ isSyncing: false }));
      return;
    }

    // Process each item in the queue
    for (const item of pendingItems) {
      try {
        // Update item status to in progress
        dispatch(updateSyncQueueItem({ id: item.id, status: "IN_PROGRESS" }));

        // Simulate API call to sync the item
        // In a real implementation, this would be an actual API call
        await new Promise((resolve) => setTimeout(resolve, 500));

        // Randomly succeed or fail for demo purposes
        const success = Math.random() > 0.2; // 80% success rate

        if (success) {
          // Remove the item from the queue on success
          dispatch(removeFromSyncQueue(item.id));
          successCount++;
        } else {
          // Update retry count and status on failure
          const retryCount = item.retryCount + 1;
          const status =
            retryCount >= sync.settings.maxRetries ? "FAILED" : "PENDING";

          dispatch(
            updateSyncQueueItem({
              id: item.id,
              status,
              retryCount,
              lastAttempt: new Date().toISOString(),
            })
          );

          if (status === "FAILED") {
            // Add to errors if max retries reached
            dispatch(
              addSyncError({
                operationType: item.operationType,
                entityType: item.entityType,
                entityId: item.entityId,
                message: `Failed to sync after ${retryCount} attempts.`,
              })
            );
            failureCount++;
          }
        }
      } catch (error) {
        // Handle unexpected errors
        dispatch(
          updateSyncQueueItem({
            id: item.id,
            status: "FAILED",
            lastAttempt: new Date().toISOString(),
          })
        );

        dispatch(
          addSyncError({
            operationType: item.operationType,
            entityType: item.entityType,
            entityId: item.entityId,
            message: error.message || "An unexpected error occurred",
          })
        );

        failureCount++;
      }
    }

    // Calculate duration and add history entry
    const duration = (Date.now() - startTime) / 1000; // in seconds
    const totalItems = pendingItems.length;
    const status =
      failureCount === 0
        ? "SUCCESS"
        : successCount === 0
        ? "FAILED"
        : "PARTIAL";

    dispatch(
      addSyncHistoryEntry({
        status,
        itemsProcessed: successCount + failureCount,
        totalItems,
        successCount,
        failureCount,
        duration,
      })
    );

    // Update last sync time
    dispatch(
      setSyncStatus({
        isSyncing: false,
        lastSyncTime: new Date().toISOString(),
      })
    );
  } catch (error) {
    // Handle overall sync process error
    console.error("Sync process failed:", error);

    dispatch(
      setSyncStatus({
        isSyncing: false,
        lastSyncTime: sync.lastSyncTime, // Keep the previous sync time
      })
    );

    // Add a general error
    dispatch(
      addSyncError({
        operationType: "SYNC",
        entityType: "SYSTEM",
        entityId: "SYNC_PROCESS",
        message: error.message || "Sync process failed unexpectedly",
      })
    );
  }
};

export default syncSlice.reducer;
