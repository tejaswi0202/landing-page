import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechSolutions",
      content: "This platform helped us launch 3 months ahead of schedule. The ROI was incredible!",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Founder, GreenStart",
      content: "The analytics tools gave us insights we never had before. Highly recommended!",
      rating: 5
    },
    {
      name: "Emma Davis",
      role: "Product Manager, InnovateCo",
      content: "Customer support is outstanding. They truly care about our success.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-header">
          <h2>Trusted by Innovators Worldwide</h2>
          <p>See what our customers say about their experience</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="stars">
                {'★'.repeat(testimonial.rating)}
              </div>
              <p className="testimonial-content">"{testimonial.content}"</p>
              <div className="testimonial-author">
                <h4>{testimonial.name}</h4>
                <p>{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;