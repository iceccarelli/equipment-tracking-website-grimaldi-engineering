import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

// This function simulates a successful login
// Add this to your LoginPage.js file
const useBypassAuth = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const bypassAuth = () => {
    // 1. Dispatch login action to Redux store
    dispatch({
      type: "auth/login",
      payload: {
        user: {
          id: "1",
          name: "User",
          email: "user@example.com",
          role: "admin",
          company: "Company",
        },
        token: "temp_token_123",
        isAuthenticated: true,
      },
    });

    // 2. Store auth data in localStorage for persistence
    localStorage.setItem("auth_token", "temp_token_123");
    localStorage.setItem(
      "token_expiry",
      new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    );
    localStorage.setItem(
      "user",
      JSON.stringify({
        id: "1",
        name: "User",
        email: "user@example.com",
        role: "admin",
        company: "Company",
      })
    );

    // 3. Navigate to dashboard
    navigate("/dashboard");
  };

  return bypassAuth;
};

export default useBypassAuth;
