import React from 'react';
import './Deception.css';

const Deception = () => {
  // Mock data
  const deceptionAssets = [
    {
      id: 1,
      name: 'SSH Honeypot',
      type: 'Network Service',
      status: 'active',
      linkedAttacker: '192.168.1.100',
      reasoning: 'High-confidence brute-force attack detected',
      interactions: {
        commandsExecuted: 12,
        timeSpent: '5.2 min',
        depth: 'Medium'
      }
    },
    {
      id: 2,
      name: 'Fake Database',
      type: 'Application',
      status: 'idle',
      linkedAttacker: null,
      reasoning: 'Prepared for SQL injection attempts',
      interactions: {
        commandsExecuted: 0,
        timeSpent: '0 min',
        depth: 'N/A'
      }
    },
    {
      id: 3,
      name: 'Fake File Share',
      type: 'Network Share',
      status: 'active',
      linkedAttacker: '10.0.0.50',
      reasoning: 'SMB scanning detected',
      interactions: {
        commandsExecuted: 8,
        timeSpent: '3.1 min',
        depth: 'Low'
      }
    }
  ];

  return (
    <div className="deception">
      <h1>Deception Assets</h1>
      <p className="deception-description">
        Active defense mechanisms deployed to mislead and contain attackers
      </p>

      <div className="deception-grid">
        {deceptionAssets.map((asset) => (
          <div key={asset.id} className="deception-card">
            <div className="deception-header">
              <h3>{asset.name}</h3>
              <span className={`status-badge ${asset.status}`}>
                {asset.status}
              </span>
            </div>

            <div className="deception-details">
              <div className="detail-row">
                <span className="label">Type:</span>
                <span className="value">{asset.type}</span>
              </div>

              <div className="detail-row">
                <span className="label">Linked Attacker:</span>
                <span className="value">
                  {asset.linkedAttacker || 'None'}
                </span>
              </div>

              <div className="detail-row">
                <span className="label">Reasoning:</span>
                <span className="value">{asset.reasoning}</span>
              </div>
            </div>

            <div className="interactions-section">
              <h4>Interactions</h4>
              <div className="interaction-metrics">
                <div className="metric">
                  <span className="metric-value">{asset.interactions.commandsExecuted}</span>
                  <span className="metric-label">Commands</span>
                </div>
                <div className="metric">
                  <span className="metric-value">{asset.interactions.timeSpent}</span>
                  <span className="metric-label">Time Spent</span>
                </div>
                <div className="metric">
                  <span className="metric-value">{asset.interactions.depth}</span>
                  <span className="metric-label">Depth</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Deception;