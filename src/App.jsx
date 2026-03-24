import { useState } from "react";
import Sidebar from "./components/Sidebar";
import MapView from "./components/MapView";
import "./App.css";

export default function App() {

  const [buses, setBuses] = useState({});
  const [selectedBus, setSelectedBus] = useState(null);

  return (
    <div className="app">
      <Sidebar buses={buses} setSelectedBus={setSelectedBus} />
      <MapView
        buses={buses}
        setBuses={setBuses}
        selectedBus={selectedBus}
      />
    </div>
  );
}