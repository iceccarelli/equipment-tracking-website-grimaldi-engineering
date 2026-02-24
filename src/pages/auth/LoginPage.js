import React, { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import {
  Box,
  Button,
  TextField,
  Typography,
  Link,
  InputAdornment,
  IconButton,
  Divider,
  Paper,
  Alert,
} from "@mui/material";
import {
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  Login as LoginIcon,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../store/slices/authSlice";

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    const errors = {};
    if (!email) errors.email = "Email is required";
    if (!password) errors.password = "Password is required";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Dispatch login action
    try {
      await dispatch(login({ email, password })).unwrap();
      navigate("/dashboard");
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%" }}>
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <TextField
        margin="normal"
        required
        fullWidth
        id="email"
        label="Email Address"
        name="email"
        autoComplete="email"
        autoFocus
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={!!formErrors.email}
        helperText={formErrors.email}
      />

      <TextField
        margin="normal"
        required
        fullWidth
        name="password"
        label="Password"
        type={showPassword ? "text" : "password"}
        id="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={!!formErrors.password}
        helperText={formErrors.password}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                aria-label="toggle password visibility"
                onClick={() => setShowPassword(!showPassword)}
                edge="end"
              >
                {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      <Button
        type="submit"
        fullWidth
        variant="contained"
        sx={{ mt: 3, mb: 2, py: 1.5 }}
        disabled={loading}
        startIcon={<LoginIcon />}
      >
        {loading ? "Signing in..." : "Sign In"}
      </Button>

      {/* Direct Dashboard Access Button */}
      <Paper
        elevation={1}
        sx={{
          p: 2,
          mt: 3,
          mb: 2,
          border: "1px dashed",
          borderColor: "primary.main",
          bgcolor: "background.paper",
        }}
      >
        <Typography variant="subtitle2" color="primary" gutterBottom>
          Quick Access (Development Only)
        </Typography>
        <Button
          variant="contained"
          color="secondary"
          fullWidth
          size="large"
          onClick={() => {
            // Set authentication in Redux store
            dispatch({
              type: "auth/login",
              payload: {
                user: {
                  id: "1",
                  name: "User",
                  email: "user@example.com",
                  role: "admin",
                },
                token: "temp_token",
                isAuthenticated: true,
              },
            });

            // Set in localStorage for persistence
            localStorage.setItem("auth_token", "temp_token");
            localStorage.setItem(
              "user",
              JSON.stringify({
                id: "1",
                name: "User",
                email: "user@example.com",
                role: "admin",
              })
            );

            // Navigate using the navigate function instead of window.location
            navigate("/dashboard");
          }}
          sx={{ py: 1.5 }}
        >
          Jump to Dashboard
        </Button>
      </Paper>

      <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between" }}>
        <Link
          component={RouterLink}
          to="/forgot-password"
          variant="body2"
          underline="hover"
        >
          Forgot password?
        </Link>
        <Link
          component={RouterLink}
          to="/signup"
          variant="body2"
          underline="hover"
        >
          Don't have an account? Sign Up
        </Link>
      </Box>
    </Box>
  );
};

export default LoginPage;
