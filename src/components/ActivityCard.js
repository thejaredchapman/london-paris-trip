import React, { useState, useRef, useEffect } from "react";

const typeColors = {
  london: "#3b82f6",
  paris: "#ef4444",
  transit: "#a855f7",
};

export default function ActivityCard({
  stop,
  index,
  dayIndex,
  isExpanded,
  isHighlighted,
  isVisited,
  onToggleExpand,
  onToggleVisited,
  onMapHighlight,
  userNote,
  onSaveNote,
  travelers,
}) {
  const [editingNote, setEditingNote] = useState(false);
  const [noteText, setNoteText] = useState(userNote || "");
  const [justChecked, setJustChecked] = useState(false);
  const cardRef = useRef(null);
  const noteInputRef = useRef(null);

  useEffect(() => {
    if (isHighlighted && cardRef.current) {
      cardRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [isHighlighted]);

  useEffect(() => {
    if (editingNote && noteInputRef.current) {
      noteInputRef.current.focus();
    }
  }, [editingNote]);

  const handleSaveNote = () => {
    onSaveNote(noteText.trim());
    setEditingNote(false);
  };

  const handleToggleVisited = (e) => {
    e.stopPropagation();
    if (!isVisited) {
      setJustChecked(true);
      setTimeout(() => setJustChecked(false), 500);
    }
    onToggleVisited();
  };

  const color = typeColors[stop.type] || typeColors.london;
  const extraLinks = stop.links || [];

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => onMapHighlight(index)}
      onMouseLeave={() => onMapHighlight(null)}
      className={`glass hover-lift ${isHighlighted ? "animate-glow-pulse" : ""}`}
      style={{
        padding: "14px 16px",
        borderLeft: `3px solid ${isHighlighted ? "var(--accent)" : color}`,
        transition: "all 0.4s var(--ease-spring), border-color 0.3s, opacity 0.3s",
        opacity: isVisited ? 0.65 : 1,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Type color bar at top */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: `linear-gradient(90deg, ${color} 0%, transparent 100%)`,
          opacity: 0.5,
        }}
      />

      <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
        {/* Visited toggle with checkmark animation */}
        <button
          onClick={handleToggleVisited}
          title={isVisited ? "Mark as not visited" : "Mark as visited"}
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            border: `2px solid ${isVisited ? "#22c55e" : color}`,
            background: isVisited ? "#22c55e" : "transparent",
            color: isVisited ? "white" : color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: isVisited ? "0.8rem" : "0.75rem",
            cursor: "pointer",
            flexShrink: 0,
            transition: "all 0.3s var(--ease-spring)",
            transform: justChecked ? "scale(1.2)" : "scale(1)",
          }}
        >
          {isVisited ? (
            <span style={{ animation: justChecked ? "checkmark 0.4s var(--ease-spring)" : "none" }}>✓</span>
          ) : (
            index + 1
          )}
        </button>

        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Header */}
          <div
            style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "8px", cursor: "pointer" }}
            onClick={() => onToggleExpand()}
          >
            <div style={{ flex: 1 }}>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: isVisited ? "#22c55e" : "var(--text-primary)",
                  textDecoration: isVisited ? "line-through" : "none",
                  lineHeight: 1.3,
                }}
              >
                {stop.name}
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  color: "var(--text-muted)",
                  marginTop: "2px",
                }}
              >
                {stop.time}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0, flexWrap: "wrap", justifyContent: "flex-end" }}>
              {stop.mustSee && <span className="badge-must-see">Must-See</span>}
              {stop.prebook && <span className="badge-prebook">Pre-Book</span>}
              <span
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                  transform: isExpanded ? "rotate(180deg)" : "rotate(0)",
                  transition: "transform 0.4s var(--ease-spring)",
                  display: "inline-block",
                }}
              >
                ▾
              </span>
            </div>
          </div>

          {/* Expanded content with smooth height transition */}
          <div
            className={`expand-collapse ${isExpanded ? "open" : ""}`}
          >
            <div>
              <div style={{ marginTop: "12px" }}>
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {stop.tip}
                </p>

                {/* Links */}
                {extraLinks.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "12px" }}>
                    {extraLinks.map((lnk, li) => (
                      <a
                        key={li}
                        href={lnk.url}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 500,
                          color: "var(--accent-text)",
                          padding: "4px 10px",
                          border: "1px solid var(--accent-border)",
                          borderRadius: "100px",
                          textDecoration: "none",
                          transition: "all 0.3s var(--ease-spring)",
                          background: "var(--accent-light)",
                        }}
                      >
                        {lnk.label} →
                      </a>
                    ))}
                  </div>
                )}

                {extraLinks.length === 0 && stop.link && (
                  <a
                    href={stop.link}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      display: "inline-block",
                      marginTop: "10px",
                      fontSize: "0.75rem",
                      fontWeight: 500,
                      color: "var(--accent-text)",
                      padding: "4px 10px",
                      border: "1px solid var(--accent-border)",
                      borderRadius: "100px",
                      textDecoration: "none",
                      background: "var(--accent-light)",
                      transition: "all 0.3s var(--ease-spring)",
                    }}
                  >
                    More Info →
                  </a>
                )}

                {/* Notes */}
                <div
                  style={{
                    marginTop: "12px",
                    padding: "10px 12px",
                    background: "var(--surface-subtle)",
                    borderRadius: "var(--radius-sm)",
                    border: "1px solid var(--glass-border)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                    <span style={{ fontSize: "0.65rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>
                      My Notes
                    </span>
                    {!editingNote && (
                      <button
                        onClick={(e) => { e.stopPropagation(); setEditingNote(true); }}
                        style={{
                          fontSize: "0.75rem",
                          color: "var(--accent-text)",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          fontFamily: "var(--font-body)",
                          transition: "color 0.6s",
                        }}
                      >
                        {userNote ? "edit" : "+ add note"}
                      </button>
                    )}
                  </div>
                  {editingNote ? (
                    <div onClick={(e) => e.stopPropagation()}>
                      <textarea
                        ref={noteInputRef}
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        placeholder="Jot down reminders, plans, ideas..."
                        className="input-dark"
                        rows={3}
                        style={{ resize: "vertical", minHeight: "60px" }}
                      />
                      <div style={{ display: "flex", gap: "8px", marginTop: "6px" }}>
                        <button
                          onClick={handleSaveNote}
                          style={{
                            fontSize: "0.8rem",
                            fontWeight: 600,
                            color: "white",
                            background: "var(--accent)",
                            border: "none",
                            borderRadius: "var(--radius-sm)",
                            padding: "5px 14px",
                            cursor: "pointer",
                            fontFamily: "var(--font-body)",
                            transition: "background 0.6s",
                          }}
                        >
                          Save
                        </button>
                        <button
                          onClick={() => { setEditingNote(false); setNoteText(userNote || ""); }}
                          style={{
                            fontSize: "0.8rem",
                            color: "var(--text-secondary)",
                            background: "none",
                            border: "1px solid var(--glass-border)",
                            borderRadius: "var(--radius-sm)",
                            padding: "5px 14px",
                            cursor: "pointer",
                            fontFamily: "var(--font-body)",
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : userNote ? (
                    <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontStyle: "italic", margin: 0 }}>
                      {userNote}
                    </p>
                  ) : (
                    <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontStyle: "italic", margin: 0 }}>
                      No notes yet...
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
