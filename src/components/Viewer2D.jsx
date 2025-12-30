import React, { useEffect, useRef } from "react";

export default function Viewer2D({ params }) {
  const ref = useRef();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const w = canvas.width = canvas.offsetWidth;
    const h = canvas.height = canvas.offsetHeight;

    ctx.clearRect(0, 0, w, h);

    const scale = Math.min(w, h) / (params.outerRadius * 3);
    const cx = w / 2;
    const cy = h / 2;

    // Outer flange
    ctx.beginPath();
    ctx.arc(cx, cy, params.outerRadius * scale, 0, Math.PI * 2);
    ctx.strokeStyle = "#2c3e50";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Inner bore
    if (params.type === "slip-on") {
      ctx.beginPath();
      ctx.arc(cx, cy, params.innerRadius * scale, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Bolt holes
    for (let i = 0; i < params.boltHoles; i++) {
      const a = (2 * Math.PI * i) / params.boltHoles;
      const x = cx + Math.cos(a) * params.pcd * scale / 2;
      const y = cy + Math.sin(a) * params.pcd * scale / 2;

      ctx.beginPath();
      ctx.arc(x, y, params.boltHoleRadius * scale, 0, Math.PI * 2);
      ctx.fillStyle = "#e74c3c";
      ctx.fill();
    }
  }, [params]);

  return <canvas ref={ref} className="canvas" />;
}
