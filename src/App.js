import React, { useEffect, useState, useCallback, useRef } from "react";
import { useTrip } from "./context/TripContext";
import { getTravelersForDay } from "./data/travelers";
import travelers from "./data/travelers";
import { applyPalette } from "./utils/colorUtils";

import ParticleField from "./components/ParticleField";
import TravelerOrbs from "./components/TravelerOrbs";
import CountdownBanner from "./components/CountdownBanner";
import DayRail from "./components/DayRail";
import DayHero from "./components/DayHero";
import ActivityGrid from "./components/ActivityGrid";
import SearchOverlay from "./components/SearchOverlay";
import FlightInfoPanel from "./components/FlightInfoPanel";
import TravelerProfile from "./components/TravelerProfile";
import ChecklistView from "./components/ChecklistView";
import TipsView from "./components/TipsView";

export default function App() {
  const {
    selectedDay,
    selectDay,
    activeTab,
    setActiveTab,
    expandedStop,
    setExpandedStop,
    highlightedStop,
    setHighlightedStop,
    navigateToStop,
    day,
    dayVisited,
    checklist,
    setChecklist,
    visitedStops,
    toggleVisited,
    userNotes,
    saveNote,
    filterTravelerId,
    clearFilter,
  } = useTrip();

  // Color engine: active traveler whose color drives the UI
  const [activeTravelerId, setActiveTravelerId] = useState("all");
  const [searchOpen, setSearchOpen] = useState(false);
  const [tabKey, setTabKey] = useState(0);
  const navRef = useRef(null);

  // Theme: dark / light
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("tripTheme") || "dark";
  });

  // Apply theme attribute to document
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("tripTheme", theme);
  }, [theme]);

  // Apply palette when traveler or theme changes
  useEffect(() => {
    if (activeTravelerId === "all") {
      applyPalette("#7c8da5");
    } else {
      const t = travelers.find((tr) => tr.id === activeTravelerId);
      if (t) applyPalette(t.color);
    }
  }, [activeTravelerId, theme]);

  // Cmd+K / Ctrl+K keyboard shortcut for search
  useEffect(() => {
    function handleKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleMapStopClick = (stopIndex) => {
    setExpandedStop(stopIndex);
    setHighlightedStop(stopIndex);
    setTimeout(() => setHighlightedStop(null), 2000);
  };

  const handleTabChange = useCallback((key) => {
    setActiveTab(key);
    setTabKey((k) => k + 1);
  }, [setActiveTab]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  const dayTravelers = getTravelersForDay(selectedDay);

  const tabs = [
    { key: "itinerary", label: "Itinerary", icon: "map" },
    { key: "crew", label: "Crew", icon: "users" },
    { key: "checklist", label: "Checklist", icon: "check" },
    { key: "tips", label: "Tips", icon: "lightbulb" },
  ];

  const tabIcons = {
    map: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    users: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    check: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 11 12 14 22 4"/>
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
      </svg>
    ),
    lightbulb: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6"/>
        <path d="M10 22h4"/>
        <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>
      </svg>
    ),
  };

  // Calculate active tab index for indicator
  const activeTabIndex = tabs.findIndex((t) => t.key === activeTab);

  return (
    <div
      style={{
        minHeight: "100vh",
        paddingBottom: "72px",
        position: "relative",
        overflow: "hidden",
        fontFamily: "var(--font-body)",
      }}
    >
      {/* Ambient particles — neural network mesh */}
      <ParticleField />

      {/* Traveler Profile Modal */}
      <TravelerProfile />

      {/* Search Overlay (Cmd+K) */}
      {searchOpen && (
        <SearchOverlay
          onClose={() => setSearchOpen(false)}
          onNavigate={(dayIndex, stopIndex) => {
            navigateToStop(dayIndex, stopIndex);
            setSearchOpen(false);
          }}
        />
      )}

      {/* Filter banner */}
      {filterTravelerId && (
        <div className="filter-banner animate-fade-in">
          <span>
            Filtering for <strong>{filterTravelerId}</strong>
          </span>
          <button onClick={clearFilter} className="filter-banner-close">
            Clear
          </button>
        </div>
      )}

      {/* === STICKY GLASS HEADER === */}
      <header className="sticky-header">
        <div
          style={{
            padding: "14px 20px 10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            maxWidth: "1280px",
            margin: "0 auto",
          }}
        >
          <CountdownBanner />

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {/* Search trigger with Cmd+K hint */}
            <button
              onClick={() => setSearchOpen(true)}
              style={{
                background: "var(--glass-bg)",
                border: "1px solid var(--glass-border)",
                borderRadius: "var(--radius-sm)",
                padding: "8px 12px",
                color: "var(--text-muted)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "0.8rem",
                fontFamily: "var(--font-body)",
                transition: "all 0.3s var(--ease-spring)",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <span style={{ opacity: 0.7, fontSize: "0.7rem", fontFamily: "var(--font-display)" }}>
                {navigator.platform?.includes("Mac") ? "\u2318K" : "Ctrl+K"}
              </span>
            </button>

            {/* Theme toggle with rotation animation */}
            <button
              onClick={toggleTheme}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              style={{
                background: "var(--glass-bg)",
                border: "1px solid var(--glass-border)",
                borderRadius: "50%",
                width: 36,
                height: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "var(--text-secondary)",
                flexShrink: 0,
                transition: "all 0.5s var(--ease-spring)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <span
                className="theme-toggle-icon"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: theme === "dark" ? "rotate(0deg)" : "rotate(180deg)",
                }}
              >
                {theme === "dark" ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="5"/>
                    <line x1="12" y1="1" x2="12" y2="3"/>
                    <line x1="12" y1="21" x2="12" y2="23"/>
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                    <line x1="1" y1="12" x2="3" y2="12"/>
                    <line x1="21" y1="12" x2="23" y2="12"/>
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                  </svg>
                )}
              </span>
            </button>
          </div>

          <TravelerOrbs
            activeTravelerId={activeTravelerId}
            onSelect={setActiveTravelerId}
          />
        </div>
      </header>

      {/* === HORIZONTAL DAY TIMELINE === */}
      {activeTab === "itinerary" && (
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 12px 8px",
          }}
        >
          <DayRail
            selectedDay={selectedDay}
            onSelectDay={selectDay}
            visitedStops={visitedStops}
          />
        </div>
      )}

      {/* === MAIN LAYOUT === */}
      <main
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 12px",
        }}
      >
        {/* Content Area with tab transition */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* ITINERARY TAB */}
          {activeTab === "itinerary" && (
            <div key={`tab-itinerary-${tabKey}`} className="tab-content">
              <DayHero day={day} dayIndex={selectedDay} dayVisited={dayVisited} />

              <div style={{ padding: "0 8px" }}>
                <ActivityGrid
                  day={day}
                  selectedDay={selectedDay}
                  expandedStop={expandedStop}
                  highlightedStop={highlightedStop}
                  dayVisited={dayVisited}
                  onToggleExpand={(i) => setExpandedStop(expandedStop === i ? null : i)}
                  onToggleVisited={toggleVisited}
                  onMapHighlight={setHighlightedStop}
                  onMapStopClick={handleMapStopClick}
                  userNotes={userNotes}
                  saveNote={saveNote}
                  travelers={dayTravelers}
                  theme={theme}
                />
              </div>
            </div>
          )}

          {/* CREW TAB */}
          {activeTab === "crew" && (
            <div key={`tab-crew-${tabKey}`} className="tab-content" style={{ padding: "16px 8px" }}>
              <FlightInfoPanel />
            </div>
          )}

          {/* CHECKLIST TAB */}
          {activeTab === "checklist" && (
            <div key={`tab-checklist-${tabKey}`} className="tab-content" style={{ padding: "16px 8px" }}>
              <ChecklistView checklist={checklist} setChecklist={setChecklist} />
            </div>
          )}

          {/* TIPS TAB */}
          {activeTab === "tips" && (
            <div key={`tab-tips-${tabKey}`} className="tab-content" style={{ padding: "16px 8px" }}>
              <TipsView />
            </div>
          )}
        </div>
      </main>

      {/* === BOTTOM NAV WITH SLIDING INDICATOR === */}
      <nav ref={navRef} className="bottom-nav" style={{ position: "fixed" }}>
        {/* Sliding accent indicator */}
        <div
          className="bottom-nav-indicator"
          style={{
            width: `${100 / tabs.length}%`,
            left: `${(activeTabIndex / tabs.length) * 100}%`,
          }}
        />
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => handleTabChange(tab.key)}
            className={`bottom-nav-btn ${activeTab === tab.key ? "active" : ""}`}
          >
            <span className="nav-icon">{tabIcons[tab.icon]}</span>
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
