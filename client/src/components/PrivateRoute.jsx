// client/src/components/PrivateRoute.jsx
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

// This is a basic placeholder. In a real app, you'd check a user's authentication status
// from a context or Redux store.
const useAuth = () => {
  // For now, let's pretend a user is logged in if localStorage has a 'token'
  // This will be replaced with actual authentication logic later.
  const user = { loggedIn: localStorage.getItem("token") ? true : false };
  return user;
};

const PrivateRoute = () => {
  const { loggedIn } = useAuth();

  // If authorized, render the child routes (Outlet), otherwise redirect to login
  return loggedIn ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;
