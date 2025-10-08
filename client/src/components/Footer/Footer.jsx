// client/src/components/Footer/Footer.jsx
import React from "react";
import styles from "./Footer.module.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.section}>
          <h3>About Us</h3>
          <p>
            Habesha Threads brings you the finest traditional Ethiopian
            clothing, handcrafted with love and cultural richness.
          </p>
        </div>
        <div className={styles.section}>
          <h3>Quick Links</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/shop">Shop</Link>
            </li>
            <li>
              <Link to="/cart">Cart</Link>
            </li>
            {/* <li><Link to="/contact">Contact</Link></li> Add a contact page if desired */}
          </ul>
        </div>
        <div className={styles.section}>
          <h3>Contact Info</h3>
          <p>Email: info@habeshathreads.com</p>
          <p>Phone: +251 9XX XXX XXXX</p>
          <div className={styles.socialIcons}>
            {/* Add social media links */}
            <a href="#" target="_blank">
              FB
            </a>
            <a href="#" target="_blank">
              IG
            </a>
            <a href="#" target="_blank">
              TW
            </a>
          </div>
        </div>
      </div>
      <div className={styles.copyright}>
        &copy; {new Date().getFullYear()} Habesha Threads. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
