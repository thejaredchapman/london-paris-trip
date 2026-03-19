import React, { useState } from "react";

export default function HotelInfo({ hotel, altHotels }) {
  const [showAlts, setShowAlts] = useState(false);

  if (!hotel) return null;

  return (
    <div
      className="glass-accent"
      style={{
        padding: "14px 16px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
        <span style={{ fontSize: "0.95rem" }}>🏨</span>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "0.75rem",
            fontWeight: 600,
            color: "var(--text-muted)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          Recommended Hotel
        </span>
      </div>

      <div>
        <a
          href={hotel.link}
          target="_blank"
          rel="noreferrer"
          className="link-accent"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1rem",
            fontWeight: 600,
          }}
        >
          {hotel.name}
        </a>
        <span
          style={{
            marginLeft: "10px",
            fontSize: "0.8rem",
            color: "var(--text-muted)",
          }}
        >
          {hotel.price}
        </span>
        <p
          style={{
            fontSize: "0.8rem",
            color: "var(--text-secondary)",
            marginTop: "4px",
          }}
        >
          {hotel.note}
        </p>
      </div>

      {altHotels && altHotels.length > 0 && (
        <>
          <button
            onClick={() => setShowAlts(!showAlts)}
            style={{
              marginTop: "8px",
              fontSize: "0.75rem",
              color: "var(--accent-text)",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "var(--font-body)",
              textDecoration: "underline",
              padding: 0,
              transition: "color 0.6s",
            }}
          >
            {showAlts ? "Hide" : "Show"} alternatives
          </button>
          {/* Smooth height transition for alternatives */}
          <div className={`expand-collapse ${showAlts ? "open" : ""}`}>
            <div>
              <div style={{ marginTop: "8px", paddingTop: "8px", borderTop: "1px solid var(--glass-border)" }}>
                {altHotels.map((h, i) => (
                  <div key={i} className="animate-stagger" style={{ "--i": i, margin: "4px 0" }}>
                    {h.link ? (
                      <a
                        href={h.link}
                        target="_blank"
                        rel="noreferrer"
                        className="link-accent"
                        style={{ fontSize: "0.8rem", fontWeight: 600 }}
                      >
                        {h.name}
                      </a>
                    ) : (
                      <strong style={{ fontSize: "0.8rem", color: "var(--text-primary)" }}>{h.name}</strong>
                    )}
                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                      {" "}({h.price}) — {h.note}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
