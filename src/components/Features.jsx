import React from 'react';
import { FaRobot, FaUsers, FaChartLine, FaSync } from 'react-icons/fa';

const Features = () => {
  const features = [
    {
      icon: <FaRobot />,
      title: "AI-Powered Automation",
      description: "Automate repetitive tasks with intelligent workflows"
    },
    {
      icon: <FaUsers />,
      title: "Team Collaboration",
      description: "Real-time collaboration and task assignment"
    },
    {
      icon: <FaChartLine />,
      title: "Advanced Analytics",
      description: "Track productivity with detailed insights"
    },
    {
      icon: <FaSync />,
      title: "Seamless Integration",
      description: "Connect with your favorite tools"
    }
  ];

  return (
    <section id="features" className="features">
      <div className="container">
        <div className="section-header">
          <h2>Powerful Features for Modern Teams</h2>
          <p>Everything you need to manage projects efficiently</p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;