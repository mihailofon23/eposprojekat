import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { SerbiaIncident } from "@/types/incidents";

const riskColors: Record<string, string> = {
  visok: "#ef4444",
  srednji: "#f59e0b",
  nizak: "#22c55e",
};

const iconEmoji: Record<string, string> = {
  požar: "🔥",
  potres: "🌍",
};

const riskLabel: Record<string, string> = { visok: "Visok", srednji: "Srednji", nizak: "Nizak" };

function createIcon(tip: string, rizik: string) {
  const color = riskColors[rizik] || "#1e3a5f";
  const emoji = iconEmoji[tip] || "⚠️";
  return L.divIcon({
    className: "",
    html: `<div style="
      width:32px;height:32px;border-radius:50% 50% 50% 0;
      background:${color};transform:rotate(-45deg);
      border:3px solid white;box-shadow:0 3px 10px rgba(0,0,0,0.3);
      display:flex;align-items:center;justify-content:center;
    "><span style="transform:rotate(45deg);font-size:14px;line-height:1;">${emoji}</span></div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
}

interface MapViewProps {
  incidents: SerbiaIncident[];
  selectedIncident: SerbiaIncident | null;
  onMarkerClick: (incident: SerbiaIncident) => void;
}

const MapView = ({ incidents, selectedIncident, onMarkerClick }: MapViewProps) => {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<L.Marker[]>([]);

  // Initialize map
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current).setView([44.0, 20.9], 7);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);
    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    incidents.forEach((inc) => {
      const marker = L.marker(inc.koordinate, {
        icon: createIcon(inc.tip, inc.nivo_rizika),
      }).addTo(map);

      marker.bindPopup(`
        <div style="padding:8px;min-width:200px;font-family:Inter,sans-serif;">
          <h3 style="font-weight:700;font-size:14px;margin:0 0 4px;">${inc.naziv}</h3>
          <p style="font-size:12px;color:#666;margin:0 0 8px;">${inc.kratak_opis}</p>
          <div style="display:flex;gap:6px;">
            <span style="font-size:11px;padding:2px 8px;border-radius:999px;background:#f1f5f9;">${inc.tip}</span>
            <span style="font-size:11px;padding:2px 8px;border-radius:999px;background:#f1f5f9;">Rizik: ${riskLabel[inc.nivo_rizika]}</span>
          </div>
        </div>
      `);

      marker.on("click", () => onMarkerClick(inc));
      markersRef.current.push(marker);
    });
  }, [incidents, onMarkerClick]);

  // Fly to selected
  useEffect(() => {
    if (selectedIncident && mapRef.current) {
      mapRef.current.flyTo(selectedIncident.koordinate, 10, { duration: 0.8 });
    }
  }, [selectedIncident]);

  return <div ref={containerRef} className="w-full h-full rounded-lg" style={{ minHeight: "400px" }} />;
};

export default MapView;
