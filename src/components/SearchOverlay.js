import React, { useState, useRef, useEffect } from "react";
import itinerary from "../data/itinerary";

const typeColors = { london: "#3b82f6", paris: "#ef4444", transit: "#a855f7" };

export default function SearchOverlay({ onClose, onNavigate }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();

    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleSearch = (value) => {
    setQuery(value);
    if (value.trim().length < 2) {
      setResults([]);
      return;
    }

    const q = value.toLowerCase();
    const matches = [];
    itinerary.forEach((day, dayIndex) => {
      day.stops.forEach((stop, stopIndex) => {
        if (
          stop.name.toLowerCase().includes(q) ||
          stop.tip.toLowerCase().includes(q) ||
          stop.type.toLowerCase().includes(q)
        ) {
          matches.push({ dayIndex, stopIndex, stop, day });
        }
      });
    });
    setResults(matches);
  };

  const handleSelect = (result) => {
    onNavigate(result.dayIndex, result.stopIndex);
  };

  return (
    <div className="search-overlay" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ width: "100%", maxWidth: "600px" }}
      >
        {/* Search input with pulsing glow on focus */}
        <div style={{ position: "relative", marginBottom: "16px" }}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            style={{
              position: "absolute",
              left: "16px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--text-muted)",
              pointerEvents: "none",
            }}
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search stops, places, tips..."
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            className="search-overlay-input"
          />
          {query && (
            <button
              onClick={() => { setQuery(""); setResults([]); }}
              style={{
                position: "absolute",
                right: "16px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--text-muted)",
                fontSize: "1.1rem",
              }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Results with staggered entrances */}
        <div style={{ maxHeight: "60vh", overflowY: "auto" }}>
          {results.map((result, i) => {
            const color = typeColors[result.stop.type] || typeColors.london;
            return (
              <button
                key={i}
                onClick={() => handleSelect(result)}
                className="glass hover-lift animate-stagger"
                style={{
                  "--i": i,
                  width: "100%",
                  textAlign: "left",
                  padding: "12px 16px",
                  marginBottom: "6px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  border: "1px solid var(--glass-border)",
                  color: "var(--text-primary)",
                  fontFamily: "var(--font-body)",
                }}
              >
                <span
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    border: `2px solid ${color}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    color: color,
                    fontFamily: "var(--font-display)",
                    flexShrink: 0,
                  }}
                >
                  D{result.day.day}
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      margin: 0,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {result.stop.name}
                  </p>
                  <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", margin: "2px 0 0" }}>
                    {result.day.date} &bull; {result.stop.time}
                  </p>
                </div>
                {result.stop.mustSee && (
                  <span className="badge-must-see" style={{ fontSize: "0.6rem" }}>★</span>
                )}
              </button>
            );
          })}
          {query.length >= 2 && results.length === 0 && (
            <p style={{ textAlign: "center", color: "var(--text-muted)", fontSize: "0.85rem", padding: "32px 0" }}>
              No results found
            </p>
          )}
        </div>

        {/* Close hint */}
        <p style={{ textAlign: "center", color: "var(--text-muted)", fontSize: "0.7rem", marginTop: "16px" }}>
          Press ESC to close
        </p>
      </div>
    </div>
  );
}
