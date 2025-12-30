import React, { useState } from "react";
import Viewer2D from "./components/Viewer2D";
import Viewer3D from "./components/Viewer3D";
import Sidebar from "./components/Sidebar";
import "./App.css";

export default function App() {
  const [view, setView] = useState("2d");

  const [params, setParams] = useState({
    type: "slip-on",
    outerRadius: 12,
    innerRadius: 6,
    thickness: 2,
    boltHoles: 8,
    boltHoleRadius: 0.6,
    pcd: 9
  });

  return (
    <div className="app">
      <header className="header">
        <h2>Flange Design Visualizer</h2>
        <div className="view-toggle">
          <button onClick={() => setView("2d")} className={view==="2d"?"active":""}>2D</button>
          <button onClick={() => setView("3d")} className={view==="3d"?"active":""}>3D</button>
        </div>
      </header>

      <div className="layout">
        <Sidebar params={params} setParams={setParams} />
        {view === "2d" ? <Viewer2D params={params} /> : <Viewer3D params={params} />}
      </div>
    </div>
  );
}
