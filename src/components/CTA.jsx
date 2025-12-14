import React, { useState } from 'react';
import './CTA.css';

const CTA = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you! We'll contact you at ${email}`);
    setEmail('');
  };

  return (
    <section id="cta" className="cta">
      <div className="container">
        <div className="cta-content">
          <h2>Ready to Transform Your Business?</h2>
          <p>Join thousands of successful startups today. No credit card required for the free trial.</p>
          
          <form onSubmit={handleSubmit} className="cta-form">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary">
              Start Free Trial
            </button>
          </form>
          
          <div className="cta-features">
            <div className="feature">✓ 14-day free trial</div>
            <div className="feature">✓ No credit card required</div>
            <div className="feature">✓ Cancel anytime</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;