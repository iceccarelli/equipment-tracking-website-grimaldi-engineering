import React from "react";
import { Box, Typography, Button, Paper, Grid } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useThemeContext } from "../contexts/ThemeContext";
import {
  Home as HomeIcon,
  ArrowBack as ArrowBackIcon,
} from "@mui/icons-material";

const NotFoundPage = () => {
  const { theme } = useThemeContext();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "calc(100vh - 64px)",
        p: 3,
        textAlign: "center",
      }}
    >
      <Paper
        elevation={4}
        sx={{
          p: { xs: 4, md: 6 },
          borderRadius: 3,
          maxWidth: 600,
          width: "100%",
        }}
      >
        <Typography
          variant="h1"
          component="h1"
          sx={{
            fontSize: { xs: "4rem", md: "6rem" },
            fontWeight: "bold",
            color: "primary.main",
            mb: 2,
          }}
        >
          404
        </Typography>

        <Typography variant="h4" component="h2" gutterBottom>
          Page Not Found
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          paragraph
          sx={{ mb: 4 }}
        >
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </Typography>

        <Grid container spacing={2} justifyContent="center">
          <Grid item>
            <Button
              variant="contained"
              component={RouterLink}
              to="/"
              startIcon={<HomeIcon />}
              size="large"
            >
              Back to Home
            </Button>
          </Grid>
          <Grid item>
            <Button
              variant="outlined"
              onClick={() => window.history.back()}
              startIcon={<ArrowBackIcon />}
              size="large"
            >
              Go Back
            </Button>
          </Grid>
        </Grid>
      </Paper>

      <Box sx={{ mt: 4 }}>
        <Typography variant="body2" color="text.secondary">
          If you believe this is an error, please contact support.
        </Typography>
      </Box>
    </Box>
  );
};

export default NotFoundPage;
