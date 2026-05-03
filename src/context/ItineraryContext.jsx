import React, { createContext, useState, useEffect } from 'react';

export const ItineraryContext = createContext();

export const ItineraryProvider = ({ children }) => {
  const [itineraryItems, setItineraryItems] = useState(() => {
    // Load from local storage if available to persist data
    const saved = localStorage.getItem('travel-itinerary');
    return saved ? JSON.parse(saved) : [];
  });

  // Save to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem('travel-itinerary', JSON.stringify(itineraryItems));
  }, [itineraryItems]);

  const addItem = (item) => {
    // Check if already added to avoid duplicates
    if (!itineraryItems.find(i => i.id === item.id)) {
      setItineraryItems([...itineraryItems, { ...item, days: 1, customCost: item.estimatedCost }]);
    } else {
      alert(`${item.name} is already in your itinerary!`);
    }
  };

  const removeItem = (id) => {
    setItineraryItems(itineraryItems.filter(item => item.id !== id));
  };

  const updateItem = (id, field, value) => {
    setItineraryItems(itineraryItems.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const totalBudget = itineraryItems.reduce((acc, item) => acc + Number(item.customCost), 0);

  return (
    <ItineraryContext.Provider value={{
      itineraryItems,
      addItem,
      removeItem,
      updateItem,
      totalBudget
    }}>
      {children}
    </ItineraryContext.Provider>
  );
};
