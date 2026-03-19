import React, { useState, useEffect, useRef } from "react";

const RATES = {
  USD: { GBP: 0.79, EUR: 0.92 },
  GBP: { USD: 1.27, EUR: 1.17 },
  EUR: { USD: 1.09, GBP: 0.86 },
};

const SYMBOLS = { USD: "$", GBP: "£", EUR: "€" };
const FLAGS = { USD: "🇺🇸", GBP: "🇬🇧", EUR: "🇫🇷" };

function AnimatedNumber({ value, symbol }) {
  const [display, setDisplay] = useState(value);
  const rafRef = useRef(null);
  const startRef = useRef(display);
  const startTimeRef = useRef(null);
  const duration = 400;

  useEffect(() => {
    startRef.current = display;
    startTimeRef.current = null;

    function animate(timestamp) {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startRef.current + (value - startRef.current) * eased;
      setDisplay(current);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    }

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span
      style={{
        fontFamily: "var(--font-display)",
        fontSize: "1.5rem",
        fontWeight: 700,
        color: "var(--accent-text)",
        margin: 0,
        lineHeight: 1,
        transition: "color 0.6s",
      }}
    >
      {symbol}{display.toFixed(2)}
    </span>
  );
}

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("USD");

  const currencies = Object.keys(RATES);
  const targets = currencies.filter((c) => c !== from);
  const numAmount = parseFloat(amount) || 0;

  return (
    <div className="glass-accent" style={{ padding: "16px 20px" }}>
      <div>
        <p style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)", margin: "0 0 4px" }}>
          Quick Currency Converter
        </p>
        <p style={{ fontSize: "0.7rem", color: "var(--text-muted)", margin: "0 0 12px" }}>
          Approximate rates — check live rates before your trip
        </p>
      </div>

      <div style={{ display: "flex", gap: "12px", alignItems: "flex-end", flexWrap: "wrap", marginBottom: "12px" }}>
        <div style={{ flex: 1, minWidth: "120px" }}>
          <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
            Amount
          </label>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "0.9rem", color: "var(--text-muted)" }}>
              {SYMBOLS[from]}
            </span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="input-dark"
              style={{ paddingLeft: "28px", fontSize: "1rem" }}
            />
          </div>
        </div>
        <div>
          <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
            From
          </label>
          <div style={{ display: "flex", gap: "4px" }}>
            {currencies.map((c) => (
              <button
                key={c}
                onClick={() => setFrom(c)}
                className={`filter-pill ${from === c ? "active" : ""}`}
                style={{ fontSize: "0.8rem" }}
              >
                {FLAGS[c]} {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {numAmount > 0 && (
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {targets.map((target) => (
            <div
              key={target}
              className="glass animate-spring-in"
              style={{
                flex: 1,
                minWidth: "120px",
                padding: "10px",
                textAlign: "center",
              }}
            >
              <p style={{ fontSize: "0.7rem", color: "var(--text-muted)", margin: "0 0 4px" }}>
                {FLAGS[target]} {target}
              </p>
              <AnimatedNumber
                value={numAmount * RATES[from][target]}
                symbol={SYMBOLS[target]}
              />
              <p style={{ fontSize: "0.6rem", color: "var(--text-muted)", margin: "4px 0 0" }}>
                1 {from} = {RATES[from][target]} {target}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
