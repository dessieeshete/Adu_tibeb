// client/src/components/Header/Header.jsx
import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Header.module.css";
import { AuthContext } from "../../contexts/AuthContext";
import { CartContext } from "../../contexts/CartContext";

const Header = () => {
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  const { cartItemCount } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/"); // Redirect to home after logout
  };

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Link to="/">Habesha Threads</Link>
      </div>
      <nav className={styles.nav}>
        <Link to="/shop">Shop</Link>
        <Link to="/cart">Cart ({cartItemCount})</Link>
        {isAuthenticated ? (
          <>
            {user?.role === "admin" && <Link to="/admin">Admin</Link>}
            <span className={styles.welcomeText}>
              Welcome, {user?.username}
            </span>
            <button onClick={handleLogout} className={styles.logoutButton}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;
