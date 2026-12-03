import React, { useEffect } from "react";
import { Search, FileText, Pen, Code, FlaskConical, Rocket } from "lucide-react";
import "./Web3.css";

const processSteps = [
  {
    icon: Search,
    title: "Discover",
    description: "Understand your business and requirements.",
  },
  {
    icon: FileText,
    title: "Plan",
    description: "Define the structure, features and technology.",
  },
  {
    icon: Pen,
    title: "Design",
    description: "Create a modern user experience.",
  },
  {
    icon: Code,
    title: "Develop",
    description: "Build the website / application.",
  },
  {
    icon: FlaskConical,
    title: "Test",
    description: "Check performance, responsiveness and functionality.",
  },
  {
    icon: Rocket,
    title: "Launch",
    description: "Deploy and support the final product.",
  },
];

export default function Web3({ isInHomePage = false }) {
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
    <section
      className={`web3-section ${isInHomePage ? "in-home" : ""}`}
      id="web3"
    >
      <div className="web3-container">
        {/* Heading */}
        <div className="web3-heading reveal">
          <div className="web3-label">WEB3 DEVELOPMENT</div>
          <h1>
            Our Web3 <span>Development Process</span>
          </h1>
          <p>
            From concept to deployment, we follow a proven process to deliver
            exceptional Web3 solutions
          </p>
          <div className="heading-underline"></div>
        </div>

        {/* Process Timeline */}
        <div className="web3-process-timeline reveal">
          <div className="timeline-line"></div>
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div className="process-step" key={index}>
                <div className="step-icon-wrapper">
                  <div className="step-icon">
                    <Icon size={28} strokeWidth={2} />
                  </div>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="web3-cta">
          <div className="cta-content">
            <h2>Ready to Build Your Web3 Project?</h2>
            <p>
              Let's discuss your ideas and turn them into reality with our
              expert Web3 development team
            </p>
          </div>
          <a href="/contact" className="cta-button">
            <span>Start Your Project</span>
            <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
