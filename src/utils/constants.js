// Application constants
export const APP_NAME = "Equipment Tracking";
export const APP_VERSION = "1.0.0";

// API endpoints (for future implementation)
export const API_BASE_URL =
  process.env.REACT_APP_API_URL || "https://api.example.com";
export const API_TIMEOUT = 30000; // 30 seconds

// Authentication
export const AUTH_TOKEN_KEY = "auth_token";
export const REFRESH_TOKEN_KEY = "refresh_token";
export const TOKEN_EXPIRY_KEY = "token_expiry";

// Equipment status options
export const EQUIPMENT_STATUS = {
  OPERATIONAL: "operational",
  MAINTENANCE: "maintenance",
  REPAIR: "repair",
  INSPECTION: "inspection",
  INACTIVE: "inactive",
};

// Equipment status colors
export const STATUS_COLORS = {
  operational: "#4caf50", // green
  maintenance: "#ff9800", // orange
  repair: "#f44336", // red
  inspection: "#2196f3", // blue
  inactive: "#9e9e9e", // gray
};

// Maintenance types
export const MAINTENANCE_TYPES = [
  "Preventive",
  "Corrective",
  "Predictive",
  "Condition-based",
  "Emergency",
];

// Board types
export const BOARD_TYPES = [
  "maintenance",
  "inventory",
  "planning",
  "documentation",
  "custom",
];

// Board item types
export const BOARD_ITEM_TYPES = {
  NOTE: "note",
  CHECKLIST: "checklist",
  FILE: "file",
  LINK: "link",
};

// User roles
export const USER_ROLES = {
  ADMIN: "admin",
  MANAGER: "manager",
  TECHNICIAN: "technician",
  VIEWER: "viewer",
};

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [5, 10, 25, 50, 100];

// Theme
export const THEME_MODES = {
  LIGHT: "light",
  DARK: "dark",
};

// Local storage keys
export const STORAGE_KEYS = {
  THEME: "equipment_tracking_theme",
  USER_SETTINGS: "equipment_tracking_user_settings",
  LAST_SYNC: "equipment_tracking_last_sync",
};

// Demo mode
export const DEMO_MODE_KEY = "demo_mode";
export const DEMO_TIMEOUT = 60 * 60 * 1000; // 1 hour
