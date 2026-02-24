import React, { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Link,
  InputAdornment,
  Alert,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
} from "@mui/material";
import {
  Email as EmailIcon,
  LockReset as LockResetIcon,
  CheckCircle as CheckCircleIcon,
} from "@mui/icons-material";
import { useThemeContext } from "../../contexts/ThemeContext";

const steps = ["Enter Email", "Verify Code", "Reset Password"];

const ForgotPasswordPage = () => {
  const { theme } = useThemeContext();

  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    email: "",
    verificationCode: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear field-specific error when user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }

    // Clear status message when user makes changes
    if (statusMessage.message) {
      setStatusMessage({ type: "", message: "" });
    }
  };

  const validateStep = () => {
    const newErrors = {};

    if (activeStep === 0) {
      // Email validation
      if (!formData.email) {
        newErrors.email = "Email is required";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Email is invalid";
      }
    } else if (activeStep === 1) {
      // Verification code validation
      if (!formData.verificationCode) {
        newErrors.verificationCode = "Verification code is required";
      } else if (!/^\d{6}$/.test(formData.verificationCode)) {
        newErrors.verificationCode = "Code must be 6 digits";
      }
    } else if (activeStep === 2) {
      // Password validation
      if (!formData.newPassword) {
        newErrors.newPassword = "New password is required";
      } else if (formData.newPassword.length < 8) {
        newErrors.newPassword = "Password must be at least 8 characters";
      } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.newPassword)) {
        newErrors.newPassword =
          "Password must contain uppercase, lowercase, and number";
      }

      // Confirm password validation
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = "Please confirm your password";
      } else if (formData.confirmPassword !== formData.newPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateStep()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // In a real app, this would be an API call
      // For demo purposes, we'll simulate with a timeout
      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (activeStep === 0) {
        // Email submission successful
        setStatusMessage({
          type: "success",
          message: `Verification code sent to ${formData.email}. Please check your inbox.`,
        });
        setActiveStep(1);
      } else if (activeStep === 1) {
        // Verification successful
        setStatusMessage({
          type: "success",
          message: "Code verified successfully. Please set your new password.",
        });
        setActiveStep(2);
      } else if (activeStep === 2) {
        // Password reset successful
        setStatusMessage({
          type: "success",
          message:
            "Password reset successfully! You can now login with your new password.",
        });
        // In a real app, we might redirect to login page after a delay
      }
    } catch (error) {
      if (activeStep === 0) {
        setStatusMessage({
          type: "error",
          message: "Failed to send verification code. Please try again.",
        });
      } else if (activeStep === 1) {
        setStatusMessage({
          type: "error",
          message: "Invalid verification code. Please try again.",
        });
      } else if (activeStep === 2) {
        setStatusMessage({
          type: "error",
          message: "Failed to reset password. Please try again.",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <>
            <Typography variant="body1" color="text.secondary" paragraph>
              Enter your email address and we'll send you a verification code to
              reset your password.
            </Typography>

            <TextField
              fullWidth
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              margin="normal"
              variant="outlined"
              error={!!errors.email}
              helperText={errors.email}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon color="action" />
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              size="large"
              disabled={isSubmitting}
              sx={{
                py: 1.5,
                mt: 3,
                fontWeight: "bold",
                position: "relative",
              }}
            >
              {isSubmitting ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Send Verification Code"
              )}
            </Button>
          </>
        );

      case 1:
        return (
          <>
            <Typography variant="body1" color="text.secondary" paragraph>
              Enter the 6-digit verification code sent to your email address.
            </Typography>

            <TextField
              fullWidth
              label="Verification Code"
              name="verificationCode"
              value={formData.verificationCode}
              onChange={handleChange}
              margin="normal"
              variant="outlined"
              error={!!errors.verificationCode}
              helperText={errors.verificationCode}
              inputProps={{ maxLength: 6 }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              size="large"
              disabled={isSubmitting}
              sx={{
                py: 1.5,
                mt: 3,
                fontWeight: "bold",
                position: "relative",
              }}
            >
              {isSubmitting ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Verify Code"
              )}
            </Button>

            <Box sx={{ mt: 2, textAlign: "center" }}>
              <Button
                variant="text"
                color="primary"
                onClick={() => {
                  setActiveStep(0);
                  setStatusMessage({ type: "", message: "" });
                }}
              >
                Back to Email
              </Button>
            </Box>
          </>
        );

      case 2:
        return (
          <>
            <Typography variant="body1" color="text.secondary" paragraph>
              Create a new password for your account.
            </Typography>

            <TextField
              fullWidth
              label="New Password"
              name="newPassword"
              type="password"
              value={formData.newPassword}
              onChange={handleChange}
              margin="normal"
              variant="outlined"
              error={!!errors.newPassword}
              helperText={errors.newPassword}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockResetIcon color="action" />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Confirm New Password"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              margin="normal"
              variant="outlined"
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockResetIcon color="action" />
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              size="large"
              disabled={isSubmitting}
              sx={{
                py: 1.5,
                mt: 3,
                fontWeight: "bold",
                position: "relative",
              }}
            >
              {isSubmitting ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Reset Password"
              )}
            </Button>
          </>
        );

      default:
        return (
          <Box sx={{ textAlign: "center", py: 4 }}>
            <CheckCircleIcon color="success" sx={{ fontSize: 64, mb: 2 }} />
            <Typography variant="h5" gutterBottom>
              Password Reset Complete
            </Typography>
            <Typography variant="body1" paragraph>
              Your password has been reset successfully.
            </Typography>
            <Button
              component={RouterLink}
              to="/auth/login"
              variant="contained"
              color="primary"
            >
              Back to Login
            </Button>
          </Box>
        );
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        p: 3,
        width: "100%",
        maxWidth: "500px",
        mx: "auto",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: "100%",
          borderRadius: 2,
          bgcolor: theme.palette.background.paper,
        }}
      >
        <Typography
          variant="h4"
          component="h1"
          gutterBottom
          align="center"
          fontWeight="bold"
        >
          Reset Password
        </Typography>

        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {statusMessage.message && (
          <Alert severity={statusMessage.type} sx={{ mb: 3 }}>
            {statusMessage.message}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>{renderStepContent()}</form>

        {activeStep < 3 && (
          <Box sx={{ mt: 4, textAlign: "center" }}>
            <Typography variant="body2" color="text.secondary">
              Remember your password?{" "}
              <Link
                component={RouterLink}
                to="/auth/login"
                variant="body2"
                underline="hover"
                color="primary"
                fontWeight="bold"
              >
                Back to Login
              </Link>
            </Typography>
          </Box>
        )}
      </Paper>

      <Box sx={{ mt: 3, textAlign: "center" }}>
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} Equipment Tracker. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default ForgotPasswordPage;
