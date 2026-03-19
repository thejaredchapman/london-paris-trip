import React from "react";
import ActivityCard from "./ActivityCard";
import TripMap from "./TripMap";
import HotelInfo from "./HotelInfo";

export default function ActivityGrid({
  day,
  selectedDay,
  expandedStop,
  highlightedStop,
  dayVisited,
  onToggleExpand,
  onToggleVisited,
  onMapHighlight,
  onMapStopClick,
  userNotes,
  saveNote,
  travelers,
  theme,
}) {
  return (
    <div className="bento-grid">
      {/* Map cell with recessed inner shadow */}
      <div
        className="bento-map glass map-container-glow"
        style={{
          padding: 0,
          overflow: "hidden",
          minHeight: "300px",
        }}
      >
        <TripMap
          selectedDay={selectedDay}
          highlightedStop={highlightedStop}
          onStopClick={onMapStopClick}
          theme={theme}
        />
      </div>

      {/* Hotel info */}
      {day.hotel && (
        <div className="bento-wide animate-stagger" style={{ "--i": 0 }}>
          <HotelInfo hotel={day.hotel} altHotels={day.altHotels} />
        </div>
      )}

      {/* Activity cards with staggered entrance */}
      {day.stops.map((stop, i) => (
        <div
          key={`${selectedDay}-${i}`}
          className={`${stop.mustSee ? "bento-wide" : ""} animate-stagger`}
          style={{ "--i": i + 1 }}
        >
          <ActivityCard
            stop={stop}
            index={i}
            dayIndex={selectedDay}
            isExpanded={expandedStop === i}
            isHighlighted={highlightedStop === i}
            isVisited={dayVisited.includes(i)}
            onToggleExpand={() => onToggleExpand(i)}
            onToggleVisited={() => onToggleVisited(selectedDay, i)}
            onMapHighlight={onMapHighlight}
            userNote={userNotes[`${selectedDay}-${i}`]}
            onSaveNote={(note) => saveNote(selectedDay, i, note)}
            travelers={travelers}
          />
        </div>
      ))}
    </div>
  );
}
