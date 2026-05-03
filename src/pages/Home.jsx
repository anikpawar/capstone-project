import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={styles.homeContainer}>
      <h1 className={styles.title}>Plan Your Dream Vacation</h1>
      <p className={styles.subtitle}>
        Welcome to Travel Planner. Discover amazing destinations, create your custom itinerary, and easily manage your travel budget all in one place.
      </p>
      <Link to="/destinations" className={styles.ctaButton}>
        Explore Destinations
      </Link>
    </div>
  );
};

export default Home;
