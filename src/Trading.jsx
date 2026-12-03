import React, { useState, useEffect } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import "./Trading.css";

const tradingPairs = [
  { symbol: "BTCUSDT", name: "Bitcoin", base: "BTC", quote: "USDT" },
  { symbol: "ETHUSDT", name: "Ethereum", base: "ETH", quote: "USDT" },
  { symbol: "BNBUSDT", name: "Binance Coin", base: "BNB", quote: "USDT" },
  { symbol: "SOLUSDT", name: "Solana", base: "SOL", quote: "USDT" },
  { symbol: "XRPUSDT", name: "Ripple", base: "XRP", quote: "USDT" },
  { symbol: "ADAUSDT", name: "Cardano", base: "ADA", quote: "USDT" },
  { symbol: "DOGEUSDT", name: "Dogecoin", base: "DOGE", quote: "USDT" },
  { symbol: "MATICUSDT", name: "Polygon", base: "MATIC", quote: "USDT" },
];

export default function Trading({ isInHomePage = false }) {
  const [prices, setPrices] = useState({});
  const [selectedCoin, setSelectedCoin] = useState("BTCUSDT");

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
  const [investment, setInvestment] = useState("");
  const [buyPrice, setBuyPrice] = useState("");
  const [targetPrice, setTargetPrice] = useState("");
  const [calculation, setCalculation] = useState(null);

  // Fetch initial prices from Binance REST API
  useEffect(() => {
    const fetchInitialPrices = async () => {
      try {
        const promises = tradingPairs.map(async (pair) => {
          const response = await fetch(
            `https://api.binance.com/api/v3/ticker/24hr?symbol=${pair.symbol}`
          );
          const data = await response.json();
          return { symbol: pair.symbol, data };
        });

        const results = await Promise.all(promises);
        const priceData = {};

        results.forEach(({ symbol, data }) => {
          const decimals =
            symbol.includes("DOGE") || symbol.includes("ADA")
              ? 4
              : symbol.includes("XRP") || symbol.includes("MATIC")
              ? 3
              : 2;

          priceData[symbol] = {
            price: parseFloat(data.lastPrice).toFixed(decimals),
            change: parseFloat(data.priceChangePercent).toFixed(2),
            volume: (parseFloat(data.volume) / 1000).toFixed(0),
            high: parseFloat(data.highPrice).toFixed(decimals),
            low: parseFloat(data.lowPrice).toFixed(decimals),
          };
        });

        setPrices(priceData);
      } catch (error) {
        console.error("Error fetching prices:", error);
      }
    };

    fetchInitialPrices();
  }, []);

  // WebSocket for live updates
  useEffect(() => {
    const streams = tradingPairs
      .map((p) => `${p.symbol.toLowerCase()}@ticker`)
      .join("/");
    const ws = new WebSocket(
      `wss://stream.binance.com:9443/stream?streams=${streams}`
    );

    ws.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        if (!message.data) return;

        const ticker = message.data;
        const symbol = ticker.s;

        const decimals =
          symbol.includes("DOGE") || symbol.includes("ADA")
            ? 4
            : symbol.includes("XRP") || symbol.includes("MATIC")
            ? 3
            : 2;

        setPrices((prev) => ({
          ...prev,
          [symbol]: {
            price: parseFloat(ticker.c).toFixed(decimals),
            change: parseFloat(ticker.P).toFixed(2),
            volume: (parseFloat(ticker.v) / 1000).toFixed(0),
            high: parseFloat(ticker.h).toFixed(decimals),
            low: parseFloat(ticker.l).toFixed(decimals),
          },
        }));
      } catch (error) {
        console.error("WebSocket error:", error);
      }
    };

    return () => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.close();
      }
    };
  }, []);

  // Calculate Profit/Loss
  const calculateProfitLoss = () => {
    if (!investment || !buyPrice) {
      alert("Please enter investment amount and buy price");
      return;
    }

    const selectedPrice = prices[selectedCoin];
    if (!selectedPrice) {
      alert("Price data not available");
      return;
    }

    const investAmount = parseFloat(investment);
    const buyPriceValue = parseFloat(buyPrice);
    const currentPrice = parseFloat(selectedPrice.price);

    // Calculate coins bought
    const coinsBought = investAmount / buyPriceValue;

    // Current value
    const currentValue = coinsBought * currentPrice;

    // Current Profit/Loss
    const profitLoss = currentValue - investAmount;
    const profitLossPercent = ((profitLoss / investAmount) * 100).toFixed(2);

    // Expected Profit if target price is set
    let expectedProfit = null;
    let expectedProfitPercent = null;
    let expectedValue = null;

    if (targetPrice && parseFloat(targetPrice) > 0) {
      const targetPriceValue = parseFloat(targetPrice);
      expectedValue = coinsBought * targetPriceValue;
      expectedProfit = expectedValue - investAmount;
      expectedProfitPercent = ((expectedProfit / investAmount) * 100).toFixed(2);
    }

    setCalculation({
      investAmount: investAmount.toFixed(2),
      buyPrice: buyPriceValue.toFixed(2),
      currentPrice: currentPrice.toFixed(2),
      coinsBought: coinsBought.toFixed(6),
      currentValue: currentValue.toFixed(2),
      profitLoss: profitLoss.toFixed(2),
      profitLossPercent: profitLossPercent,
      isProfit: profitLoss >= 0,
      // Expected profit
      hasTarget: expectedProfit !== null,
      targetPrice: targetPrice ? parseFloat(targetPrice).toFixed(2) : null,
      expectedValue: expectedValue ? expectedValue.toFixed(2) : null,
      expectedProfit: expectedProfit ? expectedProfit.toFixed(2) : null,
      expectedProfitPercent: expectedProfitPercent,
      isExpectedProfit: expectedProfit >= 0,
    });
  };

  const resetCalculator = () => {
    setInvestment("");
    setBuyPrice("");
    setTargetPrice("");
    setCalculation(null);
  };

  return (
    <section
      className={`trading-section ${isInHomePage ? "in-home" : ""}`}
      id="trading"
    >
      <div className="trading-container">
        {/* Heading */}
        <div className="trading-heading reveal">
          <div className="trading-label">LIVE TRADING</div>
          <h1>
            Real-Time <span>Crypto Trading</span>
          </h1>
          <p>Monitor live cryptocurrency prices and market movements</p>
          <div className="heading-underline"></div>
        </div>

        {/* Trading Table */}
        <div className="trading-table-wrapper reveal">
          <table className="trading-table">
            <thead>
              <tr>
                <th>Pair</th>
                <th>Current Price</th>
                <th>24h Change</th>
                <th className="hide-mobile">24h High</th>
                <th className="hide-mobile">24h Low</th>
                <th className="hide-mobile">Volume (K)</th>
              </tr>
            </thead>
            <tbody>
              {tradingPairs.map((pair) => {
                const data = prices[pair.symbol];
                const isPositive = data?.change >= 0;

                return (
                  <tr key={pair.symbol} className="trading-row">
                    <td className="pair-cell">
                      <div className="pair-info">
                        <span className="pair-name">{pair.base}</span>
                        <span className="pair-quote">/{pair.quote}</span>
                      </div>
                    </td>
                    <td className="price-cell">
                      {data?.price ? `$${data.price}` : "Loading..."}
                    </td>
                    <td
                      className={`change-cell ${
                        isPositive ? "positive" : "negative"
                      }`}
                    >
                      <div className="change-wrapper">
                        {data?.change && (
                          <>
                            {isPositive ? (
                              <TrendingUp size={16} />
                            ) : (
                              <TrendingDown size={16} />
                            )}
                          </>
                        )}
                        <span>{data?.change || "0.00"}%</span>
                      </div>
                    </td>
                    <td className="hide-mobile">
                      {data?.high ? `$${data.high}` : "-"}
                    </td>
                    <td className="hide-mobile">
                      {data?.low ? `$${data.low}` : "-"}
                    </td>
                    <td className="hide-mobile">
                      {data?.volume ? `${data.volume}K` : "-"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Profit/Loss Calculator */}
        <div className="calculator-section">
          <div className="calculator-heading">
            <h2>
              <span>⚡</span> Profit/Loss Calculator
            </h2>
            <p>Calculate your potential profit or loss on crypto investments</p>
          </div>

          <div className="calculator-container">
            {/* Left Side - Input Form */}
            <div className="calculator-form">
              <div className="form-group">
                <label>Select Coin</label>
                <select
                  value={selectedCoin}
                  onChange={(e) => setSelectedCoin(e.target.value)}
                  className="coin-select"
                >
                  {tradingPairs.map((pair) => (
                    <option key={pair.symbol} value={pair.symbol}>
                      {pair.base} - {pair.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Investment Amount (USD)</label>
                <input
                  type="number"
                  placeholder="Enter investment amount"
                  value={investment}
                  onChange={(e) => setInvestment(e.target.value)}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>Buy Price (USD)</label>
                <input
                  type="number"
                  placeholder="Enter buy price"
                  value={buyPrice}
                  onChange={(e) => setBuyPrice(e.target.value)}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>Target Price (USD) - Optional</label>
                <input
                  type="number"
                  placeholder="Enter target sell price"
                  value={targetPrice}
                  onChange={(e) => setTargetPrice(e.target.value)}
                  className="form-input"
                />
              </div>

              <div className="current-price-info">
                <span>Current Price:</span>
                <strong>
                  ${prices[selectedCoin]?.price || "Loading..."}
                </strong>
              </div>

              <div className="form-buttons">
                <button onClick={calculateProfitLoss} className="calc-button primary">
                  Calculate
                </button>
                <button onClick={resetCalculator} className="calc-button secondary">
                  Reset
                </button>
              </div>
            </div>

            {/* Right Side - Results */}
            <div className="calculator-results">
              {calculation ? (
                <>
                  <div className="result-card highlight">
                    <span className="result-label">Current Profit/Loss</span>
                    <h3
                      className={`result-value ${
                        calculation.isProfit ? "profit" : "loss"
                      }`}
                    >
                      {calculation.isProfit ? "+" : ""}${calculation.profitLoss}
                    </h3>
                    <span
                      className={`result-percent ${
                        calculation.isProfit ? "profit" : "loss"
                      }`}
                    >
                      {calculation.isProfit ? "▲" : "▼"}{" "}
                      {calculation.profitLossPercent}%
                    </span>
                  </div>

                  {/* Expected Profit Card */}
                  {calculation.hasTarget && (
                    <div className="result-card highlight expected">
                      <span className="result-label">Expected Profit at Target</span>
                      <h3
                        className={`result-value ${
                          calculation.isExpectedProfit ? "profit" : "loss"
                        }`}
                      >
                        {calculation.isExpectedProfit ? "+" : ""}$
                        {calculation.expectedProfit}
                      </h3>
                      <span
                        className={`result-percent ${
                          calculation.isExpectedProfit ? "profit" : "loss"
                        }`}
                      >
                        {calculation.isExpectedProfit ? "▲" : "▼"}{" "}
                        {calculation.expectedProfitPercent}%
                      </span>
                      <div className="target-info">
                        Target: ${calculation.targetPrice}
                      </div>
                    </div>
                  )}

                  <div className="result-grid">
                    <div className="result-item">
                      <span>Investment</span>
                      <strong>${calculation.investAmount}</strong>
                    </div>
                    <div className="result-item">
                      <span>Buy Price</span>
                      <strong>${calculation.buyPrice}</strong>
                    </div>
                    <div className="result-item">
                      <span>Current Price</span>
                      <strong>${calculation.currentPrice}</strong>
                    </div>
                    <div className="result-item">
                      <span>Coins Bought</span>
                      <strong>{calculation.coinsBought}</strong>
                    </div>
                    <div className="result-item">
                      <span>Current Value</span>
                      <strong>${calculation.currentValue}</strong>
                    </div>
                    {calculation.hasTarget && (
                      <div className="result-item">
                        <span>Expected Value</span>
                        <strong className="profit">${calculation.expectedValue}</strong>
                      </div>
                    )}
                    <div className="result-item">
                      <span>Status</span>
                      <strong className={calculation.isProfit ? "profit" : "loss"}>
                        {calculation.isProfit ? "In Profit" : "In Loss"}
                      </strong>
                    </div>
                  </div>
                </>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">📊</div>
                  <h3>No Calculation Yet</h3>
                  <p>
                    Enter your investment details and click Calculate to see your
                    current and expected profit or loss
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
