import React, { useEffect, useState, useCallback, memo } from "react";
import "./Home.css";
import BlockchainVisual from "./components/BlockchainVisual";
import About from "./About";
import Services from "./Services";
import Blockchain from "./Blockchain";
import Trading from "./Trading";
import Web3 from "./Web3";
import Contact from "./Contact";
import Footer from "./Footer";
import WhatsAppButton from "./components/WhatsAppButton";

// Track visitor on page load with real IP
if (typeof window !== 'undefined') {
  // Fetch real IP address
  fetch('https://api.ipify.org?format=json')
    .then(response => response.json())
    .then(data => {
      const visitors = JSON.parse(localStorage.getItem('visitors') || '[]');
      visitors.unshift({
        ip: data.ip,
        page: window.location.pathname,
        browser: navigator.userAgent.split(' ').slice(-1)[0].replace(')', ''),
        date: new Date().toISOString()
      });
      localStorage.setItem('visitors', JSON.stringify(visitors.slice(0, 100)));
    })
    .catch(error => {
      // Fallback: Random IP for testing
      const randomIP = `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
      const visitors = JSON.parse(localStorage.getItem('visitors') || '[]');
      visitors.unshift({
        ip: randomIP,
        page: window.location.pathname,
        browser: navigator.userAgent.split(' ').slice(-1)[0].replace(')', ''),
        date: new Date().toISOString()
      });
      localStorage.setItem('visitors', JSON.stringify(visitors.slice(0, 100)));
      console.log('Using fallback IP:', randomIP);
    });
}

const markets = [
  {
    symbol: "₿",
    name: "BTC/USDT",
    price: "$68,742.30",
    change: "+2.64%",
    color: "bitcoin",
    chart: "M0 65 L15 55 L30 62 L45 40 L60 48 L75 25 L90 35 L105 15 L120 32 L135 20 L150 40 L165 28 L180 10 L195 20 L210 5",
  },
  {
    symbol: "♦",
    name: "ETH/USDT",
    price: "$3,418.90",
    change: "+1.92%",
    color: "ethereum",
    chart: "M0 60 L15 50 L30 58 L45 38 L60 45 L75 28 L90 35 L105 12 L120 25 L135 15 L150 35 L165 20 L180 30 L195 8 L210 12",
  },
];

// Memoized TypewriterHeading component for performance
const TypewriterHeading = memo(function TypewriterHeading() {
  const lines = [
    { text: "BUILDING THE FUTURE OF", color: "white" },
    { text: "DECENTRALIZED", color: "yellow" },
    { text: "TECHNOLOGY", color: "yellow" }
  ];
  
  const fullText = lines.map(l => l.text).join("");
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  
  useEffect(() => {
    let timeout;
    
    if (isTyping && currentIndex < fullText.length) {
      timeout = setTimeout(() => {
        setDisplayText(fullText.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, 80);
    } else if (isTyping && currentIndex >= fullText.length) {
      timeout = setTimeout(() => {
        setIsTyping(false);
      }, 100);
    } else if (!isTyping && currentIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayText(fullText.slice(0, currentIndex - 1));
        setCurrentIndex(currentIndex - 1);
      }, 50);
    } else if (!isTyping && currentIndex === 0) {
      timeout = setTimeout(() => {
        setIsTyping(true);
      }, 100);
    }
    
    return () => clearTimeout(timeout);
  }, [currentIndex, isTyping, fullText]);
  
  const formatText = useCallback((text) => {
    const result = [];
    let charCount = 0;
    
    lines.forEach((line, lineIndex) => {
      const lineLength = line.text.length;
      const lineText = text.slice(charCount, charCount + lineLength);
      
      if (lineText) {
        const className = line.color === "yellow" ? "line-yellow" : "line-white";
        result.push(
          <span key={lineIndex} className={className}>
            {lineText}
          </span>
        );
      }
      
      charCount += lineLength;
    });
    
    return result;
  }, []);
  
  return (
    <h1 className="hero-heading typewriter-reveal">
      {formatText(displayText)}
    </h1>
  );
});

// Memoized MarketChart component
const MarketChart = memo(function MarketChart({ path }) {
  return (
    <svg viewBox="0 0 210 75" className="market-chart">
      <defs>
        <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity=".35" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={`${path} L210 75 L0 75 Z`}
        fill="url(#chartFill)"
      />
      <path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="chart-line"
      />
      <circle cx="210" cy="5" r="3" fill="currentColor" />
    </svg>
  );
});

// Memoized MarketTicker component with optimized WebSocket
const MarketTicker = memo(function MarketTicker() {
  const [tickerData, setTickerData] = useState([
    ["₿", "BTC/USDT", "Loading...", "...", "up"],
    ["♦", "ETH/USDT", "Loading...", "...", "up"],
    ["◆", "BNB/USDT", "Loading...", "...", "up"],
    ["≋", "SOL/USDT", "Loading...", "...", "up"],
  ]);

  useEffect(() => {
    const fetchInitialTicker = async () => {
      try {
        const symbols = ['BTCUSDT', 'ETHUSDT', 'BNBUSDT', 'SOLUSDT'];
        const promises = symbols.map(symbol => 
          fetch(`https://api.binance.com/api/v3/ticker/24hr?symbol=${symbol}`).then(res => res.json())
        );
        
        const results = await Promise.all(promises);
        
        const icons = ["₿", "♦", "◆", "≋"];
        const names = ["BTC/USDT", "ETH/USDT", "BNB/USDT", "SOL/USDT"];
        
        const updated = results.map((data, index) => [
          icons[index],
          names[index],
          `$${parseFloat(data.lastPrice).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
          `${parseFloat(data.priceChangePercent) >= 0 ? '+' : ''}${parseFloat(data.priceChangePercent).toFixed(2)}%`,
          parseFloat(data.priceChangePercent) >= 0 ? "up" : "down"
        ]);
        
        setTickerData(updated);
      } catch (error) {
        console.error('Error fetching ticker data:', error);
      }
    };

    fetchInitialTicker();

    const symbols = ['btcusdt', 'ethusdt', 'bnbusdt', 'solusdt'];
    const websockets = symbols.map((symbol, index) => {
      const ws = new WebSocket(`wss://stream.binance.com:9443/ws/${symbol}@trade`);
      
      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        const price = parseFloat(data.p);
        
        setTickerData((prev) => {
          const updated = [...prev];
          updated[index] = [
            updated[index][0],
            updated[index][1],
            `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            updated[index][3],
            updated[index][4]
          ];
          return updated;
        });
      };

      ws.onerror = (error) => {
        console.error(`WebSocket error for ${symbol}:`, error);
      };

      return ws;
    });

    return () => {
      websockets.forEach(ws => ws.close());
    };
  }, []);

  return (
    <div className="market-ticker-wrapper">
      <div className="ticker-live-badge">
        <span className="live-dot" />
        <span className="live-text">LIVE MARKET</span>
      </div>
      <div className="market-ticker">
        <div className="ticker-scroll-container">
          <div className="ticker-track">
            {[...tickerData, ...tickerData].map((item, index) => (
              <div className="ticker-item" key={index}>
                <span className={`ticker-symbol ${item[1].split("/")[0].toLowerCase()}`}>
                  {item[0]}
                </span>
                <strong>{item[1]}</strong>
                <span>{item[2]}</span>
                <span className={item[4]}>{item[3]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

function Home() {
  const [markets, setMarkets] = useState([
    {
      symbol: "₿",
      name: "BTC/USDT",
      price: "Loading...",
      change: "...",
      color: "bitcoin",
      chart: "M0 65 L15 55 L30 62 L45 40 L60 48 L75 25 L90 35 L105 15 L120 32 L135 20 L150 40 L165 28 L180 10 L195 20 L210 5",
      high24h: "...",
      low24h: "...",
      volume: "...",
    },
    {
      symbol: "♦",
      name: "ETH/USDT",
      price: "Loading...",
      change: "...",
      color: "ethereum",
      chart: "M0 60 L15 50 L30 58 L45 38 L60 45 L75 28 L90 35 L105 12 L120 25 L135 15 L150 35 L165 20 L180 30 L195 8 L210 12",
      high24h: "...",
      low24h: "...",
      volume: "...",
    },
  ]);

  // Fetch initial prices and 24h stats from Binance REST API
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        // Fetch 24h ticker data for BTC and ETH
        const btcResponse = await fetch('https://api.binance.com/api/v3/ticker/24hr?symbol=BTCUSDT');
        const ethResponse = await fetch('https://api.binance.com/api/v3/ticker/24hr?symbol=ETHUSDT');
        
        const btcData = await btcResponse.json();
        const ethData = await ethResponse.json();

        setMarkets([
          {
            symbol: "₿",
            name: "BTC/USDT",
            price: `$${parseFloat(btcData.lastPrice).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            change: `${parseFloat(btcData.priceChangePercent) >= 0 ? '+' : ''}${parseFloat(btcData.priceChangePercent).toFixed(2)}%`,
            color: "bitcoin",
            chart: "M0 65 L15 55 L30 62 L45 40 L60 48 L75 25 L90 35 L105 15 L120 32 L135 20 L150 40 L165 28 L180 10 L195 20 L210 5",
            high24h: `$${parseFloat(btcData.highPrice).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            low24h: `$${parseFloat(btcData.lowPrice).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            volume: `${(parseFloat(btcData.volume) / 1000).toFixed(2)}K BTC`,
          },
          {
            symbol: "♦",
            name: "ETH/USDT",
            price: `$${parseFloat(ethData.lastPrice).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            change: `${parseFloat(ethData.priceChangePercent) >= 0 ? '+' : ''}${parseFloat(ethData.priceChangePercent).toFixed(2)}%`,
            color: "ethereum",
            chart: "M0 60 L15 50 L30 58 L45 38 L60 45 L75 28 L90 35 L105 12 L120 25 L135 15 L150 35 L165 20 L180 30 L195 8 L210 12",
            high24h: `$${parseFloat(ethData.highPrice).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            low24h: `$${parseFloat(ethData.lowPrice).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            volume: `${(parseFloat(ethData.volume) / 1000).toFixed(2)}K ETH`,
          },
        ]);
      } catch (error) {
        console.error('Error fetching initial Binance data:', error);
      }
    };

    fetchInitialData();
  }, []);

  // Optimized WebSocket for real-time price updates with throttling
  useEffect(() => {
    let btcWs, ethWs;
    let reconnectTimeout;
    let lastBtcUpdate = 0;
    let lastEthUpdate = 0;
    const UPDATE_THROTTLE = 500; // Update UI max once per 500ms

    const connectWebSocket = () => {
      // BTC WebSocket
      btcWs = new WebSocket('wss://stream.binance.com:9443/ws/btcusdt@trade');
      
      btcWs.onmessage = (event) => {
        const now = Date.now();
        if (now - lastBtcUpdate < UPDATE_THROTTLE) return;
        lastBtcUpdate = now;
        
        const data = JSON.parse(event.data);
        const price = parseFloat(data.p);
        
        setMarkets((prev) => {
          const updated = [...prev];
          updated[0] = {
            ...updated[0],
            price: `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
          };
          return updated;
        });
      };

      btcWs.onclose = () => {
        reconnectTimeout = setTimeout(connectWebSocket, 3000);
      };

      // ETH WebSocket
      ethWs = new WebSocket('wss://stream.binance.com:9443/ws/ethusdt@trade');
      
      ethWs.onmessage = (event) => {
        const now = Date.now();
        if (now - lastEthUpdate < UPDATE_THROTTLE) return;
        lastEthUpdate = now;
        
        const data = JSON.parse(event.data);
        const price = parseFloat(data.p);
        
        setMarkets((prev) => {
          const updated = [...prev];
          updated[1] = {
            ...updated[1],
            price: `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
          };
          return updated;
        });
      };

      ethWs.onclose = () => {
        reconnectTimeout = setTimeout(connectWebSocket, 3000);
      };
    };

    connectWebSocket();

    return () => {
      if (btcWs) btcWs.close();
      if (ethWs) ethWs.close();
      if (reconnectTimeout) clearTimeout(reconnectTimeout);
    };
  }, []);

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
    <main className="tech-home">
      <div className="hero-background-glow" />
      
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content reveal">
          <div className="hero-badge">
            <span>⬡</span>
            Next-Gen Blockchain Solutions
          </div>
          <TypewriterHeading />
          <p className="hero-description">
            Empowering businesses with blockchain innovation, Web3
            infrastructure, digital asset solutions, and next-generation
            financial technology.
          </p>
          <div className="hero-buttons">
            <a href="/services" className="primary-button">
              Explore Our Solutions <span>→</span>
            </a>
            <a href="/about" className="secondary-button">
              <span className="play-icon">▶</span>
              Watch Intro
            </a>
          </div>
        </div>
        <div className="hero-visual reveal">
          <BlockchainVisual />
        </div>
      </section>

      {/* MARKET TICKER */}
      <section className="ticker-section">
        <MarketTicker />
      </section>

      {/* MARKET DASHBOARD */}
      <section className="market-dashboard reveal">
        {markets.map((market) => (
          <div className={`market-card ${market.color}`} key={market.name}>
            <div className="market-card-info">
              <div className="coin-heading">
                <span className="coin-icon">{market.symbol}</span>
                <strong>{market.name}</strong>
              </div>
              <h2>{market.price}</h2>
              <p className="market-change">
                ▲ {market.change} <span>(24h)</span>
              </p>
            </div>
            <div className="chart-container">
              <MarketChart path={market.chart} />
            </div>
            <div className="market-details">
              <div>
                <span>24h High</span>
                <strong>{market.high24h}</strong>
              </div>
              <div>
                <span>24h Low</span>
                <strong>{market.low24h}</strong>
              </div>
              <div>
                <span>Volume</span>
                <strong>{market.volume}</strong>
              </div>
            </div>
          </div>
        ))}
        {/* MARKET OVERVIEW */}
        <div className="overview-card">
          <div className="overview-heading">
            <h3><span>▥</span> Market Overview</h3>
            <span className="time-label">24h</span>
          </div>
          <div className="overview-content">
            <div className="donut-chart">
              <div />
            </div>
            <div className="overview-stats">
              <div>
                <span>Total Market Cap</span>
                <strong>$2.43 T <small>▲ 1.76%</small></strong>
              </div>
              <div>
                <span>24h Volume</span>
                <strong>$96.28 B <small>▲ 3.21%</small></strong>
              </div>
              <div>
                <span>BTC Dominance</span>
                <strong>52.31%</strong>
              </div>
            </div>
          </div>
        </div>
        <p className="demo-disclaimer">
          Illustrative market data – not live exchange prices.
        </p>
      </section>

      {/* CTA */}
      <section className="bottom-cta reveal">
        <span>THE FUTURE IS DECENTRALIZED</span>
        <h2>
          LET'S BUILD SOMETHING
          <strong> EXTRAORDINARY.</strong>
        </h2>
        <a href="/contact" className="primary-button">
          Start Your Project →
        </a>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="about-section-wrapper">
        <About />
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="services-section-wrapper">
        <Services isInHomePage={true} />
      </section>

      {/* BLOCKCHAIN SECTION */}
      <section id="blockchain" className="blockchain-section-wrapper">
        <Blockchain />
      </section>

      {/* TRADING SECTION */}
      <section id="trading" className="trading-section-wrapper">
        <Trading isInHomePage={true} />
      </section>

      {/* WEB3 SECTION */}
      <section id="web3" className="web3-section-wrapper">
        <Web3 isInHomePage={true} />
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="contact-section-wrapper">
        <Contact isInHomePage={true} />
      </section>

      {/* FOOTER */}
      <Footer />

      {/* WHATSAPP FLOATING BUTTON */}
      <WhatsAppButton />
    </main>
  );
}

export default Home;
