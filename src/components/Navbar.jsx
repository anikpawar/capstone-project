import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <NavLink to="/" className={styles.logo}>
        ✈️ TravelPlanner
      </NavLink>
      <div className={styles.navLinks}>
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
          end
        >
          Home
        </NavLink>
        <NavLink 
          to="/destinations" 
          className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
        >
          Destinations
        </NavLink>
        <NavLink 
          to="/planner" 
          className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
        >
          My Planner
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
