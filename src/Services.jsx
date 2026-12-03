import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Services.css";

export const services = [
  {
    id: "blockchain",
    title: "Blockchain Development",
    short: "Build secure, scalable and custom blockchain solutions.",
    icon: "blocks",
    description:
      "We develop secure, scalable and reliable blockchain solutions that help businesses transform their operations using decentralized technology.",
    features: [
      "Custom Blockchain Development",
      "Public and Private Blockchain",
      "Blockchain Network Architecture",
      "Enterprise Blockchain Solutions",
      "Blockchain Integration",
    ],
  },
  {
    id: "smart-contract",
    title: "Smart Contract Development",
    short: "Create, audit and deploy secure smart contracts.",
    icon: "contract",
    description:
      "We build automated smart contracts designed to execute transactions securely, transparently and efficiently.",
    features: [
      "Smart Contract Development",
      "Smart Contract Auditing",
      "Solidity Development",
      "Contract Deployment",
      "Contract Integration",
    ],
  },
  {
    id: "web3",
    title: "Web3 Development",
    short: "Build decentralized and user-owned applications.",
    icon: "web3",
    description:
      "We create next-generation Web3 applications that connect users with decentralized ecosystems.",
    features: [
      "Web3 Application Development",
      "Wallet Integration",
      "Blockchain Connectivity",
      "Web3 Frontend Development",
      "Decentralized Platforms",
    ],
  },
  {
    id: "crypto-payment",
    title: "Crypto Payment Gateway",
    short: "Integrate fast, secure and reliable crypto payments.",
    icon: "payment",
    description:
      "We develop cryptocurrency payment integration solutions that help businesses accept and manage digital asset payments.",
    features: [
      "Crypto Payment Integration",
      "Wallet Connectivity",
      "Payment Processing",
      "Transaction Monitoring",
      "Payment Dashboard",
    ],
  },
  {
    id: "defi",
    title: "DeFi Solutions",
    short: "Create decentralized finance platforms and solutions.",
    icon: "defi",
    description:
      "We build decentralized finance applications and platforms using blockchain technology and smart contracts.",
    features: [
      "DeFi Platform Development",
      "Decentralized Exchanges",
      "Liquidity Solutions",
      "Staking Platform Development",
      "DeFi Smart Contracts",
    ],
  },
  {
    id: "trading-fintech",
    title: "Trading & FinTech",
    short: "Build advanced trading systems and financial platforms.",
    icon: "trading",
    description:
      "We develop modern financial technology platforms and trading systems with user-friendly interfaces and powerful functionality.",
    features: [
      "Trading Platform Development",
      "Financial Dashboard",
      "Market Data Integration",
      "Portfolio Management",
      "FinTech Application Development",
    ],
  },
  {
    id: "dapp",
    title: "DApp Development",
    short: "Develop decentralized applications across networks.",
    icon: "dapp",
    description:
      "We create decentralized applications that connect frontend experiences with blockchain networks and smart contracts.",
    features: [
      "Custom DApp Development",
      "Web3 Wallet Connection",
      "Multi-chain Integration",
      "Smart Contract Integration",
      "Decentralized User Interfaces",
    ],
  },
  {
    id: "digital-transformation",
    title: "Digital Transformation",
    short: "Modernize, automate and scale your business digitally.",
    icon: "digital",
    description:
      "We help businesses modernize their digital infrastructure through innovative software and technology solutions.",
    features: [
      "Business Process Automation",
      "Custom Software Development",
      "Enterprise Applications",
      "Digital Infrastructure",
      "Technology Consulting",
    ],
  },
];

const Icon = ({ type }) => {
  const common = {
    width: 34,
    height: 34,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const paths = {
    blocks: (
      <>
        <path d="M12 2 17 5 12 8 7 5 12 2Z" />
        <path d="M7 5v6l5 3 5-3V5" />
        <path d="m2 13 5-3 5 3-5 3-5-3Z" />
        <path d="M2 13v6l5 3 5-3v-6" />
        <path d="m12 13 5-3 5 3-5 3-5-3Z" />
        <path d="M12 13v6l5 3 5-3v-6" />
      </>
    ),
    contract: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
        <path d="M14 2v6h6M8 13h8M8 17h5" />
        <path d="m8 9 1 1 2-2" />
      </>
    ),
    web3: (
      <>
        <path d="m12 2 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5" />
        <path d="m3 17 9 5 9-5" />
      </>
    ),
    payment: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="3" />
        <path d="M2 9h20M7 15h4" />
        <circle cx="17" cy="15" r="2" />
      </>
    ),
    defi: (
      <>
        <ellipse cx="12" cy="6" rx="9" ry="4" />
        <path d="M3 6v5c0 2.2 4 4 9 4s9-1.8 9-4V6" />
        <path d="M3 11v6c0 2.2 4 4 9 4s9-1.8 9-4v-6" />
      </>
    ),
    trading: (
      <>
        <path d="M3 21V11M9 21V4M15 21v-8M21 21V7" />
        <path d="M1 11h4M7 4h4M13 13h4M19 7h4" />
      </>
    ),
    dapp: (
      <>
        <path d="m12 2 4 4-4 4-4-4 4-4Z" />
        <path d="m6 12 4 4-4 4-4-4 4-4Z" />
        <path d="m18 12 4 4-4 4-4-4 4-4Z" />
        <path d="m12 10 4 4-4 4-4-4 4-4Z" />
      </>
    ),
    digital: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2 2-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.2h-2.8v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-2-2 .1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H5.7v-2.8h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9L7 8.2l2-2 .1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5v-.2h2.8v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 2 2-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.2V14h-.2a1.7 1.7 0 0 0-1.5 1Z" />
      </>
    ),
  };

  return <svg {...common}>{paths[type]}</svg>;
};

function ArrowIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export default function Services({ isInHomePage = false }) {
  const location = useLocation();
  const navigate = useNavigate();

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

  // Restore scroll position when coming back from service details
  useEffect(() => {
    const savedScrollPosition = sessionStorage.getItem('servicesScrollPosition');
    
    if (savedScrollPosition && location.state?.fromServiceDetails) {
      // Wait for content to render before restoring scroll
      setTimeout(() => {
        window.scrollTo(0, parseInt(savedScrollPosition, 10));
        sessionStorage.removeItem('servicesScrollPosition');
      }, 0);
    } else if (!isInHomePage) {
      // New visit to Services page - scroll to top (only for separate Services page)
      window.scrollTo(0, 0);
    }
  }, [location, isInHomePage]);

  // Save scroll position before navigating to service details
  const handleServiceClick = (serviceId, e) => {
    e.preventDefault();
    const currentScrollPosition = window.pageYOffset || document.documentElement.scrollTop;
    sessionStorage.setItem('servicesScrollPosition', currentScrollPosition.toString());
    
    // Track whether user came from Home page or separate Services page
    if (isInHomePage) {
      sessionStorage.setItem('servicesReferrer', 'home');
    } else {
      sessionStorage.setItem('servicesReferrer', 'services');
    }
    
    navigate(`/services/${serviceId}`, { state: { fromServices: true } });
  };

  return (
    <main className="services-page">
      <section className="services-hero reveal">
        <span className="services-label">OUR SERVICES</span>
        <h1>
          What We <span>Offer</span>
        </h1>
        <p>
          End-to-end technology solutions to build,
          scale and grow your business.
        </p>
        <div className="services-title-line" />
      </section>

      <section className="services-grid reveal">
        {services.map((service, index) => (
          <Link
            to={`/services/${service.id}`}
            className="service-card"
            key={service.id}
            style={{ "--card-index": index }}
            onClick={(e) => handleServiceClick(service.id, e)}
          >
            <div className="service-icon">
              <Icon type={service.icon} />
            </div>
            <h2>{service.title}</h2>
            <p>{service.short}</p>
            <span className="service-arrow">
              <ArrowIcon />
            </span>
          </Link>
        ))}
      </section>

      <section className="services-cta">
        <h2>
          Ready to Build Your <span>Next Project?</span>
        </h2>
        <Link to="/contact" className="services-cta-button">
          Let's Talk <ArrowIcon />
        </Link>
      </section>
    </main>
  );
}
