import React, { useEffect } from "react";
import "./About.css";

const Icon = ({ name, size = 38 }) => {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  const icons = {
    users: <><circle cx="24" cy="14" r="6"/><circle cx="10" cy="18" r="4"/><circle cx="38" cy="18" r="4"/><path d="M12 39v-5a12 12 0 0 1 24 0v5z"/><path d="M3 37v-5a7 7 0 0 1 7-7M45 37v-5a7 7 0 0 0-7-7"/></>,
    layers: <><path d="m24 5 19 10-19 10L5 15z"/><path d="m5 24 19 10 19-10M5 33l19 10 19-10"/></>,
    trophy: <><path d="M15 7h18v11a9 9 0 0 1-18 0z"/><path d="M15 12H7v5a9 9 0 0 0 10 9M33 12h8v5a9 9 0 0 1-10 9M24 27v10M15 43h18M18 37h12"/></>,
    target: <><circle cx="23" cy="25" r="17"/><circle cx="23" cy="25" r="10"/><circle cx="23" cy="25" r="3"/><path d="m24 24 17-17M31 7h10v10"/></>,
    eye: <><path d="M3 24s8-14 21-14 21 14 21 14-8 14-21 14S3 24 3 24z"/><circle cx="24" cy="24" r="7"/></>,
    blockchain: <><path d="M24 5 34 11v12L24 29 14 23V11z"/><path d="M14 17 5 22v12l10 6 9-5M34 17l9 5v12l-10 6-9-5"/><path d="M24 29v14M5 22l10 6 9-5 10 5 9-6"/></>,
    chart: <><path d="M6 41h37M10 36V25h8v11M23 36V17h8v19M36 36V7h7v29"/><path d="m8 18 12-8 9 4L43 3"/></>,
    coins: <><ellipse cx="20" cy="12" rx="14" ry="6"/><path d="M6 12v8c0 3 6 6 14 6s14-3 14-6v-8M6 20v8c0 3 6 6 14 6"/><circle cx="34" cy="30" r="11"/><path d="M34 23v14M38 26h-6a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6h-6"/></>,
    bulb: <><path d="M17 31a15 15 0 1 1 14 0v5H17zM17 42h14M20 36h8M24 3v5M5 13l5 3M43 13l-5 3M4 29l6-1M44 29l-6-1"/></>,
    shield: <><path d="M24 4 41 10v13c0 11-7 17-17 21C14 40 7 34 7 23V10z"/><path d="m15 24 6 6 12-13"/></>,
    scale: <><rect x="19" y="19" width="10" height="10" rx="2"/><path d="M24 19V5M24 29v14M19 24H5M29 24h14M24 5l-5 5M24 5l5 5M5 24l5-5M5 24l5 5M43 24l-5-5M43 24l-5 5M24 43l-5-5M24 43l5-5"/></>,
    handshake: <><path d="m4 18 9-9 10 5 5-2 16 9-7 10-10-5-5 5-8-6z"/><path d="m13 9 8 5M23 14l-7 8M28 12l-7 8M18 30l-4 5M24 27l-4 6M30 26l-4 5"/></>,
  };
  return <svg {...common}>{icons[name]}</svg>;
};

function Globe() {
  return (
    <div className="about-globe-wrap">
      {/* Premium Floating Particles */}
      <div className="globe-particles">
        <span className="particle particle-1"></span>
        <span className="particle particle-2"></span>
        <span className="particle particle-3"></span>
        <span className="particle particle-4"></span>
        <span className="particle particle-5"></span>
        <span className="particle particle-6"></span>
      </div>
      
      {/* Main Globe Image */}
      <div className="globe-image-container">
        <img 
          src="/about.png" 
          alt="TECHNEYSOFT Blockchain Globe" 
          className="globe-image"
        />
        {/* Golden Glow Effect */}
        <div className="globe-glow"></div>
      </div>
    </div>
  );
}

const expertise = [
  {
    icon: "blockchain",
    title: "Blockchain",
    subtitle: "Development",
  },
  {
    icon: "layers",
    title: "Web3",
    subtitle: "Solutions",
  },
  {
    icon: "chart",
    title: "Trading &",
    subtitle: "FinTech",
  },
  {
    icon: "coins",
    title: "Digital",
    subtitle: "Assets",
  },
];

const values = [
  {
    icon: "bulb",
    title: "Innovation",
    description: "Constantly creating next-gen solutions.",
  },
  {
    icon: "shield",
    title: "Security",
    description: "Enterprise-grade protection & compliance.",
  },
  {
    icon: "scale",
    title: "Scalability",
    description: "Built to grow with your business.",
  },
  {
    icon: "handshake",
    title: "Reliability",
    description: "Stable, transparent and long-term partnership.",
  },
];

export default function About() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { 
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px'
      }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="about-page">
      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-hero-content reveal-left">
          <div className="about-badge">
            <span>✦</span> About Us
          </div>
          <h1>
            Beyond Technology.
            <br />
            <span>Building Tomorrow.</span>
          </h1>
          <p className="about-description">
            We are Techneysoft, a next-generation technology company
            focusing on Blockchain, Web3, Trading and FinTech solutions
            to create a more open, secure and decentralized digital world.
          </p>
          <div className="about-stats">
            <div className="about-stat">
              <Icon name="users" size={38}/>
              <div>
                <strong>10+</strong>
                <span>Global Clients</span>
              </div>
            </div>
            <div className="about-stat">
              <Icon name="layers" size={38}/>
              <div>
                <strong>25+</strong>
                <span>Projects Delivered</span>
              </div>
            </div>
            <div className="about-stat">
              <Icon name="trophy" size={38}/>
              <div>
                <strong>5+</strong>
                <span>Years of Innovation</span>
              </div>
            </div>
          </div>
        </div>
        <Globe />
      </section>

      {/* MISSION AND VISION */}
      <section className="about-mission-vision reveal">
        <article className="mv-card">
          <Icon name="target" size={32}/>
          <h2>Our <span>Mission</span></h2>
          <div className="mv-divider"></div>
          <p>
            To empower businesses and individuals with secure,
            innovative and decentralized technology solutions.
          </p>
        </article>
        <article className="mv-card">
          <Icon name="eye" size={32}/>
          <h2>Our <span>Vision</span></h2>
          <div className="mv-divider"></div>
          <p>
            To build a connected, inclusive and future-ready
            digital world through Blockchain and Web3 innovation.
          </p>
        </article>
      </section>

      {/* WHO WE ARE */}
      <section className="about-expertise reveal-left">
        <div className="about-section-heading">
          <span></span>
          <h2>Who We <b>Are</b></h2>
          <span></span>
        </div>
        <p className="expertise-description">
          A technology company specializing in Blockchain, Web3,
          Trading and FinTech solutions, with a mission to build
          a secure, transparent and decentralized digital economy.
        </p>
        <div className="expertise-grid">
          {expertise.map((item, index) => (
            <article className="expertise-card" key={index}>
              <div className="expertise-icon">
                <Icon name={item.icon} size={32}/>
              </div>
              <div>
                <h3>{item.title}</h3>
                <h3 className="gold-text">{item.subtitle}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="about-why reveal-right">
        <div className="about-section-heading">
          <span></span>
          <h2>Why Choose <b>Techneysoft?</b></h2>
          <span></span>
        </div>
        <div className="why-grid">
          {values.map((item, index) => (
            <article className="why-card" key={index}>
              <div className="why-icon">
                <Icon name={item.icon} size={28}/>
              </div>
              <div className="why-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
