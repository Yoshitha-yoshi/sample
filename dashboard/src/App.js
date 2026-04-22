import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Alerts from './pages/Alerts';
import ThreatIntel from './pages/ThreatIntel';
import AttackTimeline from './pages/AttackTimeline';
import Deception from './pages/Deception';
import Metrics from './pages/Metrics';
import About from './pages/About';
import './App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/threat-intel" element={<ThreatIntel />} />
          <Route path="/timeline" element={<AttackTimeline />} />
          <Route path="/deception" element={<Deception />} />
          <Route path="/metrics" element={<Metrics />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
