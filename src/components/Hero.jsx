import React from 'react';
import { FaArrowRight, FaPlayCircle } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Streamline Your Workflow with 
            <span className="highlight"> Intelligent Task Management</span>
          </h1>
          <p className="hero-subtitle">
            TaskFlow helps teams collaborate, automate workflows, and boost productivity 
            with AI-powered task management solutions.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary btn-large">
              Start Free Trial <FaArrowRight />
            </button>
            <button className="btn-secondary">
              <FaPlayCircle /> Watch Demo
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <h3>10,000+</h3>
              <p>Teams Trust Us</p>
            </div>
            <div className="stat">
              <h3>99.9%</h3>
              <p>Uptime</p>
            </div>
            <div className="stat">
              <h3>4.8/5</h3>
              <p>Customer Rating</p>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="dashboard-preview">
            {/* Dashboard preview graphic */}
            <div className="dashboard-header">
              <div className="dashboard-nav">
                <span className="nav-item active">Dashboard</span>
                <span className="nav-item">Projects</span>
                <span className="nav-item">Calendar</span>
              </div>
            </div>
            <div className="dashboard-content">
              <div className="task-card completed">
                <span>✓</span>
                <span>Design Landing Page</span>
              </div>
              <div className="task-card in-progress">
                <span>🔄</span>
                <span>Develop API Integration</span>
              </div>
              <div className="task-card pending">
                <span>⏰</span>
                <span>Team Meeting</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;