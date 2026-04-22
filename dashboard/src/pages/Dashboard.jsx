import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import './Dashboard.css';

const Dashboard = () => {
  // Mock data
  const kpiData = {
    activeAttackers: 12,
    deceptionsDeployed: 8,
    highRiskIncidents: 3,
    avgDeceptionTime: '4.2 min'
  };

  const alertsOverTime = [
    { time: '00:00', alerts: 2 },
    { time: '04:00', alerts: 5 },
    { time: '08:00', alerts: 8 },
    { time: '12:00', alerts: 12 },
    { time: '16:00', alerts: 7 },
    { time: '20:00', alerts: 4 },
  ];

  const deceptionSuccess = [
    { type: 'SSH Honeypot', success: 85 },
    { type: 'Fake Database', success: 72 },
    { type: 'File Share', success: 91 },
  ];

  const recentActivity = [
    'SSH brute-force detected from 192.168.1.100',
    'Fake SSH honeypot deployed for attacker 192.168.1.100',
    'Attacker interacted with honeypot for 3 minutes',
    'Database scan detected from 10.0.0.50',
    'Fake database deployed as countermeasure',
  ];

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      <div className="kpi-grid">
        <div className="kpi-card">
          <h3>Active Attackers</h3>
          <div className="kpi-value">{kpiData.activeAttackers}</div>
        </div>
        <div className="kpi-card">
          <h3>Deceptions Deployed</h3>
          <div className="kpi-value">{kpiData.deceptionsDeployed}</div>
        </div>
        <div className="kpi-card">
          <h3>High-Risk Incidents</h3>
          <div className="kpi-value">{kpiData.highRiskIncidents}</div>
        </div>
        <div className="kpi-card">
          <h3>Avg Deception Time</h3>
          <div className="kpi-value">{kpiData.avgDeceptionTime}</div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Alerts Over Time</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={alertsOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
              <XAxis dataKey="time" stroke="#cccccc" />
              <YAxis stroke="#cccccc" />
              <Tooltip contentStyle={{ backgroundColor: '#2d2d2d', border: 'none' }} />
              <Line type="monotone" dataKey="alerts" stroke="#00d4aa" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Deception Success Rate</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={deceptionSuccess}>
              <CartesianGrid strokeDasharray="3 3" stroke="#404040" />
              <XAxis dataKey="type" stroke="#cccccc" />
              <YAxis stroke="#cccccc" />
              <Tooltip contentStyle={{ backgroundColor: '#2d2d2d', border: 'none' }} />
              <Bar dataKey="success" fill="#00d4aa" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="activity-card">
        <h3>Recent Activity</h3>
        <ul className="activity-list">
          {recentActivity.map((activity, index) => (
            <li key={index}>{activity}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;