import React from 'react';
import Hero from './components/Hero';
import LaptopShowcase from './components/LaptopShowcase';
import CallToAction from './components/CallToAction';

function App() {
  return (
    <div className="min-h-screen bg-geometric-pattern">
      <Hero />
      <LaptopShowcase />
      <CallToAction />
    </div>
  );
}

export default App;