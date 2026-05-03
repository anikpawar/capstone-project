import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import { ItineraryProvider } from './context/ItineraryContext';
import './index.css'; // Make sure global styles are applied

// Lazy load pages for performance optimization
const Home = lazy(() => import('./pages/Home'));
const Destinations = lazy(() => import('./pages/Destinations'));
const Planner = lazy(() => import('./pages/Planner'));

function App() {
  return (
    <ItineraryProvider>
      <Router>
        <Navbar />
        {/* Suspense is required when using React.lazy */}
        <Suspense fallback={<div style={{ textAlign: 'center', marginTop: '3rem', fontSize: '1.2rem' }}>Loading Page...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/planner" element={<Planner />} />
          </Routes>
        </Suspense>
      </Router>
    </ItineraryProvider>
  );
}

export default App;
