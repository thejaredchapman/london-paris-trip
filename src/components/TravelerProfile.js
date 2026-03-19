import React, { useState, useEffect } from "react";
import { useTrip } from "../context/TripContext";

const profileFields = [
  { key: "phone", label: "Phone", type: "tel", placeholder: "+1 (555) 123-4567", icon: "📱" },
  { key: "email", label: "Email", type: "email", placeholder: "name@email.com", icon: "✉️" },
  { key: "emergencyContact", label: "Emergency Contact", type: "text", placeholder: "Contact name", icon: "🆘" },
  { key: "emergencyPhone", label: "Emergency Phone", type: "tel", placeholder: "+1 (555) 000-0000", icon: "📞" },
  { key: "passportNumber", label: "Passport #", type: "text", placeholder: "Enter passport number", icon: "🛂" },
  { key: "passportExpiry", label: "Passport Expiry", type: "date", placeholder: "", icon: "📅" },
  { key: "seatPreference", label: "Seat Preference", type: "select", options: ["", "Window", "Middle", "Aisle"], icon: "💺" },
  { key: "dietary", label: "Dietary Needs", type: "text", placeholder: "Vegetarian, allergies, etc.", icon: "🍽️" },
  { key: "tshirtSize", label: "T-Shirt Size", type: "select", options: ["", "XS", "S", "M", "L", "XL", "XXL"], icon: "👕" },
  { key: "interests", label: "Interests", type: "text", placeholder: "Museums, food, nightlife...", icon: "⭐" },
  { key: "notes", label: "Personal Notes", type: "textarea", placeholder: "Anything to remember...", icon: "📝" },
];

export default function TravelerProfile() {
  const { activeTraveler, activeProfile, updateProfile, closeProfile, viewTravelerItinerary } = useTrip();
  const [showPassport, setShowPassport] = useState(false);
  const [animatedPct, setAnimatedPct] = useState(0);

  const t = activeTraveler;
  const profile = activeProfile;
  const filledCount = profile ? profileFields.filter((f) => profile[f.key] && profile[f.key].toString().trim() !== "").length : 0;
  const completionPct = Math.round((filledCount / profileFields.length) * 100);

  // Animate completion bar on mount
  useEffect(() => {
    if (!profile) return;
    setAnimatedPct(0);
    const timer = setTimeout(() => setAnimatedPct(completionPct), 100);
    return () => clearTimeout(timer);
  }, [profile, completionPct]);

  if (!t || !profile) return null;

  return (
    <div className="profile-overlay" onClick={closeProfile}>
      <div
        className="profile-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={closeProfile}
          style={{
            position: "absolute",
            top: 12,
            right: 14,
            background: "none",
            border: "none",
            fontSize: "1.2rem",
            color: "var(--text-muted)",
            cursor: "pointer",
            width: 32,
            height: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            transition: "all 0.15s",
          }}
        >
          ✕
        </button>

        {/* Header */}
        <div
          className="animate-stagger"
          style={{ "--i": 0, display: "flex", alignItems: "center", gap: "14px", paddingBottom: "16px", marginBottom: "16px", borderBottom: `1px solid ${t.color}25` }}
        >
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: "50%",
              background: t.color,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "1.4rem",
              flexShrink: 0,
              boxShadow: `0 0 20px ${t.color}50`,
              animation: "breathe 4s ease-in-out infinite",
            }}
          >
            {t.initial}
          </div>
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 700, color: "var(--text-primary)", margin: 0 }}>
              {t.name}
            </h2>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", margin: "2px 0 0" }}>
              {t.airline} &bull; {t.origin} &bull; Conf: <span style={{ color: t.color, fontWeight: 700, letterSpacing: "0.08em" }}>{t.confirmation}</span>
              {t.returnConfirmation && (
                <span> &bull; Return: <span style={{ color: t.color, fontWeight: 700, letterSpacing: "0.08em" }}>{t.returnConfirmation}</span></span>
              )}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="animate-stagger" style={{ "--i": 1, display: "flex", gap: "8px", marginBottom: "16px", flexWrap: "wrap" }}>
          <button
            onClick={() => viewTravelerItinerary(t.id)}
            style={{
              fontSize: "0.8rem",
              fontWeight: 600,
              padding: "6px 14px",
              border: `1px solid ${t.color}40`,
              borderRadius: "var(--radius-sm)",
              background: `${t.color}10`,
              color: t.color,
              cursor: "pointer",
              fontFamily: "var(--font-body)",
              transition: "all 0.3s var(--ease-spring)",
            }}
          >
            📍 View Itinerary
          </button>
          <a
            href={t.airlineLink}
            target="_blank"
            rel="noreferrer"
            style={{
              fontSize: "0.8rem",
              fontWeight: 600,
              padding: "6px 14px",
              border: `1px solid ${t.color}40`,
              borderRadius: "var(--radius-sm)",
              background: `${t.color}10`,
              color: t.color,
              textDecoration: "none",
              fontFamily: "var(--font-body)",
              transition: "all 0.3s var(--ease-spring)",
            }}
          >
            ✈️ Manage Booking
          </a>
        </div>

        {/* Flight Summary */}
        <div
          className="animate-stagger"
          style={{
            "--i": 2,
            background: `${t.color}08`,
            border: `1px solid ${t.color}20`,
            borderRadius: "var(--radius-sm)",
            padding: "12px 14px",
            marginBottom: "16px",
          }}
        >
          {[
            { label: "Route", value: t.flightLegs.map(l => l.from).join(" → ") + " → " + t.flightLegs[t.flightLegs.length - 1].to },
            { label: "Arrives", value: `${t.arrival.time} (${t.arrival.label})` },
            { label: "Departure", value: t.departure.note },
            { label: "Days Present", value: `${t.presentDays.length} days` },
          ].map((row, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px", padding: "3px 0" }}>
              <span style={{ fontSize: "0.65rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{row.label}</span>
              <span style={{ fontSize: "0.85rem", color: "var(--text-primary)", fontWeight: 600, textAlign: "right" }}>{row.value}</span>
            </div>
          ))}
        </div>

        {/* Animated completion bar */}
        <div className="animate-stagger" style={{ "--i": 3, margin: "16px 0 8px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
            <span style={{ fontSize: "0.65rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Profile Completion</span>
            <span
              style={{
                fontSize: "0.85rem",
                color: animatedPct === 100 ? "#22c55e" : t.color,
                fontWeight: 700,
                transition: "color 0.6s",
              }}
            >
              {animatedPct}%
            </span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${animatedPct}%`,
                background: animatedPct === 100 ? "#22c55e" : t.color,
                transition: "width 0.8s var(--ease-spring), background 0.3s",
              }}
            />
          </div>
        </div>

        {/* Editable Fields with staggered entrance */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginTop: "12px" }}>
          {profileFields.map((field, i) => (
            <div
              key={field.key}
              className="animate-stagger"
              style={{ "--i": i + 4, display: "flex", flexDirection: "column", gap: "4px" }}
            >
              <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-secondary)", display: "flex", alignItems: "center" }}>
                <span style={{ marginRight: "6px" }}>{field.icon}</span>
                {field.label}
              </label>
              {field.type === "textarea" ? (
                <textarea
                  value={profile[field.key] || ""}
                  onChange={(e) => updateProfile(t.id, field.key, e.target.value)}
                  placeholder={field.placeholder}
                  className="input-dark"
                  rows={3}
                  style={{ resize: "vertical", minHeight: "60px" }}
                />
              ) : field.type === "select" ? (
                <select
                  value={profile[field.key] || ""}
                  onChange={(e) => updateProfile(t.id, field.key, e.target.value)}
                  className="input-dark"
                  style={{ cursor: "pointer", appearance: "auto" }}
                >
                  {field.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt || `Select ${field.label.toLowerCase()}...`}
                    </option>
                  ))}
                </select>
              ) : field.key === "passportNumber" ? (
                <div style={{ position: "relative" }}>
                  <input
                    type={showPassport ? "text" : "password"}
                    value={profile[field.key] || ""}
                    onChange={(e) => updateProfile(t.id, field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className="input-dark"
                    style={{ paddingRight: "40px" }}
                  />
                  <button
                    onClick={() => setShowPassport(!showPassport)}
                    style={{
                      position: "absolute",
                      right: "8px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      fontSize: "1rem",
                      cursor: "pointer",
                      padding: "4px",
                      lineHeight: 1,
                    }}
                    title={showPassport ? "Hide" : "Show"}
                  >
                    {showPassport ? "🙈" : "👁️"}
                  </button>
                </div>
              ) : (
                <input
                  type={field.type}
                  value={profile[field.key] || ""}
                  onChange={(e) => updateProfile(t.id, field.key, e.target.value)}
                  placeholder={field.placeholder}
                  className="input-dark"
                />
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <p style={{ fontSize: "0.7rem", color: "var(--text-muted)", textAlign: "center", margin: "20px 0 0", fontStyle: "italic" }}>
          All info is saved locally on your device and never uploaded.
        </p>
      </div>
    </div>
  );
}
