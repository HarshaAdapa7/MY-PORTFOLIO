import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      // Check if hovering over clickable elements
      const target = e.target;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest(".card")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      scale: 1,
      backgroundColor: "transparent",
      border: "2px solid rgba(34, 211, 238, 0.5)",
    },
    hover: {
      x: mousePosition.x - 24,
      y: mousePosition.y - 24,
      scale: 1.5,
      backgroundColor: "rgba(34, 211, 238, 0.1)",
      border: "2px solid rgba(34, 211, 238, 1)",
      boxShadow: "0 0 20px rgba(34, 211, 238, 0.4)",
    },
  };

  // Inline styling for the cursor div to ensure it stays on top
  const cursorStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    pointerEvents: "none",
    zIndex: 9999,
  };

  const dotStyle = {
    position: "fixed",
    top: mousePosition.y - 4,
    left: mousePosition.x - 4,
    width: "8px",
    height: "8px",
    backgroundColor: "#22d3ee",
    borderRadius: "50%",
    pointerEvents: "none",
    zIndex: 10000,
    transition: "transform 0.1s ease",
    transform: isHovered ? "scale(0)" : "scale(1)",
  };

  // Disable custom cursor on touch devices
  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <>
      <motion.div
        style={cursorStyle}
        variants={variants}
        animate={isHovered ? "hover" : "default"}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      />
      <div style={dotStyle} />
    </>
  );
}
