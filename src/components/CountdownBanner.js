import React, { useState, useEffect, useRef } from "react";

const TRIP_DATE = new Date("2026-05-18T00:00:00");

function FlipDigit({ value }) {
  const prevRef = useRef(value);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (prevRef.current !== value) {
      setFlipping(true);
      const timer = setTimeout(() => setFlipping(false), 300);
      prevRef.current = value;
      return () => clearTimeout(timer);
    }
  }, [value]);

  return (
    <span
      style={{
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: "1rem",
        color: "var(--accent-text)",
        fontVariantNumeric: "tabular-nums",
        minWidth: "22px",
        textAlign: "center",
        display: "inline-block",
        transition: "color 0.6s",
        transform: flipping ? "translateY(-2px)" : "translateY(0)",
        opacity: flipping ? 0.7 : 1,
        transitionProperty: "transform, opacity, color",
        transitionDuration: "0.2s, 0.2s, 0.6s",
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {String(value).padStart(2, "0")}
    </span>
  );
}

export default function CountdownBanner() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  function getTimeLeft() {
    const now = new Date();
    const diff = TRIP_DATE - now;
    if (diff <= 0) return null;
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) {
    return (
      <div
        className="glass glow-accent-sm animate-breathe"
        style={{
          padding: "8px 16px",
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: "0.9rem",
          color: "var(--accent-text)",
        }}
      >
        Trip time!
      </div>
    );
  }

  const isClose = timeLeft.days < 7;
  const units = [
    { label: "d", value: timeLeft.days },
    { label: "h", value: timeLeft.hours },
    { label: "m", value: timeLeft.minutes },
    { label: "s", value: timeLeft.seconds },
  ];

  return (
    <div
      className={`glass ${isClose ? "animate-breathe glow-accent-sm" : ""}`}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "4px",
        padding: "6px 12px",
        flexShrink: 0,
      }}
    >
      {units.map((unit, i) => (
        <React.Fragment key={unit.label}>
          <FlipDigit value={unit.value} />
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.6rem",
              color: "var(--text-muted)",
              fontWeight: 500,
              letterSpacing: "0.04em",
            }}
          >
            {unit.label}
          </span>
          {i < units.length - 1 && (
            <span style={{ color: "var(--text-muted)", fontSize: "0.7rem", margin: "0 1px" }}>:</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
