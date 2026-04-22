import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about">
      <h1>About - Autonomous Deception Platform</h1>

      <div className="architecture-section">
        <h2>High-Level Architecture</h2>
        <div className="architecture-diagram">
          <div className="architecture-flow">
            <div className="flow-step">
              <div className="step-icon">🔍</div>
              <div className="step-title">Detection</div>
              <div className="step-description">Monitor network traffic and system logs for suspicious activity</div>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-icon">🧠</div>
              <div className="step-title">Threat Intelligence</div>
              <div className="step-description">Analyze attacker behavior and estimate intent</div>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-icon">🎭</div>
              <div className="step-title">Deception</div>
              <div className="step-description">Deploy automated deception assets to mislead attackers</div>
            </div>
            <div className="flow-arrow">→</div>
            <div className="flow-step">
              <div className="step-icon">📈</div>
              <div className="step-title">Learning</div>
              <div className="step-description">Update deception strategies based on outcomes</div>
            </div>
          </div>
        </div>
      </div>

      <div className="disclaimer-section">
        <h2>Disclaimer</h2>
        <p>
          This is a simulated research project demonstrating autonomous cyber deception concepts.
          All data displayed is mock data for demonstration purposes only.
        </p>
        <p>
          The platform showcases how AI-driven deception can enhance cybersecurity by:
        </p>
        <ul>
          <li>Automatically detecting and classifying threats</li>
          <li>Deploying appropriate deception mechanisms</li>
          <li>Learning from attacker interactions to improve defenses</li>
          <li>Providing comprehensive visibility into security posture</li>
        </ul>
      </div>
    </div>
  );
};

export default About;