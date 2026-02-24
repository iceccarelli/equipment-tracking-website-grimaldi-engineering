import React, { useState, useEffect } from "react";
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
  Switch,
  FormControlLabel,
  Slider,
  RadioGroup,
  Radio,
  useTheme,
} from "@mui/material";
import {
  Palette as PaletteIcon,
  FormatSize as FormatSizeIcon,
  Contrast as ContrastIcon,
  Settings as SettingsIcon,
  Close as CloseIcon,
  Refresh as RefreshIcon,
  Check as CheckIcon,
  AccessibilityNew as AccessibilityNewIcon,
  Animation as AnimationIcon,
  ColorLens as ColorLensIcon,
  Brightness4 as Brightness4Icon,
  Brightness7 as Brightness7Icon,
  Save as SaveIcon,
} from "@mui/icons-material";
import { useThemeContext } from "../../contexts/ThemeContext";
import { HexColorPicker } from "react-colorful";

const ThemeSettings = () => {
  const theme = useTheme();
  const {
    themeSettings,
    toggleThemeMode,
    setThemeMode,
    setColorScheme,
    setFontSize,
    toggleReducedMotion,
    toggleHighContrast,
    setCustomColors,
    resetTheme,
    availableColorSchemes,
  } = useThemeContext();

  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("general");
  const [customPrimaryColor, setCustomPrimaryColor] = useState(
    themeSettings.customColors?.primary || theme.palette.primary.main
  );
  const [customSecondaryColor, setCustomSecondaryColor] = useState(
    themeSettings.customColors?.secondary || theme.palette.secondary.main
  );
  const [colorPickerOpen, setColorPickerOpen] = useState(null);

  // Update custom color state when theme changes
  useEffect(() => {
    setCustomPrimaryColor(
      themeSettings.customColors?.primary || theme.palette.primary.main
    );
    setCustomSecondaryColor(
      themeSettings.customColors?.secondary || theme.palette.secondary.main
    );
  }, [themeSettings, theme]);

  // Handle dialog open
  const handleOpen = () => {
    setOpen(true);
  };

  // Handle dialog close
  const handleClose = () => {
    setOpen(false);
    setColorPickerOpen(null);
  };

  // Handle tab change
  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  // Handle apply custom colors
  const handleApplyCustomColors = () => {
    setCustomColors({
      primary: customPrimaryColor,
      secondary: customSecondaryColor,
    });
    setColorPickerOpen(null);
  };

  // Handle color picker open
  const handleColorPickerOpen = (colorType) => {
    setColorPickerOpen(colorType);
  };

  // Handle color picker close
  const handleColorPickerClose = () => {
    setColorPickerOpen(null);
  };

  // Get color scheme label
  const getColorSchemeLabel = (scheme) => {
    return scheme.charAt(0).toUpperCase() + scheme.slice(1);
  };

  // Get font size label
  const getFontSizeLabel = (size) => {
    switch (size) {
      case "small":
        return "Small";
      case "medium":
        return "Medium";
      case "large":
        return "Large";
      case "extra-large":
        return "Extra Large";
      default:
        return "Medium";
    }
  };

  // Render color scheme options
  const renderColorSchemeOptions = () => {
    return (
      <Grid container spacing={2}>
        {availableColorSchemes.map((scheme) => (
          <Grid item key={scheme}>
            <Tooltip title={getColorSchemeLabel(scheme)}>
              <Box
                onClick={() => setColorScheme(scheme)}
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  bgcolor:
                    customThemes[scheme]?.palette.primary.main || "#1976d2",
                  cursor: "pointer",
                  border:
                    themeSettings.colorScheme === scheme
                      ? `2px solid ${theme.palette.text.primary}`
                      : "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    bgcolor:
                      customThemes[scheme]?.palette.secondary.main || "#9c27b0",
                    bottom: -5,
                    right: -5,
                    border: `2px solid ${theme.palette.background.paper}`,
                  },
                }}
              >
                {themeSettings.colorScheme === scheme && (
                  <CheckIcon sx={{ color: "#fff" }} fontSize="small" />
                )}
              </Box>
            </Tooltip>
          </Grid>
        ))}

        <Grid item>
          <Tooltip title="Custom Colors">
            <Box
              onClick={() => handleTabChange("custom")}
              sx={{
                width: 40,
                height: 40,
                borderRadius: "50%",
                background:
                  "linear-gradient(135deg, #f44336, #2196f3, #4caf50, #ff9800)",
                cursor: "pointer",
                border:
                  themeSettings.colorScheme === "custom"
                    ? `2px solid ${theme.palette.text.primary}`
                    : "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {themeSettings.colorScheme === "custom" && (
                <CheckIcon sx={{ color: "#fff" }} fontSize="small" />
              )}
            </Box>
          </Tooltip>
        </Grid>
      </Grid>
    );
  };

  return (
    <>
      <IconButton onClick={handleOpen} color="inherit">
        <SettingsIcon />
      </IconButton>

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography variant="h6">Theme Settings</Typography>
            <IconButton onClick={handleClose} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent dividers>
          <Grid container spacing={2}>
            {/* Sidebar */}
            <Grid item xs={12} md={3}>
              <Paper sx={{ p: 2 }}>
                <List component="nav" sx={{ p: 0 }}>
                  <ListItemButton
                    selected={activeTab === "general"}
                    onClick={() => handleTabChange("general")}
                  >
                    <ListItemIcon>
                      <SettingsIcon />
                    </ListItemIcon>
                    <ListItemText primary="General" />
                  </ListItemButton>

                  <ListItemButton
                    selected={activeTab === "colors"}
                    onClick={() => handleTabChange("colors")}
                  >
                    <ListItemIcon>
                      <PaletteIcon />
                    </ListItemIcon>
                    <ListItemText primary="Colors" />
                  </ListItemButton>

                  <ListItemButton
                    selected={activeTab === "typography"}
                    onClick={() => handleTabChange("typography")}
                  >
                    <ListItemIcon>
                      <FormatSizeIcon />
                    </ListItemIcon>
                    <ListItemText primary="Typography" />
                  </ListItemButton>

                  <ListItemButton
                    selected={activeTab === "accessibility"}
                    onClick={() => handleTabChange("accessibility")}
                  >
                    <ListItemIcon>
                      <AccessibilityNewIcon />
                    </ListItemIcon>
                    <ListItemText primary="Accessibility" />
                  </ListItemButton>

                  <ListItemButton
                    selected={activeTab === "custom"}
                    onClick={() => handleTabChange("custom")}
                  >
                    <ListItemIcon>
                      <ColorLensIcon />
                    </ListItemIcon>
                    <ListItemText primary="Custom Colors" />
                  </ListItemButton>
                </List>

                <Divider sx={{ my: 2 }} />

                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<RefreshIcon />}
                  onClick={resetTheme}
                >
                  Reset to Defaults
                </Button>
              </Paper>
            </Grid>

            {/* Content */}
            <Grid item xs={12} md={9}>
              <Paper sx={{ p: 3, height: "100%" }}>
                {/* General Tab */}
                {activeTab === "general" && (
                  <>
                    <Typography variant="h6" gutterBottom>
                      General Settings
                    </Typography>

                    <Box sx={{ mb: 3 }}>
                      <Typography variant="subtitle1" gutterBottom>
                        Theme Mode
                      </Typography>

                      <RadioGroup
                        value={themeSettings.mode}
                        onChange={(e) => setThemeMode(e.target.value)}
                        row
                      >
                        <FormControlLabel
                          value="light"
                          control={<Radio />}
                          label={
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                              <Brightness7Icon sx={{ mr: 1 }} />
                              Light
                            </Box>
                          }
                        />
                        <FormControlLabel
                          value="dark"
                          control={<Radio />}
                          label={
                            <Box sx={{ display: "flex", alignItems: "center" }}>
                              <Brightness4Icon sx={{ mr: 1 }} />
                              Dark
                            </Box>
                          }
                        />
                        <FormControlLabel
                          value="system"
                          control={<Radio />}
                          label="Use System Setting"
                        />
                      </RadioGroup>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box>
                      <Typography variant="subtitle1" gutterBottom>
                        Current Theme Preview
                      </Typography>

                      <Box sx={{ mt: 2 }}>
                        <Grid container spacing={2}>
                          <Grid item xs={12} sm={6}>
                            <Paper
                              elevation={3}
                              sx={{
                                p: 2,
                                bgcolor: theme.palette.background.paper,
                                color: theme.palette.text.primary,
                                border: `1px solid ${theme.palette.divider}`,
                              }}
                            >
                              <Typography
                                variant="h6"
                                color="primary"
                                gutterBottom
                              >
                                Primary Color
                              </Typography>
                              <Typography variant="body1" gutterBottom>
                                This is regular text
                              </Typography>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                This is secondary text
                              </Typography>
                              <Box sx={{ mt: 2 }}>
                                <Button
                                  variant="contained"
                                  color="primary"
                                  size="small"
                                  sx={{ mr: 1 }}
                                >
                                  Primary
                                </Button>
                                <Button
                                  variant="contained"
                                  color="secondary"
                                  size="small"
                                >
                                  Secondary
                                </Button>
                              </Box>
                            </Paper>
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <Paper
                              elevation={3}
                              sx={{
                                p: 2,
                                bgcolor: theme.palette.background.default,
                                color: theme.palette.text.primary,
                                border: `1px solid ${theme.palette.divider}`,
                              }}
                            >
                              <Typography
                                variant="h6"
                                color="secondary"
                                gutterBottom
                              >
                                Secondary Color
                              </Typography>
                              <Typography variant="body1" gutterBottom>
                                Background color
                              </Typography>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                This is secondary text
                              </Typography>
                              <Box sx={{ mt: 2 }}>
                                <Button
                                  variant="outlined"
                                  color="primary"
                                  size="small"
                                  sx={{ mr: 1 }}
                                >
                                  Outlined
                                </Button>
                                <Button
                                  variant="text"
                                  color="secondary"
                                  size="small"
                                >
                                  Text
                                </Button>
                              </Box>
                            </Paper>
                          </Grid>
                        </Grid>
                      </Box>
                    </Box>
                  </>
                )}

                {/* Colors Tab */}
                {activeTab === "colors" && (
                  <>
                    <Typography variant="h6" gutterBottom>
                      Color Scheme
                    </Typography>

                    <Box sx={{ mb: 3 }}>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        paragraph
                      >
                        Choose a predefined color scheme or create your own
                        custom colors.
                      </Typography>

                      {renderColorSchemeOptions()}
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box>
                      <Typography variant="subtitle1" gutterBottom>
                        Color Preview
                      </Typography>

                      <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={6}>
                          <Box
                            sx={{
                              p: 2,
                              bgcolor: theme.palette.primary.main,
                              color: theme.palette.primary.contrastText,
                              borderRadius: 1,
                              textAlign: "center",
                            }}
                          >
                            Primary Color
                          </Box>
                          <Box
                            sx={{
                              p: 2,
                              bgcolor: theme.palette.primary.light,
                              color: theme.palette.primary.contrastText,
                              borderRadius: 1,
                              textAlign: "center",
                              mt: 1,
                            }}
                          >
                            Primary Light
                          </Box>
                          <Box
                            sx={{
                              p: 2,
                              bgcolor: theme.palette.primary.dark,
                              color: theme.palette.primary.contrastText,
                              borderRadius: 1,
                              textAlign: "center",
                              mt: 1,
                            }}
                          >
                            Primary Dark
                          </Box>
                        </Grid>

                        <Grid item xs={6}>
                          <Box
                            sx={{
                              p: 2,
                              bgcolor: theme.palette.secondary.main,
                              color: theme.palette.secondary.contrastText,
                              borderRadius: 1,
                              textAlign: "center",
                            }}
                          >
                            Secondary Color
                          </Box>
                          <Box
                            sx={{
                              p: 2,
                              bgcolor: theme.palette.secondary.light,
                              color: theme.palette.secondary.contrastText,
                              borderRadius: 1,
                              textAlign: "center",
                              mt: 1,
                            }}
                          >
                            Secondary Light
                          </Box>
                          <Box
                            sx={{
                              p: 2,
                              bgcolor: theme.palette.secondary.dark,
                              color: theme.palette.secondary.contrastText,
                              borderRadius: 1,
                              textAlign: "center",
                              mt: 1,
                            }}
                          >
                            Secondary Dark
                          </Box>
                        </Grid>
                      </Grid>
                    </Box>
                  </>
                )}

                {/* Typography Tab */}
                {activeTab === "typography" && (
                  <>
                    <Typography variant="h6" gutterBottom>
                      Typography Settings
                    </Typography>

                    <Box sx={{ mb: 3 }}>
                      <Typography variant="subtitle1" gutterBottom>
                        Font Size
                      </Typography>

                      <FormControl fullWidth sx={{ mb: 2 }}>
                        <InputLabel>Font Size</InputLabel>
                        <Select
                          value={themeSettings.fontSize}
                          onChange={(e) => setFontSize(e.target.value)}
                          label="Font Size"
                        >
                          <MenuItem value="small">Small</MenuItem>
                          <MenuItem value="medium">Medium (Default)</MenuItem>
                          <MenuItem value="large">Large</MenuItem>
                          <MenuItem value="extra-large">Extra Large</MenuItem>
                        </Select>
                      </FormControl>

                      <Typography variant="body2" color="text.secondary">
                        Current font size:{" "}
                        {getFontSizeLabel(themeSettings.fontSize)}
                      </Typography>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box>
                      <Typography variant="subtitle1" gutterBottom>
                        Typography Preview
                      </Typography>

                      <Box sx={{ mt: 2 }}>
                        <Typography variant="h1" gutterBottom>
                          h1. Heading
                        </Typography>
                        <Typography variant="h2" gutterBottom>
                          h2. Heading
                        </Typography>
                        <Typography variant="h3" gutterBottom>
                          h3. Heading
                        </Typography>
                        <Typography variant="h4" gutterBottom>
                          h4. Heading
                        </Typography>
                        <Typography variant="h5" gutterBottom>
                          h5. Heading
                        </Typography>
                        <Typography variant="h6" gutterBottom>
                          h6. Heading
                        </Typography>
                        <Typography variant="subtitle1" gutterBottom>
                          subtitle1. Lorem ipsum dolor sit amet, consectetur
                          adipisicing elit. Quos blanditiis tenetur
                        </Typography>
                        <Typography variant="subtitle2" gutterBottom>
                          subtitle2. Lorem ipsum dolor sit amet, consectetur
                          adipisicing elit. Quos blanditiis tenetur
                        </Typography>
                        <Typography variant="body1" gutterBottom>
                          body1. Lorem ipsum dolor sit amet, consectetur
                          adipisicing elit. Quos blanditiis tenetur unde
                          suscipit, quam beatae rerum inventore consectetur,
                          neque doloribus, cupiditate numquam dignissimos
                          laborum fugiat deleniti? Eum quasi quidem quibusdam.
                        </Typography>
                        <Typography variant="body2" gutterBottom>
                          body2. Lorem ipsum dolor sit amet, consectetur
                          adipisicing elit. Quos blanditiis tenetur unde
                          suscipit, quam beatae rerum inventore consectetur,
                          neque doloribus, cupiditate numquam dignissimos
                          laborum fugiat deleniti? Eum quasi quidem quibusdam.
                        </Typography>
                        <Typography
                          variant="button"
                          display="block"
                          gutterBottom
                        >
                          button text
                        </Typography>
                        <Typography
                          variant="caption"
                          display="block"
                          gutterBottom
                        >
                          caption text
                        </Typography>
                        <Typography
                          variant="overline"
                          display="block"
                          gutterBottom
                        >
                          overline text
                        </Typography>
                      </Box>
                    </Box>
                  </>
                )}

                {/* Accessibility Tab */}
                {activeTab === "accessibility" && (
                  <>
                    <Typography variant="h6" gutterBottom>
                      Accessibility Settings
                    </Typography>

                    <Box sx={{ mb: 3 }}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={themeSettings.highContrast}
                            onChange={toggleHighContrast}
                            color="primary"
                          />
                        }
                        label={
                          <Box sx={{ display: "flex", alignItems: "center" }}>
                            <ContrastIcon sx={{ mr: 1 }} />
                            High Contrast Mode
                          </Box>
                        }
                      />

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 1, ml: 4 }}
                      >
                        Increases contrast between text and background for
                        better readability.
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 3 }}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={themeSettings.reducedMotion}
                            onChange={toggleReducedMotion}
                            color="primary"
                          />
                        }
                        label={
                          <Box sx={{ display: "flex", alignItems: "center" }}>
                            <AnimationIcon sx={{ mr: 1 }} />
                            Reduced Motion
                          </Box>
                        }
                      />

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 1, ml: 4 }}
                      >
                        Minimizes animations and transitions for users sensitive
                        to motion.
                      </Typography>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box>
                      <Typography variant="subtitle1" gutterBottom>
                        Accessibility Resources
                      </Typography>

                      <Typography variant="body2" paragraph>
                        These settings help make the application more accessible
                        to users with different needs. For more information on
                        web accessibility, visit:
                      </Typography>

                      <ul>
                        <li>
                          <Link
                            href="https://www.w3.org/WAI/"
                            target="_blank"
                            rel="noopener"
                          >
                            W3C Web Accessibility Initiative (WAI)
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="https://www.w3.org/TR/WCAG21/"
                            target="_blank"
                            rel="noopener"
                          >
                            Web Content Accessibility Guidelines (WCAG) 2.1
                          </Link>
                        </li>
                      </ul>
                    </Box>
                  </>
                )}

                {/* Custom Colors Tab */}
                {activeTab === "custom" && (
                  <>
                    <Typography variant="h6" gutterBottom>
                      Custom Colors
                    </Typography>

                    <Box sx={{ mb: 3 }}>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        paragraph
                      >
                        Create your own custom color scheme by selecting primary
                        and secondary colors.
                      </Typography>

                      <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}>
                          <Typography variant="subtitle2" gutterBottom>
                            Primary Color
                          </Typography>

                          <Box
                            sx={{
                              width: "100%",
                              height: 50,
                              bgcolor: customPrimaryColor,
                              borderRadius: 1,
                              mb: 1,
                              cursor: "pointer",
                              border: `1px solid ${theme.palette.divider}`,
                            }}
                            onClick={() => handleColorPickerOpen("primary")}
                          />

                          <TextField
                            fullWidth
                            value={customPrimaryColor}
                            onChange={(e) =>
                              setCustomPrimaryColor(e.target.value)
                            }
                            size="small"
                            label="Hex Color"
                            InputProps={{
                              startAdornment: (
                                <Box component="span" sx={{ mr: 1 }}>
                                  #
                                </Box>
                              ),
                            }}
                          />

                          {colorPickerOpen === "primary" && (
                            <Box sx={{ mt: 2, position: "relative" }}>
                              <Paper
                                elevation={3}
                                sx={{
                                  position: "absolute",
                                  zIndex: 1,
                                  p: 2,
                                }}
                              >
                                <HexColorPicker
                                  color={customPrimaryColor}
                                  onChange={setCustomPrimaryColor}
                                />
                                <Box
                                  sx={{
                                    display: "flex",
                                    justifyContent: "flex-end",
                                    mt: 2,
                                  }}
                                >
                                  <Button
                                    size="small"
                                    onClick={handleColorPickerClose}
                                  >
                                    Close
                                  </Button>
                                </Box>
                              </Paper>
                            </Box>
                          )}
                        </Grid>

                        <Grid item xs={12} sm={6}>
                          <Typography variant="subtitle2" gutterBottom>
                            Secondary Color
                          </Typography>

                          <Box
                            sx={{
                              width: "100%",
                              height: 50,
                              bgcolor: customSecondaryColor,
                              borderRadius: 1,
                              mb: 1,
                              cursor: "pointer",
                              border: `1px solid ${theme.palette.divider}`,
                            }}
                            onClick={() => handleColorPickerOpen("secondary")}
                          />

                          <TextField
                            fullWidth
                            value={customSecondaryColor}
                            onChange={(e) =>
                              setCustomSecondaryColor(e.target.value)
                            }
                            size="small"
                            label="Hex Color"
                            InputProps={{
                              startAdornment: (
                                <Box component="span" sx={{ mr: 1 }}>
                                  #
                                </Box>
                              ),
                            }}
                          />

                          {colorPickerOpen === "secondary" && (
                            <Box sx={{ mt: 2, position: "relative" }}>
                              <Paper
                                elevation={3}
                                sx={{
                                  position: "absolute",
                                  zIndex: 1,
                                  p: 2,
                                }}
                              >
                                <HexColorPicker
                                  color={customSecondaryColor}
                                  onChange={setCustomSecondaryColor}
                                />
                                <Box
                                  sx={{
                                    display: "flex",
                                    justifyContent: "flex-end",
                                    mt: 2,
                                  }}
                                >
                                  <Button
                                    size="small"
                                    onClick={handleColorPickerClose}
                                  >
                                    Close
                                  </Button>
                                </Box>
                              </Paper>
                            </Box>
                          )}
                        </Grid>
                      </Grid>

                      <Box
                        sx={{
                          mt: 3,
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        <Button
                          variant="contained"
                          onClick={handleApplyCustomColors}
                          startIcon={<SaveIcon />}
                        >
                          Apply Custom Colors
                        </Button>
                      </Box>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box>
                      <Typography variant="subtitle1" gutterBottom>
                        Preview with Custom Colors
                      </Typography>

                      <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={12} sm={6}>
                          <Paper
                            elevation={3}
                            sx={{
                              p: 2,
                              bgcolor: theme.palette.background.paper,
                              color: theme.palette.text.primary,
                            }}
                          >
                            <Box
                              sx={{
                                width: "100%",
                                height: 40,
                                bgcolor: customPrimaryColor,
                                borderRadius: 1,
                                mb: 2,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#fff",
                              }}
                            >
                              Primary Color
                            </Box>

                            <Typography variant="body2" gutterBottom>
                              This is how text will look with your custom
                              colors.
                            </Typography>

                            <Button
                              variant="contained"
                              sx={{
                                bgcolor: customPrimaryColor,
                                "&:hover": {
                                  bgcolor: customPrimaryColor,
                                  filter: "brightness(0.9)",
                                },
                              }}
                              size="small"
                            >
                              Primary Button
                            </Button>
                          </Paper>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                          <Paper
                            elevation={3}
                            sx={{
                              p: 2,
                              bgcolor: theme.palette.background.paper,
                              color: theme.palette.text.primary,
                            }}
                          >
                            <Box
                              sx={{
                                width: "100%",
                                height: 40,
                                bgcolor: customSecondaryColor,
                                borderRadius: 1,
                                mb: 2,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#fff",
                              }}
                            >
                              Secondary Color
                            </Box>

                            <Typography variant="body2" gutterBottom>
                              Secondary color will be used for accents and
                              highlights.
                            </Typography>

                            <Button
                              variant="contained"
                              sx={{
                                bgcolor: customSecondaryColor,
                                "&:hover": {
                                  bgcolor: customSecondaryColor,
                                  filter: "brightness(0.9)",
                                },
                              }}
                              size="small"
                            >
                              Secondary Button
                            </Button>
                          </Paper>
                        </Grid>
                      </Grid>
                    </Box>
                  </>
                )}
              </Paper>
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

// Custom themes reference for the component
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

// Import missing components
import {
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Link,
} from "@mui/material";

export default ThemeSettings;
