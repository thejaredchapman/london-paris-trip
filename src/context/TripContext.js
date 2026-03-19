import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import defaultTravelers from "../data/travelers";
import initialChecklist from "../data/checklist";
import itinerary from "../data/itinerary";

const TripContext = createContext();

const DEFAULT_PROFILES = defaultTravelers.reduce((acc, t) => {
  acc[t.id] = {
    phone: "",
    email: "",
    emergencyContact: "",
    emergencyPhone: "",
    passportNumber: "",
    passportExpiry: "",
    dietary: "",
    interests: "",
    notes: "",
    seatPreference: "",
    tshirtSize: "",
  };
  return acc;
}, {});

export function TripProvider({ children }) {
  // Traveler profiles (editable personal info)
  const [profiles, setProfiles] = useState(() => {
    const saved = localStorage.getItem("tripProfiles");
    return saved ? { ...DEFAULT_PROFILES, ...JSON.parse(saved) } : DEFAULT_PROFILES;
  });

  // Active profile modal
  const [activeProfileId, setActiveProfileId] = useState(null);

  // Day/tab navigation
  const [selectedDay, setSelectedDay] = useState(0);
  const [activeTab, setActiveTab] = useState("itinerary");
  const [expandedStop, setExpandedStop] = useState(null);
  const [highlightedStop, setHighlightedStop] = useState(null);

  // Filter itinerary by traveler
  const [filterTravelerId, setFilterTravelerId] = useState(null);

  // Checklist
  const [checklist, setChecklist] = useState(() => {
    const saved = localStorage.getItem("tripChecklist");
    return saved ? JSON.parse(saved) : initialChecklist;
  });

  // Visited stops
  const [visitedStops, setVisitedStops] = useState(() => {
    const saved = localStorage.getItem("tripVisited");
    return saved ? JSON.parse(saved) : {};
  });

  // User notes
  const [userNotes, setUserNotes] = useState(() => {
    const saved = localStorage.getItem("tripNotes");
    return saved ? JSON.parse(saved) : {};
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem("tripProfiles", JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    localStorage.setItem("tripChecklist", JSON.stringify(checklist));
  }, [checklist]);

  useEffect(() => {
    localStorage.setItem("tripVisited", JSON.stringify(visitedStops));
  }, [visitedStops]);

  useEffect(() => {
    localStorage.setItem("tripNotes", JSON.stringify(userNotes));
  }, [userNotes]);

  // Profile actions
  const updateProfile = useCallback((travelerId, field, value) => {
    setProfiles((prev) => ({
      ...prev,
      [travelerId]: {
        ...prev[travelerId],
        [field]: value,
      },
    }));
  }, []);

  const openProfile = useCallback((travelerId) => {
    setActiveProfileId(travelerId);
  }, []);

  const closeProfile = useCallback(() => {
    setActiveProfileId(null);
  }, []);

  // Navigation
  const selectDay = useCallback((dayIndex) => {
    setSelectedDay(dayIndex);
    setExpandedStop(null);
    setHighlightedStop(null);
  }, []);

  const navigateToStop = useCallback((dayIndex, stopIndex) => {
    setActiveTab("itinerary");
    setSelectedDay(dayIndex);
    setExpandedStop(stopIndex);
    setHighlightedStop(stopIndex);
    setTimeout(() => setHighlightedStop(null), 3000);
  }, []);

  // Visited
  const toggleVisited = useCallback((dayIndex, stopIndex) => {
    setVisitedStops((prev) => {
      const dayVisited = prev[dayIndex] || [];
      const isVisited = dayVisited.includes(stopIndex);
      return {
        ...prev,
        [dayIndex]: isVisited
          ? dayVisited.filter((i) => i !== stopIndex)
          : [...dayVisited, stopIndex],
      };
    });
  }, []);

  // Notes
  const saveNote = useCallback((dayIndex, stopIndex, note) => {
    const key = `${dayIndex}-${stopIndex}`;
    setUserNotes((prev) => {
      if (!note) {
        const updated = { ...prev };
        delete updated[key];
        return updated;
      }
      return { ...prev, [key]: note };
    });
  }, []);

  // Filter helper
  const viewTravelerItinerary = useCallback((travelerId) => {
    setFilterTravelerId(travelerId);
    setActiveTab("itinerary");
    const traveler = defaultTravelers.find((t) => t.id === travelerId);
    if (traveler && traveler.presentDays.length > 0) {
      const firstDayIndex = traveler.presentDays[0];
      setSelectedDay(firstDayIndex);
    }
    setActiveProfileId(null);
  }, []);

  const clearFilter = useCallback(() => {
    setFilterTravelerId(null);
  }, []);

  // Computed
  const day = itinerary[selectedDay];
  const dayVisited = visitedStops[selectedDay] || [];
  const activeTraveler = activeProfileId
    ? defaultTravelers.find((t) => t.id === activeProfileId)
    : null;
  const activeProfile = activeProfileId ? profiles[activeProfileId] : null;

  const value = {
    // Travelers
    travelers: defaultTravelers,
    profiles,
    updateProfile,
    activeProfileId,
    activeTraveler,
    activeProfile,
    openProfile,
    closeProfile,
    filterTravelerId,
    viewTravelerItinerary,
    clearFilter,

    // Navigation
    selectedDay,
    selectDay,
    activeTab,
    setActiveTab,
    expandedStop,
    setExpandedStop,
    highlightedStop,
    setHighlightedStop,
    navigateToStop,

    // Day data
    day,
    dayVisited,
    itinerary,

    // Checklist
    checklist,
    setChecklist,

    // Visited
    visitedStops,
    toggleVisited,

    // Notes
    userNotes,
    saveNote,
  };

  return <TripContext.Provider value={value}>{children}</TripContext.Provider>;
}

export function useTrip() {
  const ctx = useContext(TripContext);
  if (!ctx) throw new Error("useTrip must be used within TripProvider");
  return ctx;
}
