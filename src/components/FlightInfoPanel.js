import React from "react";
import { useTrip } from "../context/TripContext";

export default function FlightInfoPanel() {
  const { travelers, openProfile } = useTrip();

  return (
    <div className="animate-fade-in">
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "1.5rem",
          fontWeight: 700,
          color: "var(--text-primary)",
          marginBottom: "4px",
        }}
      >
        The Crew
      </h2>
      <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "4px" }}>
        4 travelers, 3 airlines, 2 cities, 1 epic adventure
      </p>
      <p style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginBottom: "20px" }}>
        Click any card to open their profile
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "12px",
        }}
      >
        {travelers.map((t, ti) => (
          <div
            key={t.id}
            onClick={() => openProfile(t.id)}
            className="glass hover-lift animate-stagger"
            style={{
              "--i": ti,
              padding: "16px",
              cursor: "pointer",
              borderLeft: `3px solid ${t.color}`,
              transition: "all 0.3s var(--ease-spring)",
            }}
          >
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px", paddingBottom: "10px", borderBottom: `1px solid ${t.color}20` }}>
              <span
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: t.color,
                  color: "white",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "1rem",
                  flexShrink: 0,
                  boxShadow: `0 0 12px ${t.color}50`,
                  animation: "breathe 4s ease-in-out infinite",
                }}
              >
                {t.initial}
              </span>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)" }}>
                  {t.name}
                </div>
                <a
                  href={t.airlineLink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={{ fontSize: "0.75rem", color: t.color, textDecoration: "none", fontWeight: 500 }}
                >
                  {t.airline} →
                </a>
              </div>
            </div>

            {/* Confirmation */}
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
              <div>
                <div style={{ fontSize: "0.6rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Outbound Conf.</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "0.9rem", fontWeight: 700, color: t.color, letterSpacing: "0.1em" }}>
                  {t.confirmation}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: "0.6rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  {t.returnConfirmation ? "Return Conf." : "Origin"}
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "0.9rem", fontWeight: t.returnConfirmation ? 700 : 500, color: t.returnConfirmation ? t.color : "var(--text-primary)", letterSpacing: t.returnConfirmation ? "0.1em" : "normal" }}>
                  {t.returnConfirmation || t.origin}
                </div>
              </div>
            </div>

            {/* Flight legs with animated arrows */}
            <div
              style={{
                background: "var(--surface-subtle)",
                borderRadius: "var(--radius-sm)",
                padding: "8px 10px",
                marginBottom: "10px",
              }}
            >
              {t.flightLegs.map((leg, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "3px 0", fontSize: "0.8rem" }}>
                  <span style={{ fontWeight: 700, color: "var(--text-primary)" }}>{leg.from}</span>
                  <span
                    style={{
                      color: t.color,
                      fontWeight: 700,
                      display: "inline-block",
                      transition: "transform 0.3s var(--ease-spring)",
                    }}
                  >
                    →
                  </span>
                  <span style={{ fontWeight: 700, color: "var(--text-primary)" }}>{leg.to}</span>
                  <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{leg.note}</span>
                </div>
              ))}
            </div>

            {/* Arrival / Departure */}
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
              <div>
                <div style={{ fontSize: "0.6rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Arrives London</div>
                <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-primary)" }}>
                  {t.arrival.time} ({t.arrival.label})
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: "0.6rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Departure</div>
                <div style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--text-secondary)" }}>
                  {t.departure.note}
                </div>
              </div>
            </div>

            {/* CTA */}
            <div
              style={{
                textAlign: "center",
                paddingTop: "8px",
                borderTop: `1px solid ${t.color}20`,
                fontSize: "0.8rem",
                fontWeight: 600,
                color: t.color,
              }}
            >
              View Profile →
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
