import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import itinerary from "../data/itinerary";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

function getAccentColor() {
  const style = getComputedStyle(document.documentElement);
  return style.getPropertyValue("--accent").trim() || "#2b5797";
}

const createIcon = (color, isActive, isLight) =>
  new L.DivIcon({
    className: "custom-marker",
    html: `<div style="background:${color};width:${isActive ? 32 : 22}px;height:${isActive ? 32 : 22}px;border-radius:50%;border:2px solid ${isLight ? `rgba(0,0,0,${isActive ? 0.3 : 0.15})` : `rgba(255,255,255,${isActive ? 0.9 : 0.4})`};box-shadow:0 0 ${isActive ? 20 : 8}px ${color}80${isActive ? `, 0 0 40px ${color}40` : ""};display:flex;align-items:center;justify-content:center;transition:all 0.4s cubic-bezier(0.16, 1, 0.3, 1);${isActive ? "animation:breathe 4s ease-in-out infinite;" : ""}">
      <div style="width:${isActive ? 10 : 6}px;height:${isActive ? 10 : 6}px;background:white;border-radius:50%;"></div>
    </div>`,
    iconSize: [isActive ? 32 : 22, isActive ? 32 : 22],
    iconAnchor: [isActive ? 16 : 11, isActive ? 16 : 11],
    popupAnchor: [0, isActive ? -16 : -11],
  });

function MapFlyTo({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 1.2 });
  }, [center, zoom, map]);
  return null;
}

function FlyToStop({ coords }) {
  const map = useMap();
  useEffect(() => {
    if (coords) {
      map.flyTo(coords, 15, { duration: 0.8 });
    }
  }, [coords, map]);
  return null;
}

export default function TripMap({ selectedDay, highlightedStop, onStopClick, theme }) {
  const day = itinerary[selectedDay];
  const stops = day.stops.filter((s) => s.coords);
  const center =
    day.city.includes("Paris") && !day.city.includes("London")
      ? [48.8566, 2.3522]
      : day.city.includes("\u2192")
      ? [50.0, 1.0]
      : [51.5074, -0.1278];
  const zoom = day.city.includes("\u2192") ? 6 : 12;

  const flyToCoords = highlightedStop !== null && stops[highlightedStop]
    ? stops[highlightedStop].coords
    : null;

  const accent = getAccentColor();
  const isLight = theme === "light";
  const tileUrl = isLight
    ? "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
    : "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";

  return (
    <MapContainer center={center} zoom={zoom} className="w-full h-full" scrollWheelZoom={true} style={{ minHeight: "300px" }}>
      <TileLayer
        key={theme}
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        url={tileUrl}
      />
      <MapFlyTo center={center} zoom={zoom} />
      {flyToCoords && <FlyToStop coords={flyToCoords} />}
      {stops.map((stop, i) => (
        <Marker
          key={i}
          position={stop.coords}
          icon={createIcon(accent, highlightedStop === i, isLight)}
          eventHandlers={{
            click: () => onStopClick(i),
          }}
        >
          <Popup>
            <div style={{ minWidth: "200px", fontFamily: "var(--font-body)", color: "var(--text-primary)" }}>
              <strong style={{ fontSize: "0.9rem", fontFamily: "var(--font-display)" }}>{stop.name}</strong>
              <br />
              <span style={{ color: "var(--text-secondary)", fontSize: "0.8rem" }}>{stop.time}</span>
              {stop.mustSee && (
                <span style={{ marginLeft: "6px", fontSize: "0.65rem", background: "rgba(250,204,21,0.15)", color: "#facc15", padding: "1px 6px", borderRadius: "8px" }}>Must-See</span>
              )}
              {stop.tip && (
                <p style={{ marginTop: "6px", fontSize: "0.75rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                  {stop.tip.slice(0, 120)}...
                </p>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
