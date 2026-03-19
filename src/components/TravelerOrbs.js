import React, { useState } from "react";
import travelers from "../data/travelers";
import { useTrip } from "../context/TripContext";

export default function TravelerOrbs({ activeTravelerId, onSelect }) {
  const { openProfile } = useTrip();
  const isAllActive = activeTravelerId === "all";
  const [rippleId, setRippleId] = useState(null);

  const handleSelect = (id) => {
    setRippleId(id);
    onSelect(id);
    setTimeout(() => setRippleId(null), 500);
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      {/* Composite "All" orb */}
      <button
        onClick={() => handleSelect("all")}
        title="All travelers (composite view)"
        style={{
          width: isAllActive ? 40 : 34,
          height: isAllActive ? 40 : 34,
          borderRadius: "50%",
          background: isAllActive
            ? "conic-gradient(#2b5797 0deg, #c0392b 90deg, #7b3fa0 180deg, #22853a 270deg, #2b5797 360deg)"
            : "conic-gradient(#2b579740 0deg, #c0392b40 90deg, #7b3fa040 180deg, #22853a40 270deg, #2b579740 360deg)",
          border: isAllActive
            ? "2px solid var(--text-primary)"
            : "2px solid var(--glass-border)",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: isAllActive ? "0.8rem" : "0.65rem",
          cursor: "pointer",
          position: "relative",
          transition: "all 0.4s var(--ease-spring)",
          boxShadow: isAllActive
            ? "0 0 20px rgba(124,141,165,0.5), 0 0 40px rgba(124,141,165,0.25)"
            : "none",
          flexShrink: 0,
          letterSpacing: "0.02em",
          overflow: "hidden",
        }}
      >
        ALL
        {isAllActive && (
          <span
            style={{
              position: "absolute",
              inset: "-4px",
              borderRadius: "50%",
              border: "2px solid rgba(124,141,165,0.6)",
              animation: "pulse-ring 2s ease-out infinite",
              pointerEvents: "none",
            }}
          />
        )}
        {rippleId === "all" && (
          <span
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.3)",
              animation: "ripple 0.5s ease-out forwards",
              pointerEvents: "none",
            }}
          />
        )}
      </button>

      {/* Divider */}
      <div
        style={{
          width: "1px",
          height: "20px",
          background: "var(--glass-border)",
          flexShrink: 0,
        }}
      />

      {/* Individual traveler orbs */}
      {travelers.map((t) => {
        const isActive = activeTravelerId === t.id;
        return (
          <button
            key={t.id}
            onClick={() => handleSelect(t.id)}
            onDoubleClick={() => openProfile(t.id)}
            title={`${t.name} (double-click for profile)`}
            style={{
              width: isActive ? 40 : 34,
              height: isActive ? 40 : 34,
              borderRadius: "50%",
              background: t.color,
              border: isActive ? "2px solid var(--text-primary)" : "2px solid var(--glass-border)",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: isActive ? "0.95rem" : "0.8rem",
              cursor: "pointer",
              position: "relative",
              transition: "all 0.4s var(--ease-spring)",
              boxShadow: isActive ? `0 0 20px ${t.color}80, 0 0 40px ${t.color}40` : "none",
              flexShrink: 0,
              overflow: "hidden",
              animation: isActive ? "breathe 4s ease-in-out infinite" : "none",
            }}
          >
            {t.initial}
            {isActive && (
              <span
                style={{
                  position: "absolute",
                  inset: "-5px",
                  borderRadius: "50%",
                  border: `2px solid ${t.color}`,
                  animation: "pulse-ring 2s ease-out infinite",
                  pointerEvents: "none",
                }}
              />
            )}
            {rippleId === t.id && (
              <span
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.3)",
                  animation: "ripple 0.5s ease-out forwards",
                  pointerEvents: "none",
                }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
