import React, { createContext, useState, useEffect, useContext } from "react";
import {
  ThemeProvider as MuiThemeProvider,
  createTheme,
} from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import useMediaQuery from "@mui/material/useMediaQuery";

// Create context
export const ThemeContext = createContext();

// Theme options
const lightTheme = {
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2",
      light: "#42a5f5",
      dark: "#1565c0",
      contrastText: "#fff",
    },
    secondary: {
      main: "#9c27b0",
      light: "#ba68c8",
      dark: "#7b1fa2",
      contrastText: "#fff",
    },
    background: {
      default: "#f5f5f5",
      paper: "#ffffff",
    },
    text: {
      primary: "rgba(0, 0, 0, 0.87)",
      secondary: "rgba(0, 0, 0, 0.6)",
      disabled: "rgba(0, 0, 0, 0.38)",
    },
    divider: "rgba(0, 0, 0, 0.12)",
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 500,
    },
    h2: {
      fontWeight: 500,
    },
    h3: {
      fontWeight: 500,
    },
    h4: {
      fontWeight: 500,
    },
    h5: {
      fontWeight: 500,
    },
    h6: {
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 8,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: {
          borderRadius: 12,
        },
      },
    },
  },
};

const darkTheme = {
  palette: {
    mode: "dark",
    primary: {
      main: "#90caf9",
      light: "#e3f2fd",
      dark: "#42a5f5",
      contrastText: "rgba(0, 0, 0, 0.87)",
    },
    secondary: {
      main: "#ce93d8",
      light: "#f3e5f5",
      dark: "#ab47bc",
      contrastText: "rgba(0, 0, 0, 0.87)",
    },
    background: {
      default: "#121212",
      paper: "#1e1e1e",
    },
    text: {
      primary: "#ffffff",
      secondary: "rgba(255, 255, 255, 0.7)",
      disabled: "rgba(255, 255, 255, 0.5)",
    },
    divider: "rgba(255, 255, 255, 0.12)",
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 8,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.3)",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: {
          borderRadius: 12,
        },
      },
    },
  },
};

// Custom themes
const customThemes = {
  blue: {
    palette: {
      primary: { main: "#1976d2" },
      secondary: { main: "#9c27b0" },
    },
  },
  green: {
    palette: {
      primary: { main: "#2e7d32" },
      secondary: { main: "#f57c00" },
    },
  },
  purple: {
    palette: {
      primary: { main: "#673ab7" },
      secondary: { main: "#00bcd4" },
    },
  },
  orange: {
    palette: {
      primary: { main: "#ed6c02" },
      secondary: { main: "#2196f3" },
    },
  },
  red: {
    palette: {
      primary: { main: "#d32f2f" },
      secondary: { main: "#4caf50" },
    },
  },
};

export const ThemeProvider = ({ children }) => {
  // Check if user prefers dark mode
  const prefersDarkMode = useMediaQuery("(prefers-color-scheme: dark)");

  // Get saved theme settings from localStorage
  const getSavedThemeSettings = () => {
    try {
      const savedSettings = localStorage.getItem("themeSettings");
      return savedSettings ? JSON.parse(savedSettings) : null;
    } catch (error) {
      console.error("Error reading theme settings from localStorage:", error);
      return null;
    }
  };

  // Initialize state with saved settings or defaults
  const [themeSettings, setThemeSettings] = useState(() => {
    const savedSettings = getSavedThemeSettings();
    return (
      savedSettings || {
        mode: prefersDarkMode ? "dark" : "light",
        colorScheme: "blue",
        fontSize: "medium",
        reducedMotion: false,
        highContrast: false,
        customColors: null,
      }
    );
  });

  // Save settings to localStorage when they change
  useEffect(() => {
    try {
      localStorage.setItem("themeSettings", JSON.stringify(themeSettings));
    } catch (error) {
      console.error("Error saving theme settings to localStorage:", error);
    }
  }, [themeSettings]);

  // Update theme when system preference changes
  useEffect(() => {
    if (themeSettings.mode === "system") {
      setThemeSettings((prev) => ({
        ...prev,
        mode: prefersDarkMode ? "dark" : "light",
      }));
    }
  }, [prefersDarkMode]);

  // Create theme based on current settings
  const theme = React.useMemo(() => {
    // Start with the base theme
    const baseTheme = themeSettings.mode === "dark" ? darkTheme : lightTheme;

    // Apply color scheme
    let themeOptions = { ...baseTheme };
    if (themeSettings.colorScheme && customThemes[themeSettings.colorScheme]) {
      themeOptions = {
        ...themeOptions,
        palette: {
          ...themeOptions.palette,
          primary: customThemes[themeSettings.colorScheme].palette.primary,
          secondary: customThemes[themeSettings.colorScheme].palette.secondary,
        },
      };
    }

    // Apply custom colors if provided
    if (themeSettings.customColors) {
      themeOptions = {
        ...themeOptions,
        palette: {
          ...themeOptions.palette,
          primary: {
            ...themeOptions.palette.primary,
            main:
              themeSettings.customColors.primary ||
              themeOptions.palette.primary.main,
          },
          secondary: {
            ...themeOptions.palette.secondary,
            main:
              themeSettings.customColors.secondary ||
              themeOptions.palette.secondary.main,
          },
        },
      };
    }

    // Apply font size
    const fontSizeMultiplier =
      {
        small: 0.875,
        medium: 1,
        large: 1.125,
        "extra-large": 1.25,
      }[themeSettings.fontSize] || 1;

    themeOptions = {
      ...themeOptions,
      typography: {
        ...themeOptions.typography,
        fontSize: 14 * fontSizeMultiplier,
      },
    };

    // Apply high contrast if enabled
    if (themeSettings.highContrast) {
      themeOptions = {
        ...themeOptions,
        palette: {
          ...themeOptions.palette,
          text: {
            primary: themeSettings.mode === "dark" ? "#ffffff" : "#000000",
            secondary: themeSettings.mode === "dark" ? "#ffffff" : "#000000",
            disabled:
              themeSettings.mode === "dark"
                ? "rgba(255, 255, 255, 0.7)"
                : "rgba(0, 0, 0, 0.7)",
          },
          background: {
            default: themeSettings.mode === "dark" ? "#000000" : "#ffffff",
            paper: themeSettings.mode === "dark" ? "#121212" : "#ffffff",
          },
          divider:
            themeSettings.mode === "dark"
              ? "rgba(255, 255, 255, 0.3)"
              : "rgba(0, 0, 0, 0.3)",
        },
      };
    }

    // Apply reduced motion if enabled
    if (themeSettings.reducedMotion) {
      themeOptions = {
        ...themeOptions,
        transitions: {
          create: () => "none",
        },
      };
    }

    return createTheme(themeOptions);
  }, [themeSettings, prefersDarkMode]);

  // Toggle theme mode
  const toggleThemeMode = () => {
    setThemeSettings((prev) => ({
      ...prev,
      mode: prev.mode === "light" ? "dark" : "light",
    }));
  };

  // Set theme mode
  const setThemeMode = (mode) => {
    setThemeSettings((prev) => ({
      ...prev,
      mode,
    }));
  };

  // Set color scheme
  const setColorScheme = (colorScheme) => {
    setThemeSettings((prev) => ({
      ...prev,
      colorScheme,
      // Reset custom colors when selecting a predefined scheme
      customColors: null,
    }));
  };

  // Set font size
  const setFontSize = (fontSize) => {
    setThemeSettings((prev) => ({
      ...prev,
      fontSize,
    }));
  };

  // Toggle reduced motion
  const toggleReducedMotion = () => {
    setThemeSettings((prev) => ({
      ...prev,
      reducedMotion: !prev.reducedMotion,
    }));
  };

  // Toggle high contrast
  const toggleHighContrast = () => {
    setThemeSettings((prev) => ({
      ...prev,
      highContrast: !prev.highContrast,
    }));
  };

  // Set custom colors
  const setCustomColors = (colors) => {
    setThemeSettings((prev) => ({
      ...prev,
      customColors: colors,
      colorScheme: "custom",
    }));
  };

  // Reset theme to defaults
  const resetTheme = () => {
    setThemeSettings({
      mode: prefersDarkMode ? "dark" : "light",
      colorScheme: "blue",
      fontSize: "medium",
      reducedMotion: false,
      highContrast: false,
      customColors: null,
    });
  };

  // Context value
  const contextValue = {
    theme,
    themeSettings,
    toggleThemeMode,
    setThemeMode,
    setColorScheme,
    setFontSize,
    toggleReducedMotion,
    toggleHighContrast,
    setCustomColors,
    resetTheme,
    availableColorSchemes: Object.keys(customThemes),
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};

// Custom hook to use the theme context
// Export with the name that's being used in App.js
export const useTheme = () => useContext(ThemeContext);

export const useThemeContext = () => useContext(ThemeContext);

export default ThemeProvider;
