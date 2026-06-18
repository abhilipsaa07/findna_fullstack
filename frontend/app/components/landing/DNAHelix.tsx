"use client";
import { useEffect, useRef } from "react";

export default function DNAHelix() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 200;
    canvas.height = 500;

    let animFrame: number;
    let t = 0;

    const nodes = 18;
    const labels = ["Risk: 35", "Savings: 72", "Impulse: 45", "Stress: 28"];
    let labelIdx = 0;

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const amplitude = 55;
      const spacing = canvas.height / (nodes - 1);

      // Draw connecting lines
      for (let i = 0; i < nodes - 1; i++) {
        const y1 = i * spacing;
        const y2 = (i + 1) * spacing;
        const phase1 = (i / nodes) * Math.PI * 4 + t;
        const phase2 = ((i + 1) / nodes) * Math.PI * 4 + t;
        const x1a = cx + Math.sin(phase1) * amplitude;
        const x2a = cx + Math.sin(phase2) * amplitude;
        const x1b = cx - Math.sin(phase1) * amplitude;
        const x2b = cx - Math.sin(phase2) * amplitude;

        // Strand A
        const gradA = ctx.createLinearGradient(x1a, y1, x2a, y2);
        gradA.addColorStop(0, "rgba(78,242,194,0.7)");
        gradA.addColorStop(1, "rgba(0,212,255,0.5)");
        ctx.strokeStyle = gradA;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x1a, y1);
        ctx.lineTo(x2a, y2);
        ctx.stroke();

        // Strand B
        ctx.strokeStyle = "rgba(78,242,194,0.35)";
        ctx.beginPath();
        ctx.moveTo(x1b, y1);
        ctx.lineTo(x2b, y2);
        ctx.stroke();

        // Cross rungs every 3 nodes
        if (i % 3 === 0) {
          ctx.strokeStyle = "rgba(78,242,194,0.2)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x1a, y1);
          ctx.lineTo(x1b, y1);
          ctx.stroke();
        }
      }

      // Draw nodes
      for (let i = 0; i < nodes; i++) {
        const y = i * spacing;
        const phase = (i / nodes) * Math.PI * 4 + t;
        const xa = cx + Math.sin(phase) * amplitude;
        const xb = cx - Math.sin(phase) * amplitude;

        [xa, xb].forEach((x, si) => {
          const glowColor = si === 0 ? "rgba(78,242,194,0.5)" : "rgba(0,212,255,0.35)";
          ctx.shadowBlur = 12;
          ctx.shadowColor = glowColor;

          ctx.beginPath();
          ctx.arc(x, y, 5, 0, Math.PI * 2);
          ctx.fillStyle = si === 0 ? "#4EF2C2" : "#00d4ff";
          ctx.fill();

          ctx.shadowBlur = 0;
          ctx.beginPath();
          ctx.arc(x, y, 8, 0, Math.PI * 2);
          ctx.fillStyle = glowColor;
          ctx.fill();
        });
      }

      // Floating label
      const labelY = ((Math.sin(t * 0.5) + 1) / 2) * (canvas.height - 60) + 30;
      const labelX = cx + 70;
      ctx.fillStyle = "rgba(7,20,36,0.85)";
      ctx.beginPath();
      ctx.roundRect(labelX - 5, labelY - 12, 100, 26, 6);
      ctx.fill();
      ctx.strokeStyle = "rgba(78,242,194,0.4)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = "#4EF2C2";
      ctx.font = "11px Inter, sans-serif";
      ctx.fillText(`◆ ${labels[labelIdx % labels.length]}`, labelX, labelY + 4);

      t += 0.015;
      if (t % (Math.PI * 2) < 0.02) labelIdx++;

      animFrame = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(animFrame);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="float-animation"
      style={{ opacity: 0.9 }}
    />
  );
}
