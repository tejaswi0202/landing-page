import React from 'react';
import { FaCheck } from 'react-icons/fa';

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "$0",
      period: "/month",
      description: "Perfect for individuals",
      features: [
        "Up to 3 projects",
        "Basic task management",
        "1GB storage",
        "Email support"
      ],
      highlighted: false
    },
    {
      name: "Pro",
      price: "$19",
      period: "/month",
      description: "Best for small teams",
      features: [
        "Unlimited projects",
        "Advanced analytics",
        "10GB storage",
        "Priority support",
        "AI automation",
        "Team collaboration"
      ],
      highlighted: true
    },
    {
      name: "Enterprise",
      price: "$49",
      period: "/month",
      description: "For large organizations",
      features: [
        "Everything in Pro",
        "Custom workflows",
        "Unlimited storage",
        "Dedicated support",
        "Custom integrations",
        "Advanced security"
      ],
      highlighted: false
    }
  ];

  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <div className="section-header">
          <h2>Simple, Transparent Pricing</h2>
          <p>Choose the plan that fits your needs</p>
        </div>
        <div className="pricing-cards">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`pricing-card ${plan.highlighted ? 'highlighted' : ''}`}
            >
              {plan.highlighted && <div className="popular-badge">Most Popular</div>}
              <h3>{plan.name}</h3>
              <div className="price">
                <span className="price-amount">{plan.price}</span>
                <span className="price-period">{plan.period}</span>
              </div>
              <p className="plan-description">{plan.description}</p>
              <ul className="features-list">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>
                    <FaCheck /> {feature}
                  </li>
                ))}
              </ul>
              <button className={`btn-${plan.highlighted ? 'primary' : 'secondary'}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;