import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Card,
  CardContent,
  CardActions,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useThemeContext } from "../../contexts/ThemeContext";
import {
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  CreditCard as CreditCardIcon,
  Receipt as ReceiptIcon,
  History as HistoryIcon,
  ArrowUpward as UpgradeIcon,
  Info as InfoIcon,
} from "@mui/icons-material";

const SubscriptionPage = () => {
  const { theme } = useThemeContext();
  const [openUpgradeDialog, setOpenUpgradeDialog] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  // Mock subscription data
  const currentSubscription = {
    plan: "Professional",
    status: "active",
    startDate: "2023-01-15",
    renewalDate: "2024-01-15",
    paymentMethod: "Visa ending in 4242",
    features: [
      "Unlimited equipment tracking",
      "Unlimited maintenance logs",
      "Advanced reporting",
      "Team collaboration",
      "API access",
      "Email support",
    ],
    price: 49.99,
    billingCycle: "monthly",
  };

  // Mock billing history
  const billingHistory = [
    {
      id: "INV-2023-12",
      date: "2023-03-15",
      amount: 49.99,
      status: "paid",
      description: "Professional Plan - Monthly Subscription",
    },
    {
      id: "INV-2023-11",
      date: "2023-02-15",
      amount: 49.99,
      status: "paid",
      description: "Professional Plan - Monthly Subscription",
    },
    {
      id: "INV-2023-10",
      date: "2023-01-15",
      amount: 49.99,
      status: "paid",
      description: "Professional Plan - Monthly Subscription",
    },
  ];

  // Mock available plans
  const availablePlans = [
    {
      id: "basic",
      name: "Basic",
      price: 19.99,
      billingCycle: "monthly",
      features: [
        "Up to 50 equipment items",
        "Basic maintenance tracking",
        "Standard reporting",
        "Email support",
      ],
      recommended: false,
    },
    {
      id: "professional",
      name: "Professional",
      price: 49.99,
      billingCycle: "monthly",
      features: [
        "Unlimited equipment tracking",
        "Unlimited maintenance logs",
        "Advanced reporting",
        "Team collaboration",
        "API access",
        "Email support",
      ],
      recommended: true,
      current: true,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: 99.99,
      billingCycle: "monthly",
      features: [
        "Unlimited everything",
        "Advanced analytics",
        "Custom integrations",
        "Dedicated account manager",
        "Phone support",
        "SLA guarantees",
      ],
      recommended: false,
    },
  ];

  const handleUpgradeDialogOpen = (plan) => {
    setSelectedPlan(plan);
    setOpenUpgradeDialog(true);
  };

  const handleUpgradeDialogClose = () => {
    setOpenUpgradeDialog(false);
  };

  const handleUpgrade = () => {
    // In a real app, this would call an API to upgrade the subscription
    console.log("Upgrading to plan:", selectedPlan);
    handleUpgradeDialogClose();
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h4" component="h1">
          Subscription
        </Typography>
      </Box>

      {/* Current Subscription */}
      <Paper elevation={2} sx={{ p: 3, borderRadius: 2, mb: 4 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            mb: 2,
          }}
        >
          <Box>
            <Typography variant="h5" gutterBottom>
              Current Plan: {currentSubscription.plan}
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
              <Chip
                icon={<CheckCircleIcon />}
                label={`${currentSubscription.status
                  .charAt(0)
                  .toUpperCase()}${currentSubscription.status.slice(1)}`}
                color="success"
                size="small"
                sx={{ mr: 2 }}
              />
              <Typography variant="body2" color="text.secondary">
                Renews on{" "}
                {new Date(currentSubscription.renewalDate).toLocaleDateString(
                  "en-US",
                  { year: "numeric", month: "long", day: "numeric" }
                )}
              </Typography>
            </Box>
          </Box>

          <Typography variant="h4" color="primary" fontWeight="bold">
            ${currentSubscription.price}
            <Typography component="span" variant="body1" color="text.secondary">
              /{currentSubscription.billingCycle}
            </Typography>
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle1" gutterBottom>
              Plan Features
            </Typography>
            <List dense>
              {currentSubscription.features.map((feature, index) => (
                <ListItem key={index} sx={{ py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <CheckCircleIcon color="success" fontSize="small" />
                  </ListItemIcon>
                  <ListItemText primary={feature} />
                </ListItem>
              ))}
            </List>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="subtitle1" gutterBottom>
              Payment Information
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <CreditCardIcon sx={{ mr: 1 }} color="action" />
              <Typography variant="body1">
                {currentSubscription.paymentMethod}
              </Typography>
            </Box>

            <Button
              variant="outlined"
              component={RouterLink}
              to="/billing/payment-methods"
              sx={{ mr: 2 }}
            >
              Update Payment Method
            </Button>

            <Button
              variant="outlined"
              component={RouterLink}
              to="/billing/history"
            >
              View Billing History
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Available Plans */}
      <Typography variant="h5" gutterBottom>
        Available Plans
      </Typography>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {availablePlans.map((plan) => (
          <Grid item xs={12} md={4} key={plan.id}>
            <Card
              elevation={plan.recommended ? 3 : 1}
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                border: plan.current ? "2px solid" : "none",
                borderColor: "primary.main",
              }}
            >
              {plan.recommended && (
                <Box
                  sx={{
                    position: "absolute",
                    top: 10,
                    right: 0,
                    bgcolor: "secondary.main",
                    color: "secondary.contrastText",
                    py: 0.5,
                    px: 2,
                    borderTopLeftRadius: 4,
                    borderBottomLeftRadius: 4,
                  }}
                >
                  Recommended
                </Box>
              )}

              {plan.current && (
                <Box
                  sx={{
                    position: "absolute",
                    top: 10,
                    right: 0,
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    py: 0.5,
                    px: 2,
                    borderTopLeftRadius: 4,
                    borderBottomLeftRadius: 4,
                  }}
                >
                  Current Plan
                </Box>
              )}

              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h5" component="h2" gutterBottom>
                  {plan.name}
                </Typography>

                <Typography
                  variant="h4"
                  color="primary"
                  fontWeight="bold"
                  gutterBottom
                >
                  ${plan.price}
                  <Typography
                    component="span"
                    variant="body1"
                    color="text.secondary"
                  >
                    /{plan.billingCycle}
                  </Typography>
                </Typography>

                <Divider sx={{ my: 2 }} />

                <List dense>
                  {plan.features.map((feature, index) => (
                    <ListItem key={index} sx={{ py: 0.5 }}>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <CheckCircleIcon color="success" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary={feature} />
                    </ListItem>
                  ))}
                </List>
              </CardContent>

              <CardActions sx={{ p: 2, pt: 0 }}>
                {plan.current ? (
                  <Button fullWidth variant="outlined" disabled>
                    Current Plan
                  </Button>
                ) : (
                  <Button
                    fullWidth
                    variant={plan.recommended ? "contained" : "outlined"}
                    onClick={() => handleUpgradeDialogOpen(plan)}
                    startIcon={<UpgradeIcon />}
                  >
                    {plan.price > currentSubscription.price
                      ? "Upgrade"
                      : "Downgrade"}
                  </Button>
                )}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Recent Billing History */}
      <Typography variant="h5" gutterBottom>
        Recent Billing History
      </Typography>
      <Paper elevation={2} sx={{ borderRadius: 2, mb: 3 }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Invoice</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {billingHistory.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell>{invoice.id}</TableCell>
                  <TableCell>{invoice.date}</TableCell>
                  <TableCell>{invoice.description}</TableCell>
                  <TableCell>${invoice.amount.toFixed(2)}</TableCell>
                  <TableCell>
                    <Chip
                      label={
                        invoice.status.charAt(0).toUpperCase() +
                        invoice.status.slice(1)
                      }
                      color={invoice.status === "paid" ? "success" : "warning"}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      size="small"
                      startIcon={<ReceiptIcon />}
                      component={RouterLink}
                      to={`/billing/invoice/${invoice.id}`}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Box sx={{ textAlign: "center" }}>
        <Button
          component={RouterLink}
          to="/billing/history"
          endIcon={<HistoryIcon />}
        >
          View Complete Billing History
        </Button>
      </Box>

      {/* Upgrade Dialog */}
      <Dialog
        open={openUpgradeDialog}
        onClose={handleUpgradeDialogClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {selectedPlan &&
            (selectedPlan.price > currentSubscription.price
              ? `Upgrade to ${selectedPlan.name} Plan`
              : `Downgrade to ${selectedPlan.name} Plan`)}
        </DialogTitle>
        <DialogContent>
          {selectedPlan && (
            <>
              <Typography variant="body1" paragraph>
                You are about to{" "}
                {selectedPlan.price > currentSubscription.price
                  ? "upgrade"
                  : "downgrade"}{" "}
                from {currentSubscription.plan} Plan ($
                {currentSubscription.price}/{currentSubscription.billingCycle})
                to {selectedPlan.name} Plan (${selectedPlan.price}/
                {selectedPlan.billingCycle}).
              </Typography>

              {selectedPlan.price < currentSubscription.price && (
                <Typography variant="body1" paragraph color="warning.main">
                  Note: Downgrading may result in the loss of some features and
                  capabilities.
                </Typography>
              )}

              <Typography variant="body1" paragraph>
                Your new plan will be effective immediately, and your billing
                will be adjusted accordingly.
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  bgcolor: "info.lightest",
                  p: 2,
                  borderRadius: 1,
                }}
              >
                <InfoIcon color="info" sx={{ mr: 1 }} />
                <Typography variant="body2">
                  You will be charged ${selectedPlan.price} on your next billing
                  date:{" "}
                  {new Date(currentSubscription.renewalDate).toLocaleDateString(
                    "en-US",
                    { year: "numeric", month: "long", day: "numeric" }
                  )}
                  .
                </Typography>
              </Box>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpgradeDialogClose}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleUpgrade}
            color={
              selectedPlan && selectedPlan.price > currentSubscription.price
                ? "primary"
                : "warning"
            }
          >
            Confirm{" "}
            {selectedPlan &&
              (selectedPlan.price > currentSubscription.price
                ? "Upgrade"
                : "Downgrade")}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SubscriptionPage;
