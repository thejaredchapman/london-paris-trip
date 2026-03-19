import React, { useState, useEffect } from "react";
import { budgetData } from "../data/tips";

export default function BudgetTracker() {
  const [spending, setSpending] = useState(() => {
    const saved = localStorage.getItem("tripBudget");
    return saved ? JSON.parse(saved) : budgetData.map(() => "");
  });
  const [budgetMode, setBudgetMode] = useState("budget");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    localStorage.setItem("tripBudget", JSON.stringify(spending));
  }, [spending]);

  // Trigger bar animation on mount
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const updateSpending = (index, value) => {
    const updated = [...spending];
    updated[index] = value;
    setSpending(updated);
  };

  const totalEstLow = budgetData.reduce((sum, row) => sum + (budgetMode === "budget" ? row.budget[0] : row.mid[0]), 0);
  const totalEstHigh = budgetData.reduce((sum, row) => sum + (budgetMode === "budget" ? row.budget[1] : row.mid[1]), 0);
  const totalActual = spending.reduce((sum, val) => sum + (parseFloat(val) || 0), 0);
  const isOverBudget = totalActual > totalEstHigh;

  const getBarColor = (actual, low, high) => {
    if (!actual) return "var(--text-muted)";
    if (actual <= low) return "#4ade80";
    if (actual <= high) return "#facc15";
    return "#f87171";
  };

  return (
    <section>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "16px" }}>
        Budget Tracker (per person)
      </h2>

      {/* Mode toggle */}
      <div style={{ display: "flex", gap: "6px", marginBottom: "14px" }}>
        {["budget", "mid"].map((mode) => (
          <button
            key={mode}
            onClick={() => setBudgetMode(mode)}
            className={`filter-pill ${budgetMode === mode ? "active" : ""}`}
          >
            {mode === "budget" ? "Budget" : "Mid-Range"}
          </button>
        ))}
      </div>

      {/* Items */}
      <div className="glass" style={{ overflow: "hidden" }}>
        {budgetData.map((row, i) => {
          const range = budgetMode === "budget" ? row.budget : row.mid;
          const actual = parseFloat(spending[i]) || 0;
          const pct = range[1] > 0 ? Math.min((actual / range[1]) * 100, 100) : 0;

          return (
            <div
              key={i}
              className="animate-stagger"
              style={{
                "--i": i,
                padding: "10px 14px",
                borderBottom: i < budgetData.length - 1 ? "1px solid var(--glass-border)" : "none",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                <span style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)" }}>
                  {row.item}
                </span>
                <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
                  ${range[0].toLocaleString()}-${range[1].toLocaleString()}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div
                  style={{
                    flex: 1,
                    height: "4px",
                    background: "var(--surface-subtle)",
                    borderRadius: "2px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: mounted ? `${pct}%` : "0%",
                      background: getBarColor(actual, range[0], range[1]),
                      borderRadius: "2px",
                      transition: "width 0.8s var(--ease-spring), background 0.3s",
                    }}
                  />
                </div>
                <div style={{ position: "relative", flexShrink: 0, width: "90px" }}>
                  <span
                    style={{
                      position: "absolute",
                      left: "10px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      fontSize: "0.85rem",
                      color: "var(--text-muted)",
                      pointerEvents: "none",
                    }}
                  >
                    $
                  </span>
                  <input
                    type="number"
                    placeholder="0"
                    value={spending[i]}
                    onChange={(e) => updateSpending(i, e.target.value)}
                    className="input-dark"
                    style={{
                      padding: "5px 8px 5px 24px",
                      textAlign: "right",
                      fontSize: "0.85rem",
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}

        {/* Total with glow when over budget */}
        <div
          style={{
            padding: "12px 14px",
            background: "var(--accent-light)",
            borderTop: "1px solid var(--accent-border)",
            transition: "background 0.6s, border-color 0.6s, box-shadow 0.6s",
            boxShadow: isOverBudget ? "inset 0 0 20px rgba(248, 113, 113, 0.15)" : "none",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <span style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)" }}>
                Total
              </span>
              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginLeft: "10px" }}>
                (est: ${totalEstLow.toLocaleString()}-${totalEstHigh.toLocaleString()})
              </span>
            </div>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.3rem",
                fontWeight: 700,
                color: getBarColor(totalActual, totalEstLow, totalEstHigh),
                animation: isOverBudget ? "glowPulse 2s ease-in-out infinite" : "none",
                transition: "color 0.3s",
              }}
            >
              ${totalActual.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {totalActual > 0 && (
        <button
          onClick={() => setSpending(budgetData.map(() => ""))}
          style={{
            marginTop: "8px",
            fontSize: "0.75rem",
            color: "var(--text-muted)",
            background: "none",
            border: "none",
            cursor: "pointer",
            textDecoration: "underline",
            fontFamily: "var(--font-body)",
          }}
        >
          Reset all spending
        </button>
      )}
    </section>
  );
}
