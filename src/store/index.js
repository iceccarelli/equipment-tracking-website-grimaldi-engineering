import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "redux";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

// Import reducers
import authReducer from "./slices/authSlice";
import equipmentReducer from "./slices/equipmentSlice";
import maintenanceReducer from "./slices/maintenanceSlice";
import boardsReducer from "./slices/boardsSlice";
import teamsReducer from "./slices/teamsSlice";
import uiReducer from "./slices/uiSlice";
import themeReducer from "./slices/themeSlice";
import syncReducer from "./slices/syncSlice";

// Configure persist
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth", "equipment", "maintenance", "boards", "teams", "theme"], // Only persist these reducers
};

// Combine reducers
const rootReducer = combineReducers({
  auth: authReducer,
  equipment: equipmentReducer,
  maintenance: maintenanceReducer,
  boards: boardsReducer,
  teams: teamsReducer,
  ui: uiReducer,
  theme: themeReducer,
  sync: syncReducer,
});

// Create persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});

// Create persistor
export const persistor = persistStore(store);

export default store;
