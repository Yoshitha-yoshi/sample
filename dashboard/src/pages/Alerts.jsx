import React, { useState, useEffect } from 'react';
import { loadCSV } from '../services/csvLoader';
import './Alerts.css';

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [filteredAlerts, setFilteredAlerts] = useState([]);
  const [severityFilter, setSeverityFilter] = useState('all');
  const [eventTypeFilter, setEventTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('timestamp');
  const [sortOrder, setSortOrder] = useState('desc');

  useEffect(() => {
    loadCSV('/data/detection_events.csv').then((data) => {
      setAlerts(data);
      setFilteredAlerts(data);
    });
  }, []);

  useEffect(() => {
    let filtered = alerts;

    if (severityFilter !== 'all') {
      filtered = filtered.filter(alert => alert.severity === severityFilter);
    }

    if (eventTypeFilter !== 'all') {
      filtered = filtered.filter(alert => alert.event_type === eventTypeFilter);
    }

    // Sort
    filtered.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];

      if (sortBy === 'timestamp') {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      }

      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    setFilteredAlerts(filtered);
  }, [alerts, severityFilter, eventTypeFilter, sortBy, sortOrder]);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return '#ff6b35';
      case 'medium': return '#ffd23f';
      case 'low': return '#4ade80';
      default: return '#cccccc';
    }
  };

  const uniqueSeverities = [...new Set(alerts.map(a => a.severity))];
  const uniqueEventTypes = [...new Set(alerts.map(a => a.event_type))];

  return (
    <div className="alerts">
      <h1>Alerts</h1>
      <p className="alerts-description">
        Real-time detection events and security alerts from the platform
      </p>

      <div className="filters-section">
        <div className="filter-group">
          <label>Severity:</label>
          <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)}>
            <option value="all">All</option>
            {uniqueSeverities.map(sev => (
              <option key={sev} value={sev}>{sev}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Event Type:</label>
          <select value={eventTypeFilter} onChange={(e) => setEventTypeFilter(e.target.value)}>
            <option value="all">All</option>
            {uniqueEventTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Sort By:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="timestamp">Time</option>
            <option value="severity">Severity</option>
            <option value="alert_confidence">Confidence</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Order:</label>
          <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>
      </div>

      <div className="alerts-table-container">
        <table className="alerts-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Source IP</th>
              <th>Target Asset</th>
              <th>Event Type</th>
              <th>Severity</th>
              <th>Confidence</th>
            </tr>
          </thead>
          <tbody>
            {filteredAlerts.slice(0, 100).map((alert, index) => (
              <tr key={index}>
                <td>{alert.timestamp}</td>
                <td>{alert.source_ip}</td>
                <td>{alert.target_asset}</td>
                <td>{alert.event_type}</td>
                <td>
                  <span
                    className="severity-badge"
                    style={{ backgroundColor: getSeverityColor(alert.severity) }}
                  >
                    {alert.severity}
                  </span>
                </td>
                <td>{alert.alert_confidence}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Alerts;
