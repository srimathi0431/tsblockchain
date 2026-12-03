import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle click outside to close mobile menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      const hamburger = document.querySelector('.hamburger-menu');
      const mobileMenu = document.querySelector('.mobile-menu');
      
      if (isMobileMenuOpen && 
          hamburger && !hamburger.contains(event.target) &&
          mobileMenu && !mobileMenu.contains(event.target)) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileMenuOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Handle navigation - routes to pages or scrolls to sections
  const handleNavigation = (e, path, sectionId = null) => {
    e.preventDefault();
    closeMobileMenu();

    // Small delay to let mobile menu close animation complete
    setTimeout(() => {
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
    }, 100);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        {/* LEFT SIDE - BRAND */}
        <a href="/" onClick={(e) => handleNavigation(e, '/')} className="navbar-brand">
          <div className="brand-logo">TS</div>
          <div className="brand-divider" />
          <div className="brand-text">
            <h2>TECHNEY<span>SOFT</span></h2>
            <p>Blockchain | Web3 | FinTech</p>
          </div>
        </a>

        {/* CENTER - DESKTOP NAVIGATION */}
        <div className="navbar-menu desktop-only">
          <a href="/" onClick={(e) => handleNavigation(e, '/')} className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            Home
          </a>
          <a href="#about" onClick={(e) => handleNavigation(e, '/', 'about')} className="nav-link">
            About
          </a>
          <a href="/services" onClick={(e) => handleNavigation(e, '/services')} className={`nav-link ${location.pathname.startsWith('/services') ? 'active' : ''}`}>
            Services
          </a>
          <a href="#blockchain" onClick={(e) => handleNavigation(e, '/', 'blockchain')} className="nav-link">
            Blockchain
          </a>
          <a href="/trade" onClick={(e) => handleNavigation(e, '/trade')} className={`nav-link ${location.pathname === '/trade' ? 'active' : ''}`}>
            Trading
          </a>
          <a href="#web3" onClick={(e) => handleNavigation(e, '/', 'web3')} className="nav-link">
            Web3
          </a>
          <a href="#contact" onClick={(e) => handleNavigation(e, '/', 'contact')} className="nav-link">
            Contact
          </a>
        </div>

        {/* RIGHT SIDE - CTA BUTTON */}
        <a href="#contact" onClick={(e) => handleNavigation(e, '/', 'contact')} className="nav-cta desktop-only">
          <span className="cta-icon">↗</span>
          Get Started
        </a>

        {/* HAMBURGER MENU - MOBILE ONLY */}
        <button 
          className={`hamburger-menu ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-content">
          <a href="/" onClick={(e) => handleNavigation(e, '/')} className={`mobile-nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            <span className="mobile-link-icon">●</span>
            Home
          </a>
          <a href="#about" onClick={(e) => handleNavigation(e, '/', 'about')} className="mobile-nav-link">
            <span className="mobile-link-icon">●</span>
            About
          </a>
          <a href="/services" onClick={(e) => handleNavigation(e, '/services')} className={`mobile-nav-link ${location.pathname.startsWith('/services') ? 'active' : ''}`}>
            <span className="mobile-link-icon">●</span>
            Services
          </a>
          <a href="#blockchain" onClick={(e) => handleNavigation(e, '/', 'blockchain')} className="mobile-nav-link">
            <span className="mobile-link-icon">●</span>
            Blockchain
          </a>
          <a href="/trade" onClick={(e) => handleNavigation(e, '/trade')} className={`mobile-nav-link ${location.pathname === '/trade' ? 'active' : ''}`}>
            <span className="mobile-link-icon">●</span>
            Trading
          </a>
          <a href="#web3" onClick={(e) => handleNavigation(e, '/', 'web3')} className="mobile-nav-link">
            <span className="mobile-link-icon">●</span>
            Web3
          </a>
          <a href="#contact" onClick={(e) => handleNavigation(e, '/', 'contact')} className="mobile-nav-link">
            <span className="mobile-link-icon">●</span>
            Contact
          </a>

          {/* Mobile CTA */}
          <a href="#contact" onClick={(e) => handleNavigation(e, '/', 'contact')} className="mobile-cta">
            <span className="cta-icon">↗</span>
            Get Started
          </a>
        </div>
      </div>

      {/* MOBILE MENU OVERLAY */}
      {isMobileMenuOpen && (
        <div 
          className="mobile-menu-overlay" 
          onClick={closeMobileMenu}
        />
      )}
    </nav>
  );
}

export default Navbar;
