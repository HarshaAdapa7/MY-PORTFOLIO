import { useEffect, useRef } from "react";

export default function CanvasBackground3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse tracking for 3D parallax
    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      radius: 180,
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initNodes();
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    // 3D Neural Nodes Construction
    const nodeCount = Math.min(80, Math.floor((width * height) / 18000));
    let nodes = [];

    class Node3D {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = (Math.random() - 0.5) * width * 1.5;
        this.y = (Math.random() - 0.5) * height * 1.5;
        this.z = Math.random() * 800 + 100; // Depth
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.vz = (Math.random() - 0.5) * 0.8;
        this.radius = Math.random() * 2 + 1.5;
        // Cyan & Purple AI palette
        this.color = Math.random() > 0.4 ? "34, 211, 238" : "168, 85, 247";
        this.pulse = Math.random() * Math.PI * 2;
        this.pulseSpeed = 0.02 + Math.random() * 0.03;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.z += this.vz;
        this.pulse += this.pulseSpeed;

        // Wrap around boundaries
        const maxBoundX = (width * 1.5) / 2;
        const maxBoundY = (height * 1.5) / 2;

        if (Math.abs(this.x) > maxBoundX) this.vx *= -1;
        if (Math.abs(this.y) > maxBoundY) this.vy *= -1;
        if (this.z < 50 || this.z > 900) this.vz *= -1;
      }

      project() {
        // Perspective projection
        const fov = 400;
        const scale = fov / (fov + this.z);

        // Smooth mouse lerp
        mouse.x += (mouse.targetX - mouse.x) * 0.05;
        mouse.y += (mouse.targetY - mouse.y) * 0.05;

        const offsetX = (mouse.x - width / 2) * (this.z / 1000);
        const offsetY = (mouse.y - height / 2) * (this.z / 1000);

        const px = (this.x - offsetX) * scale + width / 2;
        const py = (this.y - offsetY) * scale + height / 2;

        return { px, py, scale, opacity: Math.min(1, Math.max(0.15, scale)) };
      }
    }

    const initNodes = () => {
      nodes = [];
      for (let i = 0; i < nodeCount; i++) {
        nodes.push(new Node3D());
      }
    };

    initNodes();

    // Render Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const projectedNodes = nodes.map((node) => {
        node.update();
        return { node, proj: node.project() };
      });

      // Draw Connections (Neural Graph Edges)
      const maxDistance = 140;

      for (let i = 0; i < projectedNodes.length; i++) {
        for (let j = i + 1; j < projectedNodes.length; j++) {
          const { proj: p1, node: n1 } = projectedNodes[i];
          const { proj: p2, node: n2 } = projectedNodes[j];

          const dx = p1.px - p2.px;
          const dy = p1.py - p2.py;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.25 * Math.min(p1.opacity, p2.opacity);
            ctx.beginPath();
            ctx.moveTo(p1.px, p1.py);
            ctx.lineTo(p2.px, p2.py);
            ctx.strokeStyle = `rgba(${n1.color}, ${alpha})`;
            ctx.lineWidth = Math.min(p1.scale, p2.scale) * 1.2;
            ctx.stroke();
          }
        }
      }

      // Draw Glowing Nodes
      projectedNodes.forEach(({ node, proj }) => {
        const { px, py, scale, opacity } = proj;
        const currentRadius = (node.radius + Math.sin(node.pulse) * 0.8) * scale * 1.5;

        // Radial glow gradient
        const gradient = ctx.createRadialGradient(
          px,
          py,
          0,
          px,
          py,
          currentRadius * 4
        );
        gradient.addColorStop(0, `rgba(${node.color}, ${opacity})`);
        gradient.addColorStop(0.4, `rgba(${node.color}, ${opacity * 0.4})`);
        gradient.addColorStop(1, `rgba(${node.color}, 0)`);

        ctx.beginPath();
        ctx.arc(px, py, currentRadius * 4, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, currentRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.9})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 0,
        opacity: 0.7,
      }}
    />
  );
}
