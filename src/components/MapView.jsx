import { MapContainer, TileLayer, Polyline, Marker } from "react-leaflet";
import { useEffect, useRef, useState } from "react";
import { connectSocket } from "../services/socket";
import L from "leaflet";

export default function MapView({ buses, setBuses }) {
  const mapRef = useRef();

  // 🔥 Store history (for polyline)
  const pathsRef = useRef({});

  // 🔥 Store animated positions
  const animatedRef = useRef({});

  useEffect(() => {
    connectSocket((data) => {
      const { busId, lat, lng } = data;
      if (!busId) return;

      // 🔥 Update path history
      if (!pathsRef.current[busId]) {
        pathsRef.current[busId] = [];
      }
      pathsRef.current[busId].push([lat, lng]);

      // 🔥 Smooth animation setup
      if (!animatedRef.current[busId]) {
        animatedRef.current[busId] = { lat, lng };
      }

      const start = animatedRef.current[busId];
      const end = { lat, lng };

      animateBus(busId, start, end);

      // 🔥 Update main state
      setBuses((prev) => ({
        ...prev,
        [busId]: {
          lat,
          lng,
          lastUpdated: Date.now(),
        },
      }));
    });
  }, []);

  // 🚗 Smooth animation
  const animateBus = (busId, start, end) => {
    let progress = 0;

    const step = () => {
      progress += 0.05;

      if (progress >= 1) {
        animatedRef.current[busId] = end;
        return;
      }

      const lat = start.lat + (end.lat - start.lat) * progress;
      const lng = start.lng + (end.lng - start.lng) * progress;

      animatedRef.current[busId] = { lat, lng };

      requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  // 🎯 Auto-fit all buses
  useEffect(() => {
    if (!mapRef.current) return;

    const coords = Object.values(buses).map((b) => [b.lat, b.lng]);

    if (coords.length > 1) {
      mapRef.current.fitBounds(coords, { padding: [50, 50] });
    }
  }, [buses]);

  return (
    <MapContainer
      center={[17.3850, 78.4867]}
      zoom={13}
      className="map"
      whenCreated={(map) => (mapRef.current = map)}
    >
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {/* 🚍 Markers */}
      {Object.keys(buses).map((busId) => {
        const pos = animatedRef.current[busId] || buses[busId];

        return (
          <Marker key={busId} position={[pos.lat, pos.lng]} />
        );
      })}

      {/* 🗺️ Polylines */}
      {Object.keys(pathsRef.current).map((busId) => (
        <Polyline
          key={busId}
          positions={pathsRef.current[busId]}
        />
      ))}
    </MapContainer>
  );
}