// client/src/components/AdminRoute.jsx
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

// This is a basic placeholder. In a real app, you'd check a user's role
// from a context or Redux store after they are logged in.
const useAdminAuth = () => {
  // For now, let's pretend 'admin' is a special role in localStorage
  const user = {
    loggedIn: localStorage.getItem("token") ? true : false,
    isAdmin: localStorage.getItem("userRole") === "admin" ? true : false,
  };
  return user;
};

const AdminRoute = () => {
  const { loggedIn, isAdmin } = useAdminAuth();

  // If logged in AND is admin, render the child routes (Outlet)
  // If logged in but NOT admin, redirect to home (or a permission denied page)
  // If not logged in at all, redirect to login
  return loggedIn && isAdmin ? (
    <Outlet />
  ) : loggedIn ? (
    <Navigate to="/" replace />
  ) : (
    <Navigate to="/login" replace />
  );
};

export default AdminRoute;
