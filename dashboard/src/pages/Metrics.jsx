import React, { useState, useEffect } from 'react';
import { loadCSV } from '../services/csvLoader';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import './Metrics.css';

const Metrics = () => {
  const [metrics, setMetrics] = useState([]);

  useEffect(() => {
    loadCSV('/data/metrics_summary.csv').then(setMetrics);
  }, []);

  // Mock executive metrics
  const executiveMetrics = {
    attackersDetected: 247,
    attackersDeceived: 189,
    avgDeceptionDuration: '4.2 min',
    riskReduction: '76%'
  };

  // Mock comparative data
  const comparativeData = [
    { period: 'Week 1', detected: 45, deceived: 32 },
    { period: 'Week 2', detected: 52, deceived: 41 },
    { period: 'Week 3', detected: 48, deceived: 39 },
    { period: 'Week 4', detected: 61, deceived: 48 },
  ];

  return (
    <div className="metrics">
      <h1>Executive Metrics</h1>
      <p className="metrics-description">
        Business-focused security metrics measuring deception effectiveness and risk reduction
      </p>

      <div className="executive-kpis">
        <div className="kpi-card">
          <h3>Attackers Detected</h3>
          <div className="kpi-value">{executiveMetrics.attackersDetected}</div>
          <div className="kpi-trend">+12% vs last month</div>
        </div>
        <div className="kpi-card">
          <h3>Attackers Deceived</h3>
          <div className="kpi-value">{executiveMetrics.attackersDeceived}</div>
          <div className="kpi-trend">+18% vs last month</div>
        </div>
        <div className="kpi-card">
          <h3>Avg Deception Duration</h3>
          <div className="kpi-value">{executiveMetrics.avgDeceptionDuration}</div>
          <div className="kpi-trend">-8% vs last month</div>
        </div>
        <div className="kpi-card">
          <h3>Risk Reduction</h3>
          <div className="kpi-value">{executiveMetrics.riskReduction}</div>
          <div className="kpi-trend">+5% vs last month</div>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart-container">
          <h3>Detected vs Deceived Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={metrics.length > 0 ? metrics : comparativeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
              <XAxis dataKey="timestamp" stroke="#cccccc" />
              <YAxis stroke="#cccccc" />
              <Tooltip contentStyle={{ backgroundColor: '#2d2d2d', border: 'none' }} />
              <Line type="monotone" dataKey="attackers_detected" stroke="#ff6b35" strokeWidth={2} name="Detected" />
              <Line type="monotone" dataKey="attackers_deceived" stroke="#00d4aa" strokeWidth={2} name="Deceived" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3>Weekly Performance Comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={comparativeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
              <XAxis dataKey="period" stroke="#cccccc" />
              <YAxis stroke="#cccccc" />
              <Tooltip contentStyle={{ backgroundColor: '#2d2d2d', border: 'none' }} />
              <Bar dataKey="detected" fill="#ff6b35" name="Detected" />
              <Bar dataKey="deceived" fill="#00d4aa" name="Deceived" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Metrics;