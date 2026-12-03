import React, { useEffect } from "react";
import { Link, useParams, useNavigate, useLocation } from "react-router-dom";
import { services } from "./Services";
import "./ServiceDetails.css";

export default function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const service = services.find((item) => item.id === id);

  // Always scroll to top when service details page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleBackClick = (e) => {
    e.preventDefault();
    
    // Check if user came from Home page Services section or separate Services page
    const referrer = sessionStorage.getItem('servicesReferrer');
    
    if (referrer === 'home') {
      // Go back to Home page Services section
      navigate('/#services');
      sessionStorage.removeItem('servicesReferrer');
    } else {
      // Go back to separate Services page with scroll restoration
      navigate('/services', { state: { fromServiceDetails: true } });
    }
  };

  if (!service) {
    return (
      <div className="service-not-found">
        <h1>Service Not Found</h1>
        <Link to="/services" onClick={handleBackClick}>Back to Services</Link>
      </div>
    );
  }

  return (
    <main className="service-details-page">
      <div className="service-details-container">
        <Link to="/services" className="service-back" onClick={handleBackClick}>
          ← Back to Services
        </Link>

        <span className="service-detail-label">
          TECHNEYSOFT / OUR SERVICES
        </span>

        <div className="service-detail-icon">
          <h2>{service.title}</h2>
        </div>

        <h1>{service.title}</h1>

        <p className="service-detail-description">
          {service.description}
        </p>

        <div className="service-detail-line" />

        <h2 className="service-features-heading">
          What We Provide
        </h2>

        <div className="service-features-grid">
          {service.features.map((feature, index) => (
            <div className="service-feature" key={index}>
              <span>✓</span>
              {feature}
            </div>
          ))}
        </div>

        <div className="service-detail-cta">
          <div>
            <h2>Ready to Get Started?</h2>
            <p>
              Let's discuss how TECHNEYSOFT can help
              bring your project to life.
            </p>
          </div>
          <Link to="/contact">
            Contact Us →
          </Link>
        </div>
      </div>
    </main>
  );
}
