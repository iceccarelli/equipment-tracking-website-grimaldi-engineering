import React, { useState, useEffect } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  Container,
  Grid,
  Paper,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  TextField,
  InputAdornment,
  IconButton,
  Chip,
  useMediaQuery,
  AppBar,
  Toolbar,
  Drawer,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Tabs,
  Tab,
  Fade,
  Slide,
  Zoom,
  alpha,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  Menu as MenuIcon,
  Search as SearchIcon,
  ArrowForward as ArrowForwardIcon,
  Check as CheckIcon,
  ExpandMore as ExpandMoreIcon,
  Dashboard as DashboardIcon,
  Storage as StorageIcon,
  Build as BuildIcon,
  Assignment as AssignmentIcon,
  Settings as SettingsIcon,
  Notifications as NotificationsIcon,
  Person as PersonIcon,
  Login as LoginIcon,
  LightMode as LightModeIcon,
  DarkMode as DarkModeIcon,
  Close as CloseIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  KeyboardArrowRight as KeyboardArrowRightIcon,
  PlayArrow as PlayArrowIcon,
} from "@mui/icons-material";
import { useThemeContext } from "../contexts/ThemeContext";
import { useAuth } from "../contexts/AuthProvider";

// Mock images
const heroImage =
  "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80";
const featureImage1 =
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80";
const featureImage2 =
  "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80";
const featureImage3 =
  "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80";

// Testimonial avatars
const avatar1 = "https://randomuser.me/api/portraits/women/32.jpg";
const avatar2 = "https://randomuser.me/api/portraits/men/44.jpg";
const avatar3 = "https://randomuser.me/api/portraits/women/68.jpg";

// Company logos
const companyLogos = [
  "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/2560px-Google_2015_logo.svg.png",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/2560px-IBM_logo.svg.png",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/2560px-Amazon_logo.svg.png",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/2560px-Netflix_2015_logo.svg.png",
];

const LandingPage = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useThemeContext();
  const { isAuthenticated } = useAuth();
  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down("md"));
  const isTablet = useMediaQuery(muiTheme.breakpoints.down("lg"));

  // Local state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pricingTabValue, setPricingTabValue] = useState(0);
  const [visibleSections, setVisibleSections] = useState({
    hero: false,
    features: false,
    statistics: false,
    testimonials: false,
    pricing: false,
    faq: false,
    cta: false,
  });

  // Handle scroll animations
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { id: "hero", offset: 0 },
        { id: "features", offset: 300 },
        { id: "statistics", offset: 600 },
        { id: "testimonials", offset: 900 },
        { id: "pricing", offset: 1200 },
        { id: "faq", offset: 1500 },
        { id: "cta", offset: 1800 },
      ];

      const scrollPosition = window.scrollY;

      const newVisibleSections = { ...visibleSections };

      sections.forEach((section) => {
        if (scrollPosition > section.offset) {
          newVisibleSections[section.id] = true;
        }
      });

      setVisibleSections(newVisibleSections);
    };

    // Set hero section visible immediately
    setVisibleSections((prev) => ({ ...prev, hero: true }));

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle pricing tab change
  const handlePricingTabChange = (event, newValue) => {
    setPricingTabValue(newValue);
  };

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // Handle login click
  const handleLoginClick = () => {
    navigate("/login");
  };

  // Handle get started click
  const handleGetStartedClick = () => {
    if (isAuthenticated) {
      navigate("/dashboard");
    } else {
      navigate("/signup");
    }
  };

  return (
    <Box sx={{ overflow: "hidden" }}>
      {/* Header */}
      <AppBar
        position="fixed"
        color="default"
        elevation={0}
        sx={{
          bgcolor: alpha(muiTheme.palette.background.paper, 0.8),
          backdropFilter: "blur(20px)",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            {/* Logo */}
            <Box
              component={RouterLink}
              to="/"
              sx={{
                display: "flex",
                alignItems: "center",
                textDecoration: "none",
                color: "inherit",
                mr: 4,
              }}
            >
              <StorageIcon sx={{ mr: 1, color: "primary.main" }} />
              <Typography
                variant="h6"
                noWrap
                sx={{
                  fontWeight: 700,
                  letterSpacing: ".1rem",
                  color: "inherit",
                  textDecoration: "none",
                }}
              >
                EQUIPMENT TRACKER
              </Typography>
            </Box>

            {/* Desktop Navigation */}
            {!isMobile && (
              <Box sx={{ flexGrow: 1, display: "flex" }}>
                <Button color="inherit" sx={{ mx: 1 }} href="#features">
                  Features
                </Button>
                <Button color="inherit" sx={{ mx: 1 }} href="#pricing">
                  Pricing
                </Button>
                <Button color="inherit" sx={{ mx: 1 }} href="#testimonials">
                  Testimonials
                </Button>
                <Button color="inherit" sx={{ mx: 1 }} href="#faq">
                  FAQ
                </Button>
                <Button
                  color="inherit"
                  sx={{ mx: 1 }}
                  component={RouterLink}
                  to="/contact"
                >
                  Contact
                </Button>
              </Box>
            )}

            {/* Right side buttons */}
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <IconButton
                onClick={toggleTheme}
                color="inherit"
                sx={{ ml: 1 }}
                aria-label="toggle theme"
              >
                {theme === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
              </IconButton>

              {!isMobile && (
                <>
                  <Button
                    color="inherit"
                    onClick={handleLoginClick}
                    startIcon={<LoginIcon />}
                    sx={{ ml: 2 }}
                  >
                    Login
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleGetStartedClick}
                    sx={{ ml: 2 }}
                  >
                    Get Started
                  </Button>
                </>
              )}

              {isMobile && (
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  edge="end"
                  onClick={toggleMobileMenu}
                  sx={{ ml: 1 }}
                >
                  <MenuIcon />
                </IconButton>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Menu Drawer */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={toggleMobileMenu}
        sx={{
          "& .MuiDrawer-paper": {
            width: "80%",
            maxWidth: 360,
            boxSizing: "border-box",
          },
        }}
      >
        <Box
          sx={{
            p: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="h6" fontWeight="bold">
            Menu
          </Typography>
          <IconButton onClick={toggleMobileMenu}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        <List>
          <ListItem
            button
            component="a"
            href="#features"
            onClick={toggleMobileMenu}
          >
            <ListItemText primary="Features" />
          </ListItem>
          <ListItem
            button
            component="a"
            href="#pricing"
            onClick={toggleMobileMenu}
          >
            <ListItemText primary="Pricing" />
          </ListItem>
          <ListItem
            button
            component="a"
            href="#testimonials"
            onClick={toggleMobileMenu}
          >
            <ListItemText primary="Testimonials" />
          </ListItem>
          <ListItem button component="a" href="#faq" onClick={toggleMobileMenu}>
            <ListItemText primary="FAQ" />
          </ListItem>
          <ListItem
            button
            component={RouterLink}
            to="/contact"
            onClick={toggleMobileMenu}
          >
            <ListItemText primary="Contact" />
          </ListItem>
        </List>
        <Divider />
        <Box sx={{ p: 2 }}>
          <Button
            fullWidth
            variant="outlined"
            color="primary"
            onClick={handleLoginClick}
            startIcon={<LoginIcon />}
            sx={{ mb: 2 }}
          >
            Login
          </Button>
          <Button
            fullWidth
            variant="contained"
            color="primary"
            onClick={handleGetStartedClick}
          >
            Get Started
          </Button>
        </Box>
      </Drawer>

      {/* Hero Section */}
      <Box
        id="hero"
        sx={{
          position: "relative",
          height: { xs: "auto", md: "100vh" },
          minHeight: { xs: 500, md: 700 },
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          pt: { xs: 10, sm: 12 },
        }}
      >
        {/* Background Image with Overlay */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: -1,
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              bgcolor: "background.default",
              opacity: 0.85,
              zIndex: 1,
            },
          }}
        >
          <Box
            component="img"
            src={heroImage}
            alt="Hero background"
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.6,
            }}
          />
        </Box>

        <Container maxWidth="xl">
          <Fade in={visibleSections.hero} timeout={1000}>
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={6}>
                <Typography
                  variant="h1"
                  component="h1"
                  sx={{
                    fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4rem" },
                    fontWeight: 800,
                    lineHeight: 1.2,
                    mb: 2,
                  }}
                >
                  Manage Your Equipment
                  <Box component="span" sx={{ color: "primary.main" }}>
                    {" "}
                    Effortlessly
                  </Box>
                </Typography>

                <Typography
                  variant="h5"
                  color="text.secondary"
                  sx={{ mb: 4, maxWidth: 600 }}
                >
                  Track maintenance, monitor performance, and optimize your
                  equipment management with our comprehensive solution.
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                  <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    onClick={handleGetStartedClick}
                    sx={{
                      py: 1.5,
                      px: 4,
                      fontSize: "1.1rem",
                      borderRadius: 2,
                    }}
                  >
                    Get Started
                  </Button>

                  <Button
                    variant="outlined"
                    color="primary"
                    size="large"
                    startIcon={<PlayArrowIcon />}
                    sx={{
                      py: 1.5,
                      px: 4,
                      fontSize: "1.1rem",
                      borderRadius: 2,
                    }}
                  >
                    Watch Demo
                  </Button>
                </Box>

                <Box
                  sx={{
                    mt: 4,
                    display: "flex",
                    alignItems: "center",
                    flexWrap: "wrap",
                  }}
                >
                  <Box sx={{ display: "flex", mr: 2 }}>
                    {[1, 2, 3, 4, 5].map((_, index) => (
                      <Avatar
                        key={index}
                        alt={`User ${index + 1}`}
                        src={`https://randomuser.me/api/portraits/${
                          index % 2 === 0 ? "women" : "men"
                        }/${20 + index}.jpg`}
                        sx={{
                          width: 32,
                          height: 32,
                          border: "2px solid",
                          borderColor: "background.paper",
                          ml: index > 0 ? -1.5 : 0,
                        }}
                      />
                    ))}
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    <Box
                      component="span"
                      sx={{ fontWeight: "bold", color: "primary.main" }}
                    >
                      5,000+
                    </Box>{" "}
                    companies trust us
                  </Typography>
                </Box>
              </Grid>

              <Grid
                item
                xs={12}
                md={6}
                sx={{ display: { xs: "none", md: "block" } }}
              >
                <Box
                  sx={{
                    position: "relative",
                    height: 500,
                    width: "100%",
                    borderRadius: 4,
                    overflow: "hidden",
                    boxShadow: 20,
                    transform: "perspective(1500px) rotateY(-15deg)",
                    transition: "transform 0.5s ease",
                    "&:hover": {
                      transform: "perspective(1500px) rotateY(-5deg)",
                    },
                  }}
                >
                  <Box
                    component="img"
                    src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                    alt="Equipment Tracking Dashboard"
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </Box>
              </Grid>
            </Grid>
          </Fade>
        </Container>
      </Box>

      {/* Trusted By Section */}
      <Box
        sx={{
          py: 6,
          bgcolor: "background.paper",
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Container maxWidth="xl">
          <Typography
            variant="subtitle1"
            align="center"
            color="text.secondary"
            gutterBottom
          >
            TRUSTED BY INDUSTRY LEADERS
          </Typography>

          <Grid
            container
            spacing={4}
            justifyContent="center"
            alignItems="center"
            sx={{ mt: 2 }}
          >
            {companyLogos.map((logo, index) => (
              <Grid item key={index} xs={6} sm={4} md={2}>
                <Box
                  component="img"
                  src={logo}
                  alt={`Company logo ${index + 1}`}
                  sx={{
                    maxWidth: "100%",
                    height: 40,
                    objectFit: "contain",
                    filter:
                      theme === "dark"
                        ? "brightness(0) invert(0.8)"
                        : "grayscale(100%)",
                    opacity: 0.7,
                    transition: "opacity 0.3s ease, filter 0.3s ease",
                    "&:hover": {
                      opacity: 1,
                      filter:
                        theme === "dark"
                          ? "brightness(0) invert(1)"
                          : "grayscale(0%)",
                    },
                  }}
                />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Box
        id="features"
        sx={{
          py: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="xl">
          <Fade in={visibleSections.features} timeout={1000}>
            <Box>
              <Typography
                variant="overline"
                color="primary"
                align="center"
                sx={{ display: "block", mb: 1 }}
              >
                POWERFUL FEATURES
              </Typography>

              <Typography
                variant="h2"
                component="h2"
                align="center"
                sx={{
                  fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
                  fontWeight: 700,
                  mb: 2,
                }}
              >
                Everything You Need to Manage Your Equipment
              </Typography>

              <Typography
                variant="h6"
                align="center"
                color="text.secondary"
                sx={{ maxWidth: 800, mx: "auto", mb: 8 }}
              >
                Our comprehensive platform provides all the tools you need to
                track, maintain, and optimize your equipment fleet.
              </Typography>

              <Grid container spacing={4}>
                <Grid item xs={12} md={4}>
                  <Slide
                    direction="up"
                    in={visibleSections.features}
                    timeout={500}
                  >
                    <Card
                      elevation={4}
                      sx={{
                        height: "100%",
                        borderRadius: 4,
                        overflow: "hidden",
                        transition: "transform 0.3s ease, box-shadow 0.3s ease",
                        "&:hover": {
                          transform: "translateY(-8px)",
                          boxShadow: 8,
                        },
                      }}
                    >
                      <CardMedia
                        component="img"
                        height="200"
                        image={featureImage1}
                        alt="Equipment Tracking"
                      />
                      <CardContent sx={{ p: 3 }}>
                        <Typography
                          variant="h5"
                          component="h3"
                          gutterBottom
                          fontWeight="bold"
                        >
                          Equipment Tracking
                        </Typography>
                        <Typography
                          variant="body1"
                          color="text.secondary"
                          paragraph
                        >
                          Keep track of all your equipment in one place. Monitor
                          location, status, and performance metrics in
                          real-time.
                        </Typography>
                        <List disablePadding>
                          {[
                            "Real-time status monitoring",
                            "Location tracking",
                            "Performance metrics",
                            "Custom fields",
                          ].map((item, index) => (
                            <ListItem
                              key={index}
                              disablePadding
                              sx={{ py: 0.5 }}
                            >
                              <ListItemIcon sx={{ minWidth: 36 }}>
                                <CheckIcon color="primary" fontSize="small" />
                              </ListItemIcon>
                              <ListItemText primary={item} />
                            </ListItem>
                          ))}
                        </List>
                      </CardContent>
                      <CardActions sx={{ p: 3, pt: 0 }}>
                        <Button
                          endIcon={<ArrowForwardIcon />}
                          component={RouterLink}
                          to="/features/tracking"
                        >
                          Learn More
                        </Button>
                      </CardActions>
                    </Card>
                  </Slide>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Slide
                    direction="up"
                    in={visibleSections.features}
                    timeout={700}
                  >
                    <Card
                      elevation={4}
                      sx={{
                        height: "100%",
                        borderRadius: 4,
                        overflow: "hidden",
                        transition: "transform 0.3s ease, box-shadow 0.3s ease",
                        "&:hover": {
                          transform: "translateY(-8px)",
                          boxShadow: 8,
                        },
                      }}
                    >
                      <CardMedia
                        component="img"
                        height="200"
                        image={featureImage2}
                        alt="Maintenance Management"
                      />
                      <CardContent sx={{ p: 3 }}>
                        <Typography
                          variant="h5"
                          component="h3"
                          gutterBottom
                          fontWeight="bold"
                        >
                          Maintenance Management
                        </Typography>
                        <Typography
                          variant="body1"
                          color="text.secondary"
                          paragraph
                        >
                          Schedule and track maintenance activities. Receive
                          alerts for upcoming maintenance and track service
                          history.
                        </Typography>
                        <List disablePadding>
                          {[
                            "Maintenance scheduling",
                            "Service history tracking",
                            "Automated alerts",
                            "Cost tracking",
                          ].map((item, index) => (
                            <ListItem
                              key={index}
                              disablePadding
                              sx={{ py: 0.5 }}
                            >
                              <ListItemIcon sx={{ minWidth: 36 }}>
                                <CheckIcon color="primary" fontSize="small" />
                              </ListItemIcon>
                              <ListItemText primary={item} />
                            </ListItem>
                          ))}
                        </List>
                      </CardContent>
                      <CardActions sx={{ p: 3, pt: 0 }}>
                        <Button
                          endIcon={<ArrowForwardIcon />}
                          component={RouterLink}
                          to="/features/maintenance"
                        >
                          Learn More
                        </Button>
                      </CardActions>
                    </Card>
                  </Slide>
                </Grid>

                <Grid item xs={12} md={4}>
                  <Slide
                    direction="up"
                    in={visibleSections.features}
                    timeout={900}
                  >
                    <Card
                      elevation={4}
                      sx={{
                        height: "100%",
                        borderRadius: 4,
                        overflow: "hidden",
                        transition: "transform 0.3s ease, box-shadow 0.3s ease",
                        "&:hover": {
                          transform: "translateY(-8px)",
                          boxShadow: 8,
                        },
                      }}
                    >
                      <CardMedia
                        component="img"
                        height="200"
                        image={featureImage3}
                        alt="Reporting & Analytics"
                      />
                      <CardContent sx={{ p: 3 }}>
                        <Typography
                          variant="h5"
                          component="h3"
                          gutterBottom
                          fontWeight="bold"
                        >
                          Reporting & Analytics
                        </Typography>
                        <Typography
                          variant="body1"
                          color="text.secondary"
                          paragraph
                        >
                          Generate comprehensive reports and gain insights into
                          your equipment performance and maintenance costs.
                        </Typography>
                        <List disablePadding>
                          {[
                            "Custom reports",
                            "Cost analysis",
                            "Performance trends",
                            "Downtime tracking",
                          ].map((item, index) => (
                            <ListItem
                              key={index}
                              disablePadding
                              sx={{ py: 0.5 }}
                            >
                              <ListItemIcon sx={{ minWidth: 36 }}>
                                <CheckIcon color="primary" fontSize="small" />
                              </ListItemIcon>
                              <ListItemText primary={item} />
                            </ListItem>
                          ))}
                        </List>
                      </CardContent>
                      <CardActions sx={{ p: 3, pt: 0 }}>
                        <Button
                          endIcon={<ArrowForwardIcon />}
                          component={RouterLink}
                          to="/features/reporting"
                        >
                          Learn More
                        </Button>
                      </CardActions>
                    </Card>
                  </Slide>
                </Grid>
              </Grid>

              <Box sx={{ mt: 8, textAlign: "center" }}>
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  component={RouterLink}
                  to="/features"
                  endIcon={<ArrowForwardIcon />}
                  sx={{ py: 1.5, px: 4 }}
                >
                  Explore All Features
                </Button>
              </Box>
            </Box>
          </Fade>
        </Container>
      </Box>

      {/* Statistics Section */}
      <Box
        sx={{
          py: { xs: 8, md: 12 },
          bgcolor: "background.paper",
          borderTop: 1,
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Container maxWidth="xl">
          <Fade in={visibleSections.statistics} timeout={1000}>
            <Grid container spacing={4} justifyContent="center">
              {[
                {
                  number: "5,000+",
                  label: "Companies",
                  icon: <StorageIcon fontSize="large" color="primary" />,
                },
                {
                  number: "250,000+",
                  label: "Equipment Items",
                  icon: <BuildIcon fontSize="large" color="primary" />,
                },
                {
                  number: "1.5M+",
                  label: "Maintenance Logs",
                  icon: <AssignmentIcon fontSize="large" color="primary" />,
                },
                {
                  number: "99.9%",
                  label: "Uptime",
                  icon: <DashboardIcon fontSize="large" color="primary" />,
                },
              ].map((stat, index) => (
                <Grid item xs={6} md={3} key={index}>
                  <Zoom
                    in={visibleSections.statistics}
                    timeout={500 + index * 200}
                  >
                    <Box
                      sx={{
                        textAlign: "center",
                        p: 3,
                        height: "100%",
                      }}
                    >
                      <Box sx={{ mb: 2 }}>{stat.icon}</Box>
                      <Typography
                        variant="h3"
                        component="div"
                        sx={{
                          fontWeight: 700,
                          mb: 1,
                          fontSize: { xs: "2rem", md: "2.5rem" },
                        }}
                      >
                        {stat.number}
                      </Typography>
                      <Typography variant="h6" color="text.secondary">
                        {stat.label}
                      </Typography>
                    </Box>
                  </Zoom>
                </Grid>
              ))}
            </Grid>
          </Fade>
        </Container>
      </Box>

      {/* Testimonials Section */}
      <Box
        id="testimonials"
        sx={{
          py: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="xl">
          <Fade in={visibleSections.testimonials} timeout={1000}>
            <Box>
              <Typography
                variant="overline"
                color="primary"
                align="center"
                sx={{ display: "block", mb: 1 }}
              >
                TESTIMONIALS
              </Typography>

              <Typography
                variant="h2"
                component="h2"
                align="center"
                sx={{
                  fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
                  fontWeight: 700,
                  mb: 2,
                }}
              >
                What Our Customers Say
              </Typography>

              <Typography
                variant="h6"
                align="center"
                color="text.secondary"
                sx={{ maxWidth: 800, mx: "auto", mb: 8 }}
              >
                Don't just take our word for it. See what industry leaders have
                to say about our equipment tracking solution.
              </Typography>

              <Grid container spacing={4}>
                {[
                  {
                    quote:
                      "Equipment Tracker has revolutionized how we manage our fleet. We've reduced downtime by 35% and maintenance costs by 28% in just six months.",
                    name: "Sarah Johnson",
                    title: "Operations Director, Global Manufacturing Inc.",
                    avatar: avatar1,
                  },
                  {
                    quote:
                      "The maintenance scheduling feature alone has saved us countless hours and prevented several major equipment failures. The ROI has been incredible.",
                    name: "Michael Chen",
                    title: "Fleet Manager, Logistics Solutions",
                    avatar: avatar2,
                  },
                  {
                    quote:
                      "As a construction company with equipment across multiple sites, Equipment Tracker gives us the visibility we need. The mobile app is a game-changer for our field teams.",
                    name: "Emily Rodriguez",
                    title: "CTO, BuildRight Construction",
                    avatar: avatar3,
                  },
                ].map((testimonial, index) => (
                  <Grid item xs={12} md={4} key={index}>
                    <Slide
                      direction="up"
                      in={visibleSections.testimonials}
                      timeout={500 + index * 200}
                    >
                      <Card
                        elevation={4}
                        sx={{
                          height: "100%",
                          borderRadius: 4,
                          p: 3,
                          display: "flex",
                          flexDirection: "column",
                          transition:
                            "transform 0.3s ease, box-shadow 0.3s ease",
                          "&:hover": {
                            transform: "translateY(-8px)",
                            boxShadow: 8,
                          },
                        }}
                      >
                        <Box
                          sx={{
                            mb: 3,
                            fontSize: "2rem",
                            color: "primary.main",
                          }}
                        >
                          "
                        </Box>
                        <Typography variant="body1" paragraph sx={{ flex: 1 }}>
                          {testimonial.quote}
                        </Typography>
                        <Box
                          sx={{ display: "flex", alignItems: "center", mt: 2 }}
                        >
                          <Avatar
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            sx={{ width: 56, height: 56, mr: 2 }}
                          />
                          <Box>
                            <Typography variant="subtitle1" fontWeight="bold">
                              {testimonial.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {testimonial.title}
                            </Typography>
                          </Box>
                        </Box>
                      </Card>
                    </Slide>
                  </Grid>
                ))}
              </Grid>

              <Box sx={{ mt: 8, textAlign: "center" }}>
                <Button
                  variant="outlined"
                  color="primary"
                  size="large"
                  component={RouterLink}
                  to="/testimonials"
                  endIcon={<ArrowForwardIcon />}
                >
                  Read More Success Stories
                </Button>
              </Box>
            </Box>
          </Fade>
        </Container>
      </Box>

      {/* Pricing Section */}
      <Box
        id="pricing"
        sx={{
          py: { xs: 8, md: 12 },
          bgcolor: "background.paper",
          borderTop: 1,
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Container maxWidth="xl">
          <Fade in={visibleSections.pricing} timeout={1000}>
            <Box>
              <Typography
                variant="overline"
                color="primary"
                align="center"
                sx={{ display: "block", mb: 1 }}
              >
                PRICING
              </Typography>

              <Typography
                variant="h2"
                component="h2"
                align="center"
                sx={{
                  fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
                  fontWeight: 700,
                  mb: 2,
                }}
              >
                Simple, Transparent Pricing
              </Typography>

              <Typography
                variant="h6"
                align="center"
                color="text.secondary"
                sx={{ maxWidth: 800, mx: "auto", mb: 4 }}
              >
                Choose the plan that works best for your business. All plans
                include core features with no hidden fees.
              </Typography>

              <Box sx={{ mb: 6, display: "flex", justifyContent: "center" }}>
                <Tabs
                  value={pricingTabValue}
                  onChange={handlePricingTabChange}
                  sx={{
                    "& .MuiTabs-flexContainer": {
                      border: "1px solid",
                      borderColor: "divider",
                      borderRadius: 2,
                    },
                    "& .MuiTab-root": {
                      px: 4,
                      py: 1.5,
                    },
                  }}
                >
                  <Tab label="Monthly" />
                  <Tab label="Annual (Save 20%)" />
                </Tabs>
              </Box>

              <Grid container spacing={4} justifyContent="center">
                {[
                  {
                    title: "Starter",
                    price: pricingTabValue === 0 ? "$49" : "$39",
                    period:
                      pricingTabValue === 0
                        ? "/month"
                        : "/month, billed annually",
                    description:
                      "Perfect for small businesses just getting started with equipment tracking.",
                    features: [
                      "Up to 50 equipment items",
                      "Basic maintenance scheduling",
                      "Equipment QR codes",
                      "Mobile app access",
                      "Email support",
                    ],
                    buttonText: "Get Started",
                    buttonVariant: "outlined",
                    popular: false,
                  },
                  {
                    title: "Professional",
                    price: pricingTabValue === 0 ? "$99" : "$79",
                    period:
                      pricingTabValue === 0
                        ? "/month"
                        : "/month, billed annually",
                    description:
                      "Ideal for growing businesses with more complex equipment management needs.",
                    features: [
                      "Up to 250 equipment items",
                      "Advanced maintenance scheduling",
                      "Maintenance cost tracking",
                      "Custom fields & categories",
                      "API access",
                      "Priority email & chat support",
                    ],
                    buttonText: "Get Started",
                    buttonVariant: "contained",
                    popular: true,
                  },
                  {
                    title: "Enterprise",
                    price: pricingTabValue === 0 ? "$249" : "$199",
                    period:
                      pricingTabValue === 0
                        ? "/month"
                        : "/month, billed annually",
                    description:
                      "For large organizations with extensive equipment fleets and advanced requirements.",
                    features: [
                      "Unlimited equipment items",
                      "Advanced analytics & reporting",
                      "Custom integrations",
                      "Multi-location support",
                      "Role-based access control",
                      "Dedicated account manager",
                      "24/7 priority support",
                    ],
                    buttonText: "Contact Sales",
                    buttonVariant: "outlined",
                    popular: false,
                  },
                ].map((plan, index) => (
                  <Grid item xs={12} md={4} key={index}>
                    <Zoom
                      in={visibleSections.pricing}
                      timeout={500 + index * 200}
                    >
                      <Card
                        elevation={plan.popular ? 8 : 4}
                        sx={{
                          height: "100%",
                          borderRadius: 4,
                          p: 3,
                          display: "flex",
                          flexDirection: "column",
                          position: "relative",
                          transition:
                            "transform 0.3s ease, box-shadow 0.3s ease",
                          transform: plan.popular ? "scale(1.05)" : "scale(1)",
                          "&:hover": {
                            transform: plan.popular
                              ? "scale(1.08)"
                              : "scale(1.03)",
                            boxShadow: plan.popular ? 16 : 8,
                          },
                          border: plan.popular ? 2 : 0,
                          borderColor: plan.popular
                            ? "primary.main"
                            : "transparent",
                        }}
                      >
                        {plan.popular && (
                          <Chip
                            label="Most Popular"
                            color="primary"
                            sx={{
                              position: "absolute",
                              top: -16,
                              right: 24,
                              px: 1,
                              fontWeight: "bold",
                            }}
                          />
                        )}

                        <Typography
                          variant="h5"
                          component="h3"
                          fontWeight="bold"
                          gutterBottom
                        >
                          {plan.title}
                        </Typography>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                          paragraph
                        >
                          {plan.description}
                        </Typography>

                        <Box sx={{ my: 2 }}>
                          <Typography
                            variant="h3"
                            component="div"
                            fontWeight="bold"
                          >
                            {plan.price}
                            <Typography
                              variant="body2"
                              component="span"
                              color="text.secondary"
                            >
                              {plan.period}
                            </Typography>
                          </Typography>
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <List sx={{ mb: 2, flex: 1 }}>
                          {plan.features.map((feature, featureIndex) => (
                            <ListItem
                              key={featureIndex}
                              disablePadding
                              sx={{ py: 0.5 }}
                            >
                              <ListItemIcon sx={{ minWidth: 36 }}>
                                <CheckIcon color="primary" fontSize="small" />
                              </ListItemIcon>
                              <ListItemText primary={feature} />
                            </ListItem>
                          ))}
                        </List>

                        <Button
                          fullWidth
                          variant={plan.buttonVariant}
                          color="primary"
                          size="large"
                          sx={{ py: 1.5 }}
                          component={RouterLink}
                          to={
                            plan.buttonText === "Contact Sales"
                              ? "/contact"
                              : "/signup"
                          }
                        >
                          {plan.buttonText}
                        </Button>
                      </Card>
                    </Zoom>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Fade>
        </Container>
      </Box>

      {/* FAQ Section */}
      <Box
        id="faq"
        sx={{
          py: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="xl">
          <Fade in={visibleSections.faq} timeout={1000}>
            <Box>
              <Typography
                variant="overline"
                color="primary"
                align="center"
                sx={{ display: "block", mb: 1 }}
              >
                FAQ
              </Typography>

              <Typography
                variant="h2"
                component="h2"
                align="center"
                sx={{
                  fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
                  fontWeight: 700,
                  mb: 2,
                }}
              >
                Frequently Asked Questions
              </Typography>

              <Typography
                variant="h6"
                align="center"
                color="text.secondary"
                sx={{ maxWidth: 800, mx: "auto", mb: 8 }}
              >
                Find answers to common questions about our equipment tracking
                solution.
              </Typography>

              <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                  {[
                    {
                      question: "How easy is it to get started?",
                      answer:
                        "Getting started is simple. Sign up for an account, import your equipment data (or start from scratch), and you're ready to go. Our onboarding team can help with data migration and setup if needed.",
                    },
                    {
                      question: "Can I access the system on mobile devices?",
                      answer:
                        "Yes, our platform is fully responsive and works on all devices. We also offer dedicated mobile apps for iOS and Android that allow for offline access and QR code scanning.",
                    },
                    {
                      question: "How secure is my data?",
                      answer:
                        "We take security seriously. All data is encrypted in transit and at rest. We use industry-standard security practices, regular backups, and offer role-based access controls to protect your information.",
                    },
                  ].map((faq, index) => (
                    <Accordion
                      key={index}
                      elevation={0}
                      sx={{
                        mb: 2,
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 2,
                        "&:before": {
                          display: "none",
                        },
                        "&.Mui-expanded": {
                          margin: 0,
                          mb: 2,
                        },
                      }}
                    >
                      <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        sx={{
                          borderRadius: 2,
                        }}
                      >
                        <Typography variant="subtitle1" fontWeight="bold">
                          {faq.question}
                        </Typography>
                      </AccordionSummary>
                      <AccordionDetails>
                        <Typography variant="body1" color="text.secondary">
                          {faq.answer}
                        </Typography>
                      </AccordionDetails>
                    </Accordion>
                  ))}
                </Grid>

                <Grid item xs={12} md={6}>
                  {[
                    {
                      question: "Can I integrate with other systems?",
                      answer:
                        "Yes, we offer API access for integration with your existing systems. We also have pre-built integrations with popular accounting, ERP, and maintenance management software.",
                    },
                    {
                      question: "What kind of support do you offer?",
                      answer:
                        "All plans include email support. Professional and Enterprise plans include chat support, and Enterprise plans include phone support and a dedicated account manager. We also offer comprehensive documentation and video tutorials.",
                    },
                    {
                      question: "Is there a free trial available?",
                      answer:
                        "Yes, we offer a 14-day free trial with no credit card required. You'll have access to all features during the trial period to fully evaluate the platform.",
                    },
                  ].map((faq, index) => (
                    <Accordion
                      key={index}
                      elevation={0}
                      sx={{
                        mb: 2,
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 2,
                        "&:before": {
                          display: "none",
                        },
                        "&.Mui-expanded": {
                          margin: 0,
                          mb: 2,
                        },
                      }}
                    >
                      <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        sx={{
                          borderRadius: 2,
                        }}
                      >
                        <Typography variant="subtitle1" fontWeight="bold">
                          {faq.question}
                        </Typography>
                      </AccordionSummary>
                      <AccordionDetails>
                        <Typography variant="body1" color="text.secondary">
                          {faq.answer}
                        </Typography>
                      </AccordionDetails>
                    </Accordion>
                  ))}
                </Grid>
              </Grid>

              <Box sx={{ mt: 6, textAlign: "center" }}>
                <Typography variant="body1" paragraph>
                  Still have questions?
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  component={RouterLink}
                  to="/contact"
                  sx={{ py: 1.5, px: 4 }}
                >
                  Contact Us
                </Button>
              </Box>
            </Box>
          </Fade>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        id="cta"
        sx={{
          py: { xs: 8, md: 12 },
          bgcolor: "background.paper",
          borderTop: 1,
          borderColor: "divider",
        }}
      >
        <Container maxWidth="md">
          <Fade in={visibleSections.cta} timeout={1000}>
            <Box
              sx={{
                textAlign: "center",
                p: { xs: 4, md: 6 },
                borderRadius: 4,
                bgcolor: alpha(muiTheme.palette.primary.main, 0.05),
                border: `1px solid ${alpha(
                  muiTheme.palette.primary.main,
                  0.1
                )}`,
              }}
            >
              <Typography
                variant="h3"
                component="h2"
                sx={{
                  fontSize: { xs: "1.75rem", sm: "2.25rem", md: "2.75rem" },
                  fontWeight: 700,
                  mb: 2,
                }}
              >
                Ready to Streamline Your Equipment Management?
              </Typography>

              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ maxWidth: 600, mx: "auto", mb: 4 }}
              >
                Join thousands of companies that trust Equipment Tracker to
                manage their valuable assets.
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: 2,
                }}
              >
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  onClick={handleGetStartedClick}
                  sx={{
                    py: 1.5,
                    px: 4,
                    fontSize: "1.1rem",
                    borderRadius: 2,
                  }}
                >
                  Start Free Trial
                </Button>

                <Button
                  variant="outlined"
                  color="primary"
                  size="large"
                  component={RouterLink}
                  to="/demo"
                  sx={{
                    py: 1.5,
                    px: 4,
                    fontSize: "1.1rem",
                    borderRadius: 2,
                  }}
                >
                  Request Demo
                </Button>
              </Box>

              <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
                No credit card required. 14-day free trial.
              </Typography>
            </Box>
          </Fade>
        </Container>
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          py: 6,
          bgcolor: "background.default",
          borderTop: 1,
          borderColor: "divider",
        }}
      >
        <Container maxWidth="xl">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  mb: 2,
                }}
              >
                <StorageIcon
                  sx={{ mr: 1, color: "primary.main", fontSize: 32 }}
                />
                <Typography
                  variant="h6"
                  noWrap
                  sx={{
                    fontWeight: 700,
                    letterSpacing: ".1rem",
                    color: "inherit",
                    textDecoration: "none",
                  }}
                >
                  EQUIPMENT TRACKER
                </Typography>
              </Box>

              <Typography variant="body2" color="text.secondary" paragraph>
                The complete solution for equipment tracking, maintenance
                management, and performance optimization.
              </Typography>

              <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
                {["Facebook", "Twitter", "LinkedIn", "Instagram"].map(
                  (social, index) => (
                    <IconButton
                      key={index}
                      size="small"
                      color="primary"
                      sx={{
                        border: 1,
                        borderColor: "divider",
                      }}
                    >
                      <Box component="span" sx={{ fontSize: "1.25rem" }}>
                        {social.charAt(0)}
                      </Box>
                    </IconButton>
                  )
                )}
              </Box>
            </Grid>

            <Grid item xs={6} sm={3} md={2}>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                Product
              </Typography>
              <List disablePadding>
                {[
                  "Features",
                  "Pricing",
                  "Integrations",
                  "Updates",
                  "Roadmap",
                ].map((item, index) => (
                  <ListItem key={index} disablePadding sx={{ py: 0.5 }}>
                    <Button
                      component={RouterLink}
                      to={`/${item.toLowerCase()}`}
                      color="inherit"
                      sx={{
                        p: 0,
                        textTransform: "none",
                        justifyContent: "flex-start",
                      }}
                    >
                      <Typography variant="body2" color="text.secondary">
                        {item}
                      </Typography>
                    </Button>
                  </ListItem>
                ))}
              </List>
            </Grid>

            <Grid item xs={6} sm={3} md={2}>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                Company
              </Typography>
              <List disablePadding>
                {["About", "Customers", "Careers", "Blog", "Contact"].map(
                  (item, index) => (
                    <ListItem key={index} disablePadding sx={{ py: 0.5 }}>
                      <Button
                        component={RouterLink}
                        to={`/${item.toLowerCase()}`}
                        color="inherit"
                        sx={{
                          p: 0,
                          textTransform: "none",
                          justifyContent: "flex-start",
                        }}
                      >
                        <Typography variant="body2" color="text.secondary">
                          {item}
                        </Typography>
                      </Button>
                    </ListItem>
                  )
                )}
              </List>
            </Grid>

            <Grid item xs={6} sm={3} md={2}>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                Resources
              </Typography>
              <List disablePadding>
                {["Documentation", "Guides", "API", "Support", "Community"].map(
                  (item, index) => (
                    <ListItem key={index} disablePadding sx={{ py: 0.5 }}>
                      <Button
                        component={RouterLink}
                        to={`/${item.toLowerCase()}`}
                        color="inherit"
                        sx={{
                          p: 0,
                          textTransform: "none",
                          justifyContent: "flex-start",
                        }}
                      >
                        <Typography variant="body2" color="text.secondary">
                          {item}
                        </Typography>
                      </Button>
                    </ListItem>
                  )
                )}
              </List>
            </Grid>

            <Grid item xs={6} sm={3} md={2}>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                Legal
              </Typography>
              <List disablePadding>
                {[
                  "Terms",
                  "Privacy",
                  "Security",
                  "Compliance",
                  "Accessibility",
                ].map((item, index) => (
                  <ListItem key={index} disablePadding sx={{ py: 0.5 }}>
                    <Button
                      component={RouterLink}
                      to={`/${item.toLowerCase()}`}
                      color="inherit"
                      sx={{
                        p: 0,
                        textTransform: "none",
                        justifyContent: "flex-start",
                      }}
                    >
                      <Typography variant="body2" color="text.secondary">
                        {item}
                      </Typography>
                    </Button>
                  </ListItem>
                ))}
              </List>
            </Grid>
          </Grid>

          <Divider sx={{ my: 4 }} />

          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography variant="body2" color="text.secondary">
              © {new Date().getFullYear()} Equipment Tracker. All rights
              reserved.
            </Typography>

            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                color="inherit"
                size="small"
                sx={{ textTransform: "none" }}
                component={RouterLink}
                to="/terms"
              >
                <Typography variant="body2" color="text.secondary">
                  Terms
                </Typography>
              </Button>
              <Button
                color="inherit"
                size="small"
                sx={{ textTransform: "none" }}
                component={RouterLink}
                to="/privacy"
              >
                <Typography variant="body2" color="text.secondary">
                  Privacy
                </Typography>
              </Button>
              <Button
                color="inherit"
                size="small"
                sx={{ textTransform: "none" }}
                component={RouterLink}
                to="/cookies"
              >
                <Typography variant="body2" color="text.secondary">
                  Cookies
                </Typography>
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default LandingPage;
