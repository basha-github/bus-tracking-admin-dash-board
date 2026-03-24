import { useMemo } from "react";

export default function Sidebar({ buses, setSelectedBus }) {

  const now = Date.now();

  const { online, offline } = useMemo(() => {
    let online = 0;
    let offline = 0;

    Object.values(buses).forEach((bus) => {
      if (now - bus.lastUpdated < 100000) {
        online++;
      } else {
        offline++;
      }
    });

    return { online, offline };
  }, [buses]);

  return (
    <div className="sidebar">
      <h2>🚌 Admin Panel</h2>

      {/* 📊 Stats */}
      <div className="stats">
        <p>🟢 Online: {online}</p>
        <p>🔴 Offline: {offline}</p>
        <p>🚍 Total: {Object.keys(buses).length}</p>
      </div>

      {/* 🔍 Bus List */}
      <div className="bus-list">
        {Object.keys(buses).map((busId) => (
          <div
            key={busId}
            className="bus-item"
            onClick={() => setSelectedBus(busId)}
          >
            🚍 {busId}
          </div>
        ))}
      </div>
    </div>
  );
}