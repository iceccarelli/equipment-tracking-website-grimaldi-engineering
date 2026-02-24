import React from "react";
import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";
import {
  Box,
  Container,
  Paper,
  Typography,
  useTheme,
  useMediaQuery,
  Button,
  AppBar,
  Toolbar,
  IconButton,
} from "@mui/material";
import {
  Brightness4 as Brightness4Icon,
  Brightness7 as Brightness7Icon,
  Home as HomeIcon,
} from "@mui/icons-material";
import { useTheme as useAppTheme } from "../../contexts/ThemeContext";

const AuthLayout = () => {
  const { mode, toggleTheme } = useAppTheme();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.default",
      }}
    >
      {/* App Bar */}
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar>
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              flexGrow: 1,
              textDecoration: "none",
              color: "text.primary",
              display: "flex",
              alignItems: "center",
              fontWeight: "bold",
            }}
          >
            Equipment Tracker
          </Typography>

          <IconButton
            color="inherit"
            onClick={toggleTheme}
            aria-label="toggle theme"
          >
            {mode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>

          <Button
            component={Link}
            to="/"
            color="inherit"
            startIcon={<HomeIcon />}
            sx={{ ml: 1 }}
          >
            Home
          </Button>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container
        component="main"
        maxWidth="sm"
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          py: 4,
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: isMobile ? 3 : 4,
            borderRadius: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              mb: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Typography
              component="h1"
              variant="h4"
              sx={{
                fontWeight: "bold",
                mb: 1,
                color: "primary.main",
              }}
            >
              Equipment Tracker
            </Typography>
            <Typography variant="body1" color="text.secondary" align="center">
              Manage your equipment, maintenance, and more
            </Typography>
          </Box>

          {/* Outlet for Login/Signup/ForgotPassword */}
          <Outlet />
        </Paper>
      </Container>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          py: 3,
          px: 2,
          mt: "auto",
          textAlign: "center",
          bgcolor: "background.paper",
        }}
      >
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} Equipment Tracker. All rights reserved.
        </Typography>
        <Box sx={{ mt: 1 }}>
          <Typography
            variant="body2"
            component={Link}
            to="/privacy"
            sx={{
              mx: 1,
              color: "text.secondary",
              textDecoration: "none",
              "&:hover": {
                textDecoration: "underline",
              },
            }}
          >
            Privacy Policy
          </Typography>
          <Typography
            variant="body2"
            component={Link}
            to="/terms"
            sx={{
              mx: 1,
              color: "text.secondary",
              textDecoration: "none",
              "&:hover": {
                textDecoration: "underline",
              },
            }}
          >
            Terms of Service
          </Typography>
          <Typography
            variant="body2"
            component={Link}
            to="/contact"
            sx={{
              mx: 1,
              color: "text.secondary",
              textDecoration: "none",
              "&:hover": {
                textDecoration: "underline",
              },
            }}
          >
            Contact Us
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default AuthLayout;
