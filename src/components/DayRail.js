import React, { useRef, useEffect } from "react";
import itinerary from "../data/itinerary";
import { getTravelersForDay } from "../data/travelers";

export default function DayRail({ selectedDay, onSelectDay, visitedStops }) {
  const scrollRef = useRef(null);
  const activeRef = useRef(null);

  // Auto-scroll to active day
  useEffect(() => {
    if (activeRef.current && scrollRef.current) {
      const container = scrollRef.current;
      const el = activeRef.current;
      const left = el.offsetLeft - container.offsetWidth / 2 + el.offsetWidth / 2;
      container.scrollTo({ left, behavior: "smooth" });
    }
  }, [selectedDay]);

  return (
    <div
      ref={scrollRef}
      className="day-rail scrollbar-hide"
    >
      {itinerary.map((day, i) => {
        const isActive = selectedDay === i;
        const presentTravelers = getTravelersForDay(i);
        const totalStops = day.stops.length;
        const visited = (visitedStops[i] || []).length;
        const allDone = visited === totalStops && totalStops > 0;
        const shortDate = day.date.includes(",")
          ? day.date.split(", ")[1]
          : day.date;
        const weekday = day.date.split(",")[0];

        return (
          <React.Fragment key={i}>
            {/* Connector line with draw animation */}
            {i > 0 && (
              <div
                className="animate-stagger"
                style={{
                  "--i": i,
                  width: "24px",
                  height: "2px",
                  background: isActive || selectedDay === i - 1
                    ? "var(--accent-border)"
                    : "var(--glass-border)",
                  flexShrink: 0,
                  alignSelf: "flex-start",
                  marginTop: "11px",
                  transition: "background 0.4s var(--ease-smooth)",
                }}
              />
            )}

            {/* Day node */}
            <button
              ref={isActive ? activeRef : null}
              onClick={() => onSelectDay(i)}
              title={`Day ${day.day}: ${day.title}`}
              className="animate-stagger"
              style={{
                "--i": i,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "3px",
                padding: "6px 10px",
                borderRadius: "var(--radius-sm)",
                border: isActive
                  ? "1px solid var(--accent-border)"
                  : "1px solid transparent",
                background: isActive
                  ? "var(--accent-surface)"
                  : "transparent",
                cursor: "pointer",
                transition: "all 0.3s var(--ease-spring)",
                flexShrink: 0,
                minWidth: "54px",
                fontFamily: "var(--font-body)",
                animation: isActive ? "breathe 4s ease-in-out infinite" : undefined,
              }}
            >
              {/* Dot */}
              <span
                style={{
                  width: isActive ? 12 : 10,
                  height: isActive ? 12 : 10,
                  borderRadius: "50%",
                  border: `2px solid ${allDone ? "#22c55e" : isActive ? "var(--accent)" : "var(--glass-border)"}`,
                  background: isActive
                    ? "var(--accent)"
                    : allDone
                    ? "rgba(34,197,94,0.2)"
                    : "transparent",
                  flexShrink: 0,
                  transition: "all 0.4s var(--ease-spring)",
                  boxShadow: isActive ? "0 0 12px var(--accent-glow)" : "none",
                }}
              />

              {/* Date */}
              <span
                style={{
                  fontSize: "0.7rem",
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? "var(--accent-text)" : "var(--text-secondary)",
                  whiteSpace: "nowrap",
                  fontFamily: "var(--font-display)",
                  transition: "color 0.3s",
                  lineHeight: 1.2,
                }}
              >
                {shortDate}
              </span>

              {/* Weekday + Day label */}
              <span
                style={{
                  fontSize: "0.6rem",
                  fontWeight: 500,
                  color: isActive ? "var(--accent-text)" : "var(--text-muted)",
                  whiteSpace: "nowrap",
                  letterSpacing: "0.02em",
                  transition: "color 0.3s",
                  lineHeight: 1,
                }}
              >
                {weekday} · D{day.day}
              </span>

              {/* Traveler presence dots with staggered float */}
              <span style={{ display: "flex", gap: "2px", flexShrink: 0, marginTop: "1px" }}>
                {presentTravelers.slice(0, 4).map((t, ti) => (
                  <span
                    key={t.id}
                    style={{
                      width: "5px",
                      height: "5px",
                      borderRadius: "50%",
                      background: t.color,
                      display: "inline-block",
                      opacity: isActive ? 0.9 : 0.5,
                      transition: "opacity 0.3s, transform 0.3s",
                      animation: isActive ? `float 3s ease-in-out infinite ${ti * 0.2}s` : "none",
                    }}
                  />
                ))}
              </span>
            </button>
          </React.Fragment>
        );
      })}
    </div>
  );
}
