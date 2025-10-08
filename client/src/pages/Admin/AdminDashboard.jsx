import React from "react";
import { Link } from "react-router-dom";
import styles from "./Admin.module.css"; // Shared styles for admin pages

const AdminDashboard = () => {
  // Placeholder stats
  const stats = {
    totalProducts: 150,
    pendingOrders: 12,
    totalUsers: 500,
    revenueToday: 5500.0,
  };

  return (
    <div className={styles.adminPage}>
      <h1>Admin Dashboard</h1>
      <div className={styles.dashboardStats}>
        <div className={styles.statCard}>
          <h3>Total Products</h3>
          <p>{stats.totalProducts}</p>
        </div>
        <div className={styles.statCard}>
          <h3>Pending Orders</h3>
          <p>{stats.pendingOrders}</p>
        </div>
        <div className={styles.statCard}>
          <h3>Total Users</h3>
          <p>{stats.totalUsers}</p>
        </div>
        <div className={styles.statCard}>
          <h3>Revenue Today</h3>
          <p>ETB {stats.revenueToday.toFixed(2)}</p>
        </div>
      </div>

      <div className={styles.adminNavigation}>
        <Link to="/admin/products" className={styles.adminNavLink}>
          Manage Products
        </Link>
        <Link to="/admin/orders" className={styles.adminNavLink}>
          Manage Orders
        </Link>
        <Link to="/admin/users" className={styles.adminNavLink}>
          Manage Users (Future)
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
