import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ItineraryContext } from '../context/ItineraryContext';
import styles from './Planner.module.css';

const Planner = () => {
  const { itineraryItems, removeItem, updateItem, totalBudget } = useContext(ItineraryContext);

  if (itineraryItems.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <h2>Your itinerary is empty</h2>
          <p>Start adding some amazing destinations to your plan!</p>
          <br />
          <Link to="/destinations" style={{ color: '#3498db', textDecoration: 'none', fontWeight: 'bold' }}>
            Go to Destinations &rarr;
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>My Itinerary</h2>
        <div className={styles.budget}>
          Total Budget: ${totalBudget}
        </div>
      </div>

      <div className={styles.list}>
        {itineraryItems.map(item => (
          <div key={item.id} className={styles.itemCard}>
            <img src={item.imageUrl} alt={item.name} className={styles.itemImage} />
            <div className={styles.itemDetails}>
              <div>
                <div className={styles.itemHeader}>
                  <h3 className={styles.itemName}>{item.name}</h3>
                  <button 
                    className={styles.removeButton}
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
                <p style={{ color: '#7f8c8d', fontSize: '0.9rem', margin: '0.5rem 0' }}>
                  {item.description}
                </p>
              </div>

              <div className={styles.controls}>
                <div className={styles.controlGroup}>
                  <span className={styles.label}>Days:</span>
                  <input 
                    type="number" 
                    min="1"
                    className={styles.input}
                    value={item.days}
                    onChange={(e) => updateItem(item.id, 'days', e.target.value)}
                  />
                </div>
                <div className={styles.controlGroup}>
                  <span className={styles.label}>Est. Cost ($):</span>
                  <input 
                    type="number" 
                    min="0"
                    className={styles.input}
                    value={item.customCost}
                    onChange={(e) => updateItem(item.id, 'customCost', e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Planner;
