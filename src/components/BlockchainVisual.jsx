import React from "react";
import "./BlockchainVisual.css";

// Bitcoin Icon SVG
const BitcoinIcon = () => (
  <svg viewBox="0 0 100 100" className="cube-icon">
    <text x="50" y="70" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="60" fontWeight="bold" fill="#ffd400">₿</text>
  </svg>
);

// Ethereum Icon SVG
const EthereumIcon = () => (
  <svg viewBox="0 0 100 100" className="cube-icon">
    <g fill="#ffd400" stroke="none">
      <polygon points="50,15 50,42 73,52" opacity="0.6" />
      <polygon points="50,15 27,52 50,42" />
      <polygon points="50,47 50,75 73,57" opacity="0.6" />
      <polygon points="50,47 27,57 50,75" />
      <polygon points="50,80 73,62 50,85" opacity="0.6" />
      <polygon points="50,80 50,85 27,62" />
    </g>
  </svg>
);

// Blockchain Network Icon SVG
const BlockchainIcon = () => (
  <svg viewBox="0 0 100 100" className="cube-icon">
    <g fill="none" stroke="#ffd400" strokeWidth="3" strokeLinejoin="round">
      <rect x="15" y="15" width="20" height="20" rx="2" />
      <rect x="40" y="40" width="20" height="20" rx="2" />
      <rect x="65" y="15" width="20" height="20" rx="2" />
      <rect x="15" y="65" width="20" height="20" rx="2" />
      <rect x="65" y="65" width="20" height="20" rx="2" />
      <line x1="35" y1="25" x2="40" y2="45" />
      <line x1="60" y1="50" x2="65" y2="30" />
      <line x1="40" y1="60" x2="30" y2="65" />
      <line x1="60" y1="55" x2="68" y2="65" />
    </g>
  </svg>
);

// Smart Contract Icon SVG
const SmartContractIcon = () => (
  <svg viewBox="0 0 100 100" className="cube-icon">
    <g fill="none" stroke="#ffd400" strokeWidth="3">
      <rect x="20" y="15" width="60" height="70" rx="3" />
      <line x1="30" y1="30" x2="55" y2="30" />
      <line x1="30" y1="45" x2="55" y2="45" />
      <line x1="30" y1="60" x2="70" y2="60" />
      <circle cx="68" cy="43" r="8" fill="#ffd400" />
      <path d="M 64 43 L 66 45 L 72 39" stroke="#000" strokeWidth="2" fill="none" />
    </g>
  </svg>
);

// Layer Technology Icon SVG
const LayerIcon = () => (
  <svg viewBox="0 0 100 100" className="cube-icon">
    <g fill="none" stroke="#ffd400" strokeWidth="3" strokeLinejoin="round">
      <polygon points="50,20 80,35 50,50 20,35" />
      <polyline points="20,45 50,60 80,45" />
      <polyline points="20,55 50,70 80,55" />
      <polyline points="20,65 50,80 80,65" />
    </g>
  </svg>
);

// Digital Wallet Icon SVG
const WalletIcon = () => (
  <svg viewBox="0 0 100 100" className="cube-icon">
    <g fill="none" stroke="#ffd400" strokeWidth="3" strokeLinejoin="round">
      <rect x="15" y="30" width="70" height="45" rx="4" />
      <path d="M 15 42 L 85 42" />
      <rect x="62" y="52" width="18" height="15" rx="2" fill="#ffd400" />
      <circle cx="68" cy="59.5" r="2.5" fill="#000" />
      <path d="M 25 25 Q 25 20 30 20 L 75 20 Q 80 20 80 25" strokeLinecap="round" />
    </g>
  </svg>
);

// Floating Cube Component
const FloatingCube = ({ className, frontContent, leftContent, rightContent, topContent, backContent, bottomContent, size = "small" }) => (
  <div className={`glass-cube ${className} ${size}`}>
    <div className="cube-3d">
      {/* Front Face */}
      <div className="cube-face cube-front">
        <div className="cube-content-container">{frontContent}</div>
      </div>
      {/* Back Face */}
      <div className="cube-face cube-back">
        <div className="cube-content-container">{backContent}</div>
      </div>
      {/* Top Face */}
      <div className="cube-face cube-top">
        <div className="cube-content-container cube-top-content">{topContent}</div>
      </div>
      {/* Bottom Face */}
      <div className="cube-face cube-bottom">
        <div className="cube-content-container cube-bottom-content">{bottomContent}</div>
      </div>
      {/* Left Face */}
      <div className="cube-face cube-left">
        <div className="cube-content-container">{leftContent}</div>
      </div>
      {/* Right Face */}
      <div className="cube-face cube-right">
        <div className="cube-content-container">{rightContent}</div>
      </div>
    </div>
  </div>
);

function BlockchainVisual() {
  return (
    <div className="blockchain-scene">
      {/* Background Elements */}
      <div className="scene-bg-glow" />
      
      {/* Floating Particles */}
      <div className="scene-particles">
        {Array.from({ length: 30 }).map((_, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: `${(i * 31) % 100}%`,
              top: `${(i * 17) % 100}%`,
              animationDelay: `${(i % 10) * 0.8}s`,
            }}
          />
        ))}
      </div>

      {/* Connecting Network */}
      <svg className="connection-network" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid meet">
        <defs>
          <radialGradient id="lineGradient">
            <stop offset="0%" stopColor="#ffd400" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ffd400" stopOpacity="0.2" />
          </radialGradient>
          <filter id="lineGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Orbital Ring */}
        <ellipse cx="400" cy="280" rx="280" ry="140" fill="none" stroke="url(#lineGradient)" strokeWidth="2" opacity="0.4" filter="url(#lineGlow)" />
        
        {/* Connection Lines */}
        <line x1="400" y1="280" x2="400" y2="120" stroke="url(#lineGradient)" strokeWidth="2" filter="url(#lineGlow)" />
        <line x1="400" y1="280" x2="180" y2="180" stroke="url(#lineGradient)" strokeWidth="2" filter="url(#lineGlow)" />
        <line x1="400" y1="280" x2="620" y2="180" stroke="url(#lineGradient)" strokeWidth="2" filter="url(#lineGlow)" />
        <line x1="400" y1="280" x2="150" y2="320" stroke="url(#lineGradient)" strokeWidth="2" filter="url(#lineGlow)" />
        <line x1="400" y1="280" x2="650" y2="320" stroke="url(#lineGradient)" strokeWidth="2" filter="url(#lineGlow)" />
        <line x1="400" y1="280" x2="400" y2="440" stroke="url(#lineGradient)" strokeWidth="2" filter="url(#lineGlow)" />
        
        {/* Animated Light Particles */}
        <circle r="4" fill="#ffd400" filter="url(#lineGlow)">
          <animateMotion dur="4s" repeatCount="indefinite" path="M400,280 L400,120" />
        </circle>
        <circle r="4" fill="#ffd400" filter="url(#lineGlow)">
          <animateMotion dur="4s" repeatCount="indefinite" begin="0.7s" path="M400,280 L180,180" />
        </circle>
        <circle r="4" fill="#ffd400" filter="url(#lineGlow)">
          <animateMotion dur="4s" repeatCount="indefinite" begin="1.4s" path="M400,280 L620,180" />
        </circle>
        <circle r="4" fill="#ffd400" filter="url(#lineGlow)">
          <animateMotion dur="4s" repeatCount="indefinite" begin="2.1s" path="M400,280 L150,320" />
        </circle>
        <circle r="4" fill="#ffd400" filter="url(#lineGlow)">
          <animateMotion dur="4s" repeatCount="indefinite" begin="2.8s" path="M400,280 L650,320" />
        </circle>
        <circle r="4" fill="#ffd400" filter="url(#lineGlow)">
          <animateMotion dur="4s" repeatCount="indefinite" begin="3.5s" path="M400,280 L400,440" />
        </circle>
      </svg>

      {/* Six Surrounding Cubes */}
      <FloatingCube 
        className="cube-top cube-bitcoin"
        frontContent={
          <>
            <BitcoinIcon />
            <div className="cube-label">BITCOIN</div>
          </>
        }
        backContent={
          <div className="cube-text-multi">
            <div className="cube-title">BTC</div>
            <div className="cube-subtitle">DIGITAL<br/>FINANCE</div>
          </div>
        }
        leftContent={
          <div className="cube-text-multi">
            <div className="cube-title">BTC</div>
            <div className="cube-subtitle">CRYPTO<br/>CURRENCY</div>
          </div>
        }
        rightContent={
          <div className="cube-text-multi">
            <div className="cube-title-sm">DIGITAL</div>
            <div className="cube-subtitle">ASSET</div>
          </div>
        }
        topContent={
          <div className="cube-top-label">₿</div>
        }
        bottomContent={
          <div className="cube-text-multi">
            <div className="cube-subtitle">BLOCK<br/>CHAIN</div>
            <div className="cube-subtitle">NETWORK</div>
          </div>
        }
      />
      
      <FloatingCube 
        className="cube-top-left cube-blockchain"
        frontContent={
          <>
            <BlockchainIcon />
            <div className="cube-label">BLOCKCHAIN</div>
          </>
        }
        backContent={
          <div className="cube-text-multi">
            <div className="cube-title-sm">WEB3</div>
            <div className="cube-subtitle">TECHNO<br/>LOGY</div>
          </div>
        }
        leftContent={
          <div className="cube-text-multi">
            <div className="cube-title-sm">BLOCK</div>
            <div className="cube-title-sm">CHAIN</div>
            <div className="cube-subtitle">NETWORK</div>
          </div>
        }
        rightContent={
          <div className="cube-text-multi">
            <div className="cube-subtitle">DISTRI<br/>BUTED</div>
            <div className="cube-subtitle">LEDGER</div>
          </div>
        }
        topContent={
          <div className="cube-top-label">⬡</div>
        }
        bottomContent={
          <div className="cube-text-multi">
            <div className="cube-subtitle">DECENT<br/>RALIZED</div>
          </div>
        }
      />
      
      <FloatingCube 
        className="cube-top-right cube-ethereum"
        frontContent={
          <>
            <EthereumIcon />
            <div className="cube-label">ETHEREUM</div>
          </>
        }
        backContent={
          <div className="cube-text-multi">
            <div className="cube-title-sm">WEB3</div>
            <div className="cube-subtitle">NETWORK</div>
          </div>
        }
        leftContent={
          <div className="cube-text-multi">
            <div className="cube-title">ETH</div>
            <div className="cube-subtitle">DECENT<br/>RALIZED</div>
          </div>
        }
        rightContent={
          <div className="cube-text-multi">
            <div className="cube-subtitle">SMART</div>
            <div className="cube-subtitle">CON<br/>TRACT</div>
          </div>
        }
        topContent={
          <div className="cube-top-label">♦</div>
        }
        bottomContent={
          <div className="cube-text-multi">
            <div className="cube-subtitle">DIGITAL<br/>ASSET</div>
          </div>
        }
      />
      
      <FloatingCube 
        className="cube-bottom-left cube-contract"
        frontContent={
          <>
            <SmartContractIcon />
            <div className="cube-label small-label">CONTRACT</div>
          </>
        }
        backContent={
          <div className="cube-text-multi">
            <div className="cube-subtitle">BLOCK<br/>CHAIN</div>
            <div className="cube-subtitle">TECH</div>
          </div>
        }
        leftContent={
          <div className="cube-text-multi">
            <div className="cube-title-sm">SMART</div>
            <div className="cube-title-sm">CON<br/>TRACT</div>
          </div>
        }
        rightContent={
          <div className="cube-text-multi">
            <div className="cube-subtitle">AUTO<br/>MATION</div>
            <div className="cube-subtitle">SECURE</div>
          </div>
        }
        topContent={
          <div className="cube-top-label">📜</div>
        }
        bottomContent={
          <div className="cube-text-multi">
            <div className="cube-subtitle">DIGITAL<br/>AGREEMENT</div>
          </div>
        }
      />
      
      <FloatingCube 
        className="cube-bottom-right cube-layers"
        frontContent={
          <>
            <LayerIcon />
            <div className="cube-label">WEB3</div>
          </>
        }
        backContent={
          <div className="cube-text-multi">
            <div className="cube-subtitle">DIGITAL<br/>INFRA</div>
          </div>
        }
        leftContent={
          <div className="cube-text-multi">
            <div className="cube-title">WEB3</div>
            <div className="cube-subtitle">DECENT<br/>RALIZED</div>
          </div>
        }
        rightContent={
          <div className="cube-text-multi">
            <div className="cube-title">DAPP</div>
            <div className="cube-subtitle">PLATFORM</div>
          </div>
        }
        topContent={
          <div className="cube-top-label">⚡</div>
        }
        bottomContent={
          <div className="cube-text-multi">
            <div className="cube-subtitle">BLOCK<br/>CHAIN</div>
            <div className="cube-subtitle">LAYERS</div>
          </div>
        }
      />
      
      <FloatingCube 
        className="cube-bottom-center cube-wallet"
        frontContent={
          <>
            <WalletIcon />
            <div className="cube-label small-label">WALLET</div>
          </>
        }
        backContent={
          <div className="cube-text-multi">
            <div className="cube-subtitle">DIGITAL<br/>FINANCE</div>
          </div>
        }
        leftContent={
          <div className="cube-text-multi">
            <div className="cube-title-sm">CRYPTO</div>
            <div className="cube-subtitle">PAYMENT</div>
          </div>
        }
        rightContent={
          <div className="cube-text-multi">
            <div className="cube-title-sm">FIN</div>
            <div className="cube-title-sm">TECH</div>
          </div>
        }
        topContent={
          <div className="cube-top-label">💳</div>
        }
        bottomContent={
          <div className="cube-text-multi">
            <div className="cube-subtitle">SECURE<br/>TRANS<br/>ACTIONS</div>
          </div>
        }
      />

      {/* Main Central Cube */}
      <div className="main-glass-cube">
        <div className="main-cube-3d">
          {/* Front Face */}
          <div className="main-cube-face main-cube-front">
            <div className="main-branding">
              <div className="main-ts-logo">TS</div>
              <h2 className="main-company-name">TECHNEYSOFT</h2>
              <span className="main-tagline">BLOCKCHAIN NETWORK</span>
            </div>
          </div>
          {/* Back Face */}
          <div className="main-cube-face main-cube-back">
            <div className="main-branding">
              <div className="main-ts-logo">TS</div>
              <h2 className="main-company-name">TECHNEYSOFT</h2>
              <span className="main-tagline">DIGITAL INNOVATION</span>
            </div>
          </div>
          {/* Top Face */}
          <div className="main-cube-face main-cube-top">
            <div className="main-top-branding">
              <div className="main-top-logo">TS</div>
              <div className="main-top-text">TECHNEYSOFT</div>
              <div className="main-top-circuit"></div>
            </div>
          </div>
          {/* Bottom Face */}
          <div className="main-cube-face main-cube-bottom">
            <div className="main-bottom-branding">
              <BlockchainIcon />
              <div className="main-bottom-text">TECHNEYSOFT</div>
              <div className="main-bottom-tagline">CONNECTING<br/>THE FUTURE</div>
            </div>
          </div>
          {/* Left Face */}
          <div className="main-cube-face main-cube-left">
            <div className="main-branding side-branding">
              <BlockchainIcon />
              <h2 className="main-company-name-small">BLOCKCHAIN</h2>
              <span className="main-tagline-small">DEVELOP<br/>MENT</span>
              <span className="main-tagline-small" style={{marginTop: '4px'}}>WEB3<br/>SOLUTIONS</span>
            </div>
          </div>
          {/* Right Face */}
          <div className="main-cube-face main-cube-right">
            <div className="main-branding side-branding">
              <WalletIcon />
              <h2 className="main-company-name-small">FINTECH</h2>
              <span className="main-tagline-small">TECHNO<br/>LOGY</span>
              <span className="main-tagline-small" style={{marginTop: '4px'}}>DIGITAL<br/>ASSETS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Platform */}
      <div className="bottom-platform">
        <div className="platform-ring ring-1"></div>
        <div className="platform-ring ring-2"></div>
        <div className="platform-ring ring-3"></div>
        <div className="platform-ring ring-4"></div>
        <div className="platform-glow-center"></div>
      </div>
    </div>
  );
}

export default BlockchainVisual;
