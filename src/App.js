import React, { useEffect, lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTheme } from "./contexts/ThemeContext";
import LoadingFallback from "./components/common/LoadingFallback";

// Layout Components
const MainLayout = lazy(() => import("./components/layout/MainLayout"));
const AuthLayout = lazy(() => import("./components/layout/AuthLayout"));

// Auth Pages
const LoginPage = lazy(() => import("./pages/auth/LoginPage"));
const SignupPage = lazy(() => import("./pages/auth/SignupPage"));
const ForgotPasswordPage = lazy(() =>
  import("./pages/auth/ForgotPasswordPage")
);

// Main Pages
const LandingPage = lazy(() => import("./pages/LandingPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

// Equipment Pages
const EquipmentListPage = lazy(() =>
  import("./pages/equipment/EquipmentListPage")
);
const EquipmentDetailPage = lazy(() =>
  import("./pages/equipment/EquipmentDetailPage")
);
const AddEquipmentPage = lazy(() =>
  import("./pages/equipment/AddEquipmentPage")
);

// Boards Pages
const BoardsListPage = lazy(() => import("./pages/boards/BoardsListPage"));
const BoardDetailPage = lazy(() => import("./pages/boards/BoardDetailPage"));
const AddBoardPage = lazy(() => import("./pages/boards/AddBoardPage"));

// Maintenance Pages
const MaintenanceSchedulePage = lazy(() =>
  import("./pages/maintenance/MaintenanceSchedulePage")
);
const MaintenanceHistoryPage = lazy(() =>
  import("./pages/maintenance/MaintenanceHistoryPage")
);
const MaintenanceLogPage = lazy(() =>
  import("./pages/maintenance/MaintenanceLogPage")
);

// Settings Pages
const SettingsPage = lazy(() => import("./pages/settings/SettingsPage"));
const ProfilePage = lazy(() => import("./pages/profile/ProfilePage"));
const TeamManagementPage = lazy(() =>
  import("./pages/team/TeamManagementPage")
);
const SubscriptionPage = lazy(() =>
  import("./pages/subscription/SubscriptionPage")
);

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const App = () => {
  const { mode } = useTheme();

  // Apply theme class to body
  useEffect(() => {
    document.body.className = mode === "dark" ? "dark-mode" : "light-mode";
  }, [mode]);

  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />

        {/* Auth Routes */}
        <Route
          element={
            <Suspense fallback={<LoadingFallback />}>
              <AuthLayout />
            </Suspense>
          }
        >
          <Route
            path="/login"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <LoginPage />
              </Suspense>
            }
          />
          <Route
            path="/signup"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <SignupPage />
              </Suspense>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <ForgotPasswordPage />
              </Suspense>
            }
          />
        </Route>

        {/* Protected Routes */}
        <Route
          element={
            <ProtectedRoute>
              <Suspense fallback={<LoadingFallback />}>
                <MainLayout />
              </Suspense>
            </ProtectedRoute>
          }
        >
          <Route
            path="/dashboard"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <DashboardPage />
              </Suspense>
            }
          />

          {/* Equipment Routes */}
          <Route
            path="/equipment"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <EquipmentListPage />
              </Suspense>
            }
          />
          <Route
            path="/equipment/:id"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <EquipmentDetailPage />
              </Suspense>
            }
          />
          <Route
            path="/equipment/add"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <AddEquipmentPage />
              </Suspense>
            }
          />

          {/* Boards Routes */}
          <Route
            path="/boards"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <BoardsListPage />
              </Suspense>
            }
          />
          <Route
            path="/boards/:id"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <BoardDetailPage />
              </Suspense>
            }
          />
          <Route
            path="/boards/add"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <AddBoardPage />
              </Suspense>
            }
          />

          {/* Maintenance Routes */}
          <Route
            path="/maintenance"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <MaintenanceSchedulePage />
              </Suspense>
            }
          />
          <Route
            path="/maintenance/history"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <MaintenanceHistoryPage />
              </Suspense>
            }
          />
          <Route
            path="/maintenance/log/:equipmentId"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <MaintenanceLogPage />
              </Suspense>
            }
          />

          {/* Settings Routes */}
          <Route
            path="/settings"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <SettingsPage />
              </Suspense>
            }
          />
          <Route
            path="/settings/profile"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <ProfilePage />
              </Suspense>
            }
          />
          <Route
            path="/settings/team"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <TeamManagementPage />
              </Suspense>
            }
          />
          <Route
            path="/settings/subscription"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <SubscriptionPage />
              </Suspense>
            }
          />
        </Route>

        {/* 404 Route */}
        <Route
          path="*"
          element={
            <Suspense fallback={<LoadingFallback />}>
              <NotFoundPage />
            </Suspense>
          }
        />
      </Routes>
    </Suspense>
  );
};

export default App;
