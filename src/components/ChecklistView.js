import React, { useState, useEffect } from "react";

export default function ChecklistView({ checklist, setChecklist }) {
  const [newItem, setNewItem] = useState("");
  const [newNote, setNewNote] = useState("");
  const [newLink, setNewLink] = useState("");
  const [newPriority, setNewPriority] = useState("medium");
  const [showAddForm, setShowAddForm] = useState(false);
  const [filter, setFilter] = useState("all");
  const [dragId, setDragId] = useState(null);
  const [celebrating, setCelebrating] = useState(false);

  const toggleCheck = (id) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const deleteItem = (id) => {
    setChecklist((prev) => prev.filter((item) => item.id !== id));
  };

  const addItem = () => {
    if (!newItem.trim()) return;
    const maxId = checklist.reduce((max, c) => Math.max(max, c.id), 0);
    setChecklist((prev) => [
      ...prev,
      {
        id: maxId + 1,
        item: newItem.trim(),
        note: newNote.trim(),
        done: false,
        link: newLink.trim() || undefined,
        priority: newPriority,
      },
    ]);
    setNewItem("");
    setNewNote("");
    setNewLink("");
    setNewPriority("medium");
    setShowAddForm(false);
  };

  const handleDragStart = (id) => setDragId(id);
  const handleDragOver = (e, id) => {
    e.preventDefault();
    if (dragId === id) return;
    const dragIndex = checklist.findIndex((c) => c.id === dragId);
    const dropIndex = checklist.findIndex((c) => c.id === id);
    if (dragIndex === -1 || dropIndex === -1) return;
    const updated = [...checklist];
    const [dragged] = updated.splice(dragIndex, 1);
    updated.splice(dropIndex, 0, dragged);
    setChecklist(updated);
  };
  const handleDragEnd = () => setDragId(null);

  const completedCount = checklist.filter((c) => c.done).length;
  const pct = checklist.length > 0 ? Math.round((completedCount / checklist.length) * 100) : 0;

  // Micro-celebration at 100%
  useEffect(() => {
    if (pct === 100 && checklist.length > 0) {
      setCelebrating(true);
      const timer = setTimeout(() => setCelebrating(false), 800);
      return () => clearTimeout(timer);
    }
  }, [pct, checklist.length]);

  const filtered = checklist.filter((item) => {
    if (filter === "done") return item.done;
    if (filter === "todo") return !item.done;
    if (filter === "high") return item.priority === "high" && !item.done;
    return true;
  });

  const priorityStyles = {
    high: { color: "#f87171", bg: "rgba(248,113,113,0.12)", border: "rgba(248,113,113,0.25)" },
    medium: { color: "#facc15", bg: "rgba(250,204,21,0.12)", border: "rgba(250,204,21,0.25)" },
    low: { color: "#4ade80", bg: "rgba(74,222,128,0.12)", border: "rgba(74,222,128,0.25)" },
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: "640px", margin: "0 auto" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700, color: "var(--text-primary)", margin: 0 }}>
            Pre-Booking Checklist
          </h2>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "4px" }}>
            {completedCount}/{checklist.length} completed
          </p>
        </div>
        <div
          className={`glass ${celebrating ? "celebrate-complete" : ""}`}
          style={{ padding: "8px 14px", textAlign: "center" }}
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.5rem",
              fontWeight: 700,
              color: pct === 100 ? "#22c55e" : "var(--accent-text)",
              transition: "color 0.6s",
              animation: pct === 100 ? "numberGlow 2s ease-in-out infinite" : "none",
            }}
          >
            {pct}%
          </span>
          <span style={{ display: "block", fontSize: "0.6rem", color: "var(--text-muted)" }}>
            {pct === 100 ? "all done!" : "done"}
          </span>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: "6px", marginBottom: "16px", flexWrap: "wrap" }}>
        {[
          { key: "all", label: "All" },
          { key: "todo", label: "To Do" },
          { key: "done", label: "Done" },
          { key: "high", label: "Priority" },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`filter-pill ${filter === f.key ? "active" : ""}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Items */}
      <div>
        {filtered.map((item, i) => {
          const ps = priorityStyles[item.priority] || priorityStyles.medium;
          return (
            <div
              key={item.id}
              draggable
              onDragStart={() => handleDragStart(item.id)}
              onDragOver={(e) => handleDragOver(e, item.id)}
              onDragEnd={handleDragEnd}
              className="animate-stagger"
              style={{
                "--i": i,
                padding: "10px 0",
                borderBottom: "1px solid var(--glass-border)",
                cursor: "grab",
                display: "flex",
                alignItems: "flex-start",
                gap: "10px",
                opacity: dragId === item.id ? 0.4 : 1,
                transition: "opacity 0.2s, transform 0.3s var(--ease-spring)",
              }}
            >
              <button
                onClick={() => toggleCheck(item.id)}
                className={`check-dark ${item.done ? "checked" : ""}`}
                style={{ marginTop: "3px" }}
              >
                {item.done && <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "white" }}>✓</span>}
              </button>

              <span style={{ color: "var(--text-muted)", fontSize: "0.9rem", cursor: "grab", flexShrink: 0, marginTop: "2px" }}>⋮⋮</span>

              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                  <span
                    className={`strike-draw ${item.done ? "done" : ""}`}
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      color: item.done ? "#22c55e" : "var(--text-primary)",
                      position: "relative",
                      display: "inline-block",
                    }}
                  >
                    {item.item}
                  </span>
                  <span
                    style={{
                      fontSize: "0.6rem",
                      fontWeight: 700,
                      padding: "1px 6px",
                      borderRadius: "100px",
                      color: ps.color,
                      background: ps.bg,
                      border: `1px solid ${ps.border}`,
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {item.priority}
                  </span>
                </div>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", margin: "2px 0 0" }}>
                  {item.note}
                </p>
                {item.link && (
                  <a href={item.link} target="_blank" rel="noreferrer" className="link-accent" style={{ fontSize: "0.8rem", display: "inline-block", marginTop: "4px" }}>
                    → Book Now
                  </a>
                )}
              </div>

              <button
                onClick={() => deleteItem(item.id)}
                title="Remove item"
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "0.9rem",
                  color: "var(--text-muted)",
                  padding: "2px 4px",
                  flexShrink: 0,
                  transition: "color 0.15s",
                }}
              >
                ✕
              </button>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p style={{ textAlign: "center", padding: "32px 0", color: "var(--text-muted)", fontSize: "0.85rem" }}>
          Nothing here... try a different filter
        </p>
      )}

      {/* Add New */}
      {showAddForm ? (
        <div className="glass animate-spring-in" style={{ padding: "16px", marginTop: "16px" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)", margin: "0 0 12px" }}>
            + Add New Item
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <input type="text" placeholder="Item name..." value={newItem} onChange={(e) => setNewItem(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addItem()} className="input-dark" autoFocus />
            <input type="text" placeholder="Note (optional)" value={newNote} onChange={(e) => setNewNote(e.target.value)} className="input-dark" />
            <input type="url" placeholder="Booking link (optional)" value={newLink} onChange={(e) => setNewLink(e.target.value)} className="input-dark" />
            <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
              <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Priority:</span>
              {["high", "medium", "low"].map((p) => {
                const ps = priorityStyles[p];
                return (
                  <button
                    key={p}
                    onClick={() => setNewPriority(p)}
                    className={`filter-pill ${newPriority === p ? "active" : ""}`}
                    style={newPriority === p ? { borderColor: ps.border, background: ps.bg, color: ps.color } : {}}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={addItem}
                disabled={!newItem.trim()}
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  padding: "8px 16px",
                  background: "var(--accent)",
                  color: "white",
                  border: "none",
                  borderRadius: "var(--radius-sm)",
                  cursor: "pointer",
                  opacity: newItem.trim() ? 1 : 0.5,
                  fontFamily: "var(--font-body)",
                  transition: "background 0.6s",
                }}
              >
                Add
              </button>
              <button
                onClick={() => { setShowAddForm(false); setNewItem(""); setNewNote(""); setNewLink(""); }}
                style={{
                  fontSize: "0.85rem",
                  padding: "8px 16px",
                  background: "none",
                  color: "var(--text-secondary)",
                  border: "1px solid var(--glass-border)",
                  borderRadius: "var(--radius-sm)",
                  cursor: "pointer",
                  fontFamily: "var(--font-body)",
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowAddForm(true)}
          style={{
            marginTop: "16px",
            width: "100%",
            padding: "14px",
            border: "1px dashed var(--glass-border)",
            borderRadius: "var(--radius-md)",
            background: "transparent",
            color: "var(--text-muted)",
            fontSize: "0.9rem",
            cursor: "pointer",
            transition: "all 0.3s var(--ease-spring)",
            fontFamily: "var(--font-body)",
          }}
        >
          + Add New Item
        </button>
      )}
    </div>
  );
}
