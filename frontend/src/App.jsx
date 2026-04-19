import { useState, useCallback } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Ticker from './components/Ticker';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import TokenGrid from './components/TokenGrid';
import Features from './components/Features';
import Footer from './components/Footer';

function App() {
  const [cursor, setCursor] = useState({ x: -9999, y: -9999 });

  const handleMouseMove = useCallback((e) => {
    setCursor({ x: e.clientX, y: e.clientY });
  }, []);

  return (
    <div className="app" onMouseMove={handleMouseMove}>
      {/* Fixed grid background */}
      <div className="grid-bg" />
      <div className="grid-fade" />

      {/* Global cursor spotlight — follows the mouse across the entire page */}
      <div
        className="cursor-glow"
        style={{
          background: `radial-gradient(520px circle at ${cursor.x}px ${cursor.y}px, rgba(184,188,200,0.072) 0%, transparent 70%)`,
        }}
      />

      {/* Sticky nav */}
      <Navbar />

      {/* Scrolling price ticker */}
      <Ticker />

      {/* Page content */}
      <div className="page">
        <Hero />
        <HowItWorks />
        <TokenGrid />
        <Features />
        <Footer />
      </div>
    </div>
  );
}

export default App;
