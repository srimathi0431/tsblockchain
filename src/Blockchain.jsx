import React, { useEffect, useRef } from "react";
import {
  Lightbulb,
  Layers,
  Code2,
  Network,
  ShieldCheck,
  Rocket,
} from "lucide-react";
import "./Blockchain.css";

const processSteps = [
  {
    icon: Lightbulb,
    title: "Discovery & Planning",
    description:
      "Understand your goals and design the right blockchain strategy.",
  },
  {
    icon: Layers,
    title: "Architecture Design",
    description:
      "Build a scalable, secure and efficient system architecture.",
  },
  {
    icon: Code2,
    title: "Smart Contract Development",
    description:
      "Develop, test and audit robust smart contracts.",
  },
  {
    icon: Network,
    title: "Blockchain Integration",
    description:
      "Integrate with wallets, exchanges and existing systems.",
  },
  {
    icon: ShieldCheck,
    title: "Testing & Security",
    description:
      "Ensure high security, performance and reliability.",
  },
  {
    icon: Rocket,
    title: "Deployment & Support",
    description:
      "Launch your solution and provide ongoing support.",
  },
];

export default function Blockchain() {
  const trackRef = useRef(null);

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

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Clone cards for seamless infinite scroll
    const cards = Array.from(track.children);
    
    let isHovered = false;

    const handleMouseEnter = () => {
      isHovered = true;
      track.style.animationPlayState = 'paused';
    };

    const handleMouseLeave = () => {
      isHovered = false;
      track.style.animationPlayState = 'running';
    };

    const handleTouchStart = () => {
      track.style.animationPlayState = 'paused';
    };

    const handleTouchEnd = () => {
      setTimeout(() => {
        track.style.animationPlayState = 'running';
      }, 2000);
    };

    track.addEventListener('mouseenter', handleMouseEnter);
    track.addEventListener('mouseleave', handleMouseLeave);
    track.addEventListener('touchstart', handleTouchStart, { passive: true });
    track.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      track.removeEventListener('mouseenter', handleMouseEnter);
      track.removeEventListener('mouseleave', handleMouseLeave);
      track.removeEventListener('touchstart', handleTouchStart);
      track.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  const scrollLeft = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({
        left: -trackRef.current.offsetWidth * 0.8,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({
        left: trackRef.current.offsetWidth * 0.8,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="blockchain-section">
      {/* Background Effects */}
      <div className="blockchain-glow glow-one"></div>
      <div className="blockchain-glow glow-two"></div>

      <div className="blockchain-container">
        {/* Heading */}
        <div className="blockchain-heading reveal">
          <h1>
            Our Blockchain <span>Development Model</span>
          </h1>
          <p>
            A complete, end-to-end approach to build secure, scalable and
            enterprise-ready blockchain solutions.
          </p>
        </div>

        {/* Process Cards with Navigation */}
        <div className="blockchain-carousel reveal">
          <div className="blockchain-track" ref={trackRef}>
            {/* Original cards */}
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div className="blockchain-card" key={`original-${index}`}>
                  <div className="card-inner">
                    <div className="card-icon">
                      <Icon size={38} strokeWidth={1.8} />
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              );
            })}
            {/* Duplicate cards for seamless loop */}
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div className="blockchain-card" key={`duplicate-${index}`}>
                  <div className="card-inner">
                    <div className="card-icon">
                      <Icon size={38} strokeWidth={1.8} />
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>


      </div>
    </section>
  );
}
