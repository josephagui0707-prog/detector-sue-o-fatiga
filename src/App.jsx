import React, { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Features from './components/Features/Features';
import Dashboard from './components/Dashboard/Dashboard';
import DetectionApp from './components/DetectionApp/DetectionApp';
import './index.css';

function App() {
  const [view, setView] = useState('home');

  return (
    <div className="App">
      <Navbar view={view} setView={setView} />
      {view === 'home' && <Hero setView={setView} />}
      {view === 'home' && <Features />}
      {view === 'dashboard' && <Dashboard />}
      {view === 'detector' && <DetectionApp />}
    </div>
  );
}

export default App;
