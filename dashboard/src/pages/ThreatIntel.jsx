import React, { useState, useEffect } from 'react';
import { loadCSV } from '../services/csvLoader';
import './ThreatIntel.css';

const ThreatIntel = () => {
  const [intel, setIntel] = useState([]);

  useEffect(() => {
    loadCSV('/data/threat_intel_assessments.csv').then(setIntel);
  }, []);

  const getConfidenceColor = (score) => {
    const numScore = parseFloat(score);
    if (numScore >= 80) return '#4ade80';
    if (numScore >= 60) return '#ffd23f';
    return '#ff6b35';
  };

  const getSkillColor = (skill) => {
    switch (skill.toLowerCase()) {
      case 'expert': return '#ff6b35';
      case 'advanced': return '#ffd23f';
      case 'intermediate': return '#00d4aa';
      case 'beginner': return '#4ade80';
      default: return '#cccccc';
    }
  };

  return (
    <div className="threat-intel">
      <h1>Threat Intelligence</h1>
      <p className="threat-intel-description">
        AI-powered analysis of attacker behavior, intent, and capabilities
      </p>

      <div className="intel-grid">
        {intel.slice(0, 20).map((threat, index) => (
          <div key={index} className="intel-card">
            <div className="intel-header">
              <h3>{threat.source_ip}</h3>
              <div className="confidence-meter">
                <div
                  className="confidence-bar"
                  style={{
                    width: `${threat.confidence_score}%`,
                    backgroundColor: getConfidenceColor(threat.confidence_score)
                  }}
                ></div>
                <span className="confidence-text">{threat.confidence_score}%</span>
              </div>
            </div>

            <div className="intel-details">
              <div className="detail-item">
                <span className="label">Estimated Intent:</span>
                <span className="value">{threat.estimated_intent}</span>
              </div>

              <div className="detail-item">
                <span className="label">Skill Level:</span>
                <span
                  className="value skill-badge"
                  style={{ backgroundColor: getSkillColor(threat.skill_level) }}
                >
                  {threat.skill_level}
                </span>
              </div>

              <div className="detail-item">
                <span className="label">Automation Likelihood:</span>
                <span className="value">{threat.automation_likelihood}</span>
              </div>

              <div className="detail-item">
                <span className="label">Actor Type:</span>
                <span className="value">{threat.actor_type}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThreatIntel;