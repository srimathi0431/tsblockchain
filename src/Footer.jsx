import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Mail, Phone, Globe, MapPin, MessageCircle } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (e, path, sectionId = null) => {
    e.preventDefault();

    // If we have a sectionId and we're on home page, scroll to section
    if (sectionId && location.pathname === '/') {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } 
    // If we have a sectionId but not on home, navigate to home then scroll
    else if (sectionId && location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
    // Otherwise, navigate to the route
    else {
      navigate(path);
    }
  };

  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* Company Info */}
        <div className="footer-col company-info">
          <a href="/" onClick={(e) => handleNavigation(e, '/')} className="footer-logo" style={{textDecoration: 'none', cursor: 'pointer'}}>
            <span className="logo-icon">TS</span>
            <span className="logo-text">TECHNEYSOFT</span>
          </a>
          <p className="company-description">
            Building modern IT solutions, websites and applications designed to
            help businesses grow and scale.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h3 className="footer-heading">QUICK LINKS</h3>
          <ul className="footer-links">
            <li><a href="/" onClick={(e) => handleNavigation(e, '/')}>Home</a></li>
            <li><a href="#about" onClick={(e) => handleNavigation(e, '/', 'about')}>About</a></li>
            <li><a href="/services" onClick={(e) => handleNavigation(e, '/services')}>Services</a></li>
            <li><a href="#blockchain" onClick={(e) => handleNavigation(e, '/', 'blockchain')}>Blockchain</a></li>
          </ul>
        </div>

        {/* Company */}
        <div className="footer-col">
          <h3 className="footer-heading">COMPANY</h3>
          <ul className="footer-links">
            <li><a href="#about" onClick={(e) => handleNavigation(e, '/', 'about')}>Why Techneysoft</a></li>
            <li><a href="#contact" onClick={(e) => handleNavigation(e, '/', 'contact')}>Contact</a></li>
          </ul>
        </div>

        {/* Get In Touch */}
        <div className="footer-col contact-col">
          <h3 className="footer-heading">GET IN TOUCH</h3>
          <div className="contact-items">
            <div className="contact-item">
              <Mail size={16} />
              <a href="mailto:info@techneysoft.net">info@techneysoft.net</a>
            </div>
            <div className="contact-item">
              <Phone size={16} />
              <div className="phone-group">
                <a href="tel:+916383308994">+91 63833 08994</a>
                <div className="phone-actions">
                  <a href="tel:+916383308994" className="action-btn" aria-label="Call">
                    <Phone size={12} />
                  </a>
                  <a href="https://wa.me/916383308994" target="_blank" rel="noopener noreferrer" className="action-btn" aria-label="Message">
                    <MessageCircle size={12} />
                  </a>
                </div>
              </div>
            </div>
            <div className="contact-item">
              <Phone size={16} />
              <div className="phone-group">
                <a href="tel:+919787158766">+91 9787158766</a>
                <div className="phone-actions">
                  <a href="tel:+919787158766" className="action-btn" aria-label="Call">
                    <Phone size={12} />
                  </a>
                  <a href="https://wa.me/919787158766" target="_blank" rel="noopener noreferrer" className="action-btn" aria-label="Message">
                    <MessageCircle size={12} />
                  </a>
                </div>
              </div>
            </div>
            <div className="contact-item">
              <Globe size={16} />
              <a href="https://www.techneysoft.net" target="_blank" rel="noopener noreferrer">
                www.techneysoft.net
              </a>
            </div>
            <div className="contact-item">
              <MapPin size={16} />
              <a 
                href="https://www.google.com/maps/place/Techneysoft/@11.4501548,78.1451264,15z/data=!4m6!3m5!1s0x3babc30021b67773:0x89f16821cd6a1bdc!8m2!3d11.4437682!4d78.1495718!16s%2Fg%2F11n9v3h8s5?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                style={{cursor: 'pointer'}}
              >
                PSK COMPLEX, 1/29, Koonavelampatti, Rasipuram, Tamil Nadu 637401, India
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>© 2025 Techneysoft. All rights reserved.</p>
      </div>
    </footer>
  );
}
