import React from 'react';
import './AttackTimeline.css';

const AttackTimeline = () => {
  // Mock data
  const timelineEvents = [
    {
      id: 1,
      timestamp: '2024-04-15 08:30:15',
      type: 'detection',
      description: 'SSH brute-force attempt detected from 192.168.1.100',
      icon: '🚨'
    },
    {
      id: 2,
      timestamp: '2024-04-15 08:30:20',
      type: 'deception',
      description: 'Fake SSH honeypot deployed automatically',
      icon: '🎭'
    },
    {
      id: 3,
      timestamp: '2024-04-15 08:31:45',
      type: 'interaction',
      description: 'Attacker attempts login with common credentials',
      icon: '🔑'
    },
    {
      id: 4,
      timestamp: '2024-04-15 08:32:10',
      type: 'interaction',
      description: 'Attacker executes basic commands (ls, pwd)',
      icon: '💻'
    },
    {
      id: 5,
      timestamp: '2024-04-15 08:35:22',
      type: 'interaction',
      description: 'Attacker attempts privilege escalation',
      icon: '⬆️'
    },
    {
      id: 6,
      timestamp: '2024-04-15 08:36:00',
      type: 'outcome',
      description: 'Deception successful - attacker contained for 5.75 minutes',
      icon: '✅'
    }
  ];

  return (
    <div className="attack-timeline">
      <h1>Attack Timeline</h1>
      <p className="timeline-description">
        End-to-end view of attack progression and automated deception response
      </p>

      <div className="timeline-container">
        {timelineEvents.map((event, index) => (
          <div key={event.id} className={`timeline-item ${event.type}`}>
            <div className="timeline-marker">
              <span className="timeline-icon">{event.icon}</span>
            </div>
            <div className="timeline-content">
              <div className="timeline-time">{event.timestamp}</div>
              <div className="timeline-description">{event.description}</div>
            </div>
            {index < timelineEvents.length - 1 && <div className="timeline-connector"></div>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AttackTimeline;