import React, { useState } from "react";
import { cellServiceInfo, weatherInfo, practicalTips } from "../data/tips";
import BudgetTracker from "./BudgetTracker";
import CurrencyConverter from "./CurrencyConverter";

const tipIcons = {
  pound: "💷",
  plug: "🔌",
  train: "🚇",
  shield: "🛡️",
  receipt: "🧾",
  music: "🎵",
};

export default function TipsView() {
  const [expandedTip, setExpandedTip] = useState(null);
  const [packChecked, setPackChecked] = useState(() => {
    const saved = localStorage.getItem("tripPackChecked");
    return saved ? JSON.parse(saved) : {};
  });

  const togglePackItem = (city, index) => {
    const key = `${city}-${index}`;
    const updated = { ...packChecked, [key]: !packChecked[key] };
    setPackChecked(updated);
    localStorage.setItem("tripPackChecked", JSON.stringify(updated));
  };

  const ratingStyles = {
    Best: { bg: "rgba(74,222,128,0.12)", color: "#4ade80", border: "rgba(74,222,128,0.25)" },
    Good: { bg: "rgba(250,204,21,0.12)", color: "#facc15", border: "rgba(250,204,21,0.25)" },
    Cheapest: { bg: "rgba(96,165,250,0.12)", color: "#60a5fa", border: "rgba(96,165,250,0.25)" },
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: "720px", margin: "0 auto" }}>

      {/* Cell Service */}
      <section style={{ marginBottom: "32px" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "14px" }}>
          US Cell Service in Europe
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "10px" }}>
          {cellServiceInfo.map((info, i) => {
            const rs = ratingStyles[info.rating] || ratingStyles.Good;
            return (
              <div key={i} className="glass hover-lift animate-stagger" style={{ "--i": i, padding: "12px 14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)" }}>
                    {info.carrier}
                  </span>
                  <span
                    style={{
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      padding: "2px 8px",
                      borderRadius: "100px",
                      background: rs.bg,
                      color: rs.color,
                      border: `1px solid ${rs.border}`,
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {info.rating}
                  </span>
                </div>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
                  {info.details}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Weather & Packing */}
      <section style={{ marginBottom: "32px" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "14px" }}>
          Weather & Packing Checklist
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "12px" }}>
          {Object.entries(weatherInfo).map(([city, info]) => {
            const checkedCount = info.packList.filter((_, i) => packChecked[`${city}-${i}`]).length;
            const total = info.packList.length;
            const cityColor = city === "london" ? "#3b82f6" : "#ef4444";

            return (
              <div
                key={city}
                className="glass hover-lift"
                style={{
                  padding: "16px",
                  borderLeft: `3px solid ${cityColor}`,
                }}
              >
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)", margin: "0 0 4px" }}>
                  {city === "london" ? "London" : "Paris"}
                </h3>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 700, color: "var(--accent-text)", margin: "0 0 4px", transition: "color 0.6s" }}>
                  {info.temp}
                </p>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", margin: "0 0 12px", lineHeight: 1.5 }}>
                  {info.conditions}
                </p>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                  <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-primary)" }}>Packing:</span>
                  <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{checkedCount}/{total} packed</span>
                </div>

                <div className="progress-bar" style={{ marginBottom: "10px" }}>
                  <div className="progress-fill" style={{ width: `${total > 0 ? (checkedCount / total) * 100 : 0}%` }} />
                </div>

                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {info.packList.map((item, i) => {
                    const isChecked = packChecked[`${city}-${i}`];
                    return (
                      <li
                        key={i}
                        onClick={() => togglePackItem(city, i)}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "8px",
                          padding: "4px 0",
                          cursor: "pointer",
                          fontSize: "0.8rem",
                          color: isChecked ? "var(--text-muted)" : "var(--text-secondary)",
                          transition: "all 0.2s var(--ease-smooth)",
                        }}
                      >
                        <span
                          className={`check-dark ${isChecked ? "checked" : ""}`}
                          style={{ width: 16, height: 16, marginTop: "2px", fontSize: "0.65rem" }}
                        >
                          {isChecked && "✓"}
                        </span>
                        <span className={`strike-draw ${isChecked ? "done" : ""}`} style={{ position: "relative" }}>
                          {item}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Practical Tips with smooth accordion transitions */}
      <section style={{ marginBottom: "32px" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "14px" }}>
          Practical Tips
        </h2>
        <div className="accordion-dark">
          {practicalTips.map((tip, i) => (
            <div key={i} style={{ borderBottom: i < practicalTips.length - 1 ? "1px solid var(--glass-border)" : "none" }}>
              <button
                onClick={() => setExpandedTip(expandedTip === i ? null : i)}
                className="accordion-dark-header"
              >
                <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "1.1rem" }}>{tipIcons[tip.icon]}</span>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "0.95rem", fontWeight: 600 }}>{tip.title}</span>
                </span>
                <span
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--text-muted)",
                    transform: expandedTip === i ? "rotate(180deg)" : "rotate(0)",
                    transition: "transform 0.4s var(--ease-spring)",
                    display: "inline-block",
                  }}
                >
                  ▾
                </span>
              </button>
              <div className={`accordion-content ${expandedTip === i ? "open" : ""}`}>
                <div>
                  <div className="accordion-dark-body">
                    <p style={{ margin: 0 }}>{tip.text}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Currency Converter */}
      <section style={{ marginBottom: "32px" }}>
        <CurrencyConverter />
      </section>

      {/* Budget Tracker */}
      <BudgetTracker />
    </div>
  );
}
