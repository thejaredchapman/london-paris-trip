import React from "react";
import { getTravelersForDay, getArrivalsForDay, getDeparturesForDay } from "../data/travelers";

const cityGradients = {
  London: "linear-gradient(135deg, rgba(30,64,175,0.3) 0%, rgba(59,130,246,0.15) 50%, transparent 100%)",
  Paris: "linear-gradient(135deg, rgba(220,38,38,0.3) 0%, rgba(244,63,94,0.15) 50%, transparent 100%)",
  "London → Paris": "linear-gradient(135deg, rgba(124,58,237,0.3) 0%, rgba(168,85,247,0.15) 50%, transparent 100%)",
};

export default function DayHero({ day, dayIndex, dayVisited }) {
  const present = getTravelersForDay(dayIndex);
  const arrivals = getArrivalsForDay(dayIndex);
  const departures = getDeparturesForDay(dayIndex);
  const progress = day.stops.length > 0
    ? Math.round((dayVisited.length / day.stops.length) * 100)
    : 0;

  const gradient = cityGradients[day.city] || cityGradients.London;

  return (
    <div
      className="animate-morph-in"
      style={{
        position: "relative",
        padding: "28px 24px 20px",
        borderRadius: "var(--radius-lg)",
        marginBottom: "16px",
        overflow: "hidden",
        background: gradient,
        backgroundSize: "200% 200%",
        animation: "gradient-shift 8s ease infinite",
      }}
    >
      {/* Top row: day number + traveler dots */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "0.7rem",
            fontWeight: 600,
            color: "var(--accent-text)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            transition: "color 0.6s",
          }}
        >
          Day {day.day} &middot; {day.date}
        </span>
        <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
          {present.map((t, i) => (
            <span
              key={t.id}
              title={t.shortName}
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: t.color,
                boxShadow: `0 0 6px ${t.color}80`,
                animation: `float 3s ease-in-out infinite ${i * 0.3}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Title */}
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "1.6rem",
          fontWeight: 700,
          color: "var(--text-primary)",
          margin: "0 0 4px",
          lineHeight: 1.2,
        }}
      >
        {day.title}
      </h2>

      {/* City with breathing text glow */}
      <p
        className="text-glow"
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.85rem",
          color: "var(--text-secondary)",
          margin: "0 0 12px",
        }}
      >
        {day.city}
      </p>

      {/* Annotations: arrivals, departures */}
      {(arrivals.length > 0 || departures.length > 0) && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "12px" }}>
          {arrivals.map((t, i) => (
            <span
              key={`arr-${t.id}`}
              className="glass animate-stagger"
              style={{
                "--i": i,
                padding: "3px 10px",
                fontSize: "0.7rem",
                fontWeight: 500,
                color: t.color,
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: t.color, flexShrink: 0 }} />
              {t.shortName} arrives {t.arrival.time}
            </span>
          ))}
          {departures.map((t, i) => (
            <span
              key={`dep-${t.id}`}
              className="glass animate-stagger"
              style={{
                "--i": arrivals.length + i,
                padding: "3px 10px",
                fontSize: "0.7rem",
                fontWeight: 500,
                color: t.color,
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              {t.shortName} departs {t.departure.time || ""} — {t.departure.note}
            </span>
          ))}
        </div>
      )}

      {/* Hotel badge */}
      {day.hotel && (
        <div
          className="glass"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "4px 12px",
            fontSize: "0.75rem",
            color: "var(--text-secondary)",
            marginBottom: "8px",
          }}
        >
          <span style={{ fontSize: "0.85rem" }}>🏨</span>
          <a
            href={day.hotel.link}
            target="_blank"
            rel="noreferrer"
            style={{ color: "var(--accent-text)", textDecoration: "none", fontWeight: 500, transition: "color 0.6s" }}
          >
            {day.hotel.name}
          </a>
          <span style={{ color: "var(--text-muted)" }}>{day.hotel.price}</span>
        </div>
      )}

      {/* Progress with shimmer bar */}
      {dayVisited.length > 0 && (
        <div style={{ marginTop: "8px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
            <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>Progress</span>
            <span style={{ fontSize: "0.7rem", color: "var(--accent-text)", fontWeight: 600, transition: "color 0.6s" }}>
              {dayVisited.length}/{day.stops.length}
            </span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}
    </div>
  );
}
