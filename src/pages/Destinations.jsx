import React, { useState, useEffect, useContext } from 'react';
import { ItineraryContext } from '../context/ItineraryContext';
import styles from './Destinations.module.css';

const Destinations = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const { addItem, itineraryItems } = useContext(ItineraryContext);

  useEffect(() => {
    // Simulating an API call using Fetch API
    fetch('/destinations.json')
      .then(response => response.json())
      .then(data => {
        setDestinations(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching destinations:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className={styles.loading}>Loading amazing places...</div>;
  }

  // Helper to check if item is already added
  const isAdded = (id) => itineraryItems.some(item => item.id === id);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Explore Destinations</h2>
      <div className={styles.grid}>
        {destinations.map(dest => (
          <div key={dest.id} className={styles.card}>
            <img src={dest.imageUrl} alt={dest.name} className={styles.image} />
            <div className={styles.cardContent}>
              <h3 className={styles.destinationName}>{dest.name}</h3>
              <p className={styles.description}>{dest.description}</p>
              <div className={styles.footer}>
                <span className={styles.cost}>${dest.estimatedCost} est.</span>
                <button 
                  className={styles.addButton}
                  onClick={() => addItem(dest)}
                  disabled={isAdded(dest.id)}
                >
                  {isAdded(dest.id) ? 'Added' : 'Add to Itinerary'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Destinations;
