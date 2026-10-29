import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="scroll-progress-indicator"
      style={{
        scaleX,
        transformOrigin: '0%',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        background: 'linear-gradient(90deg, #1e3a8a 0%, #3b82f6 40%, #6fb6ff 80%, #00e5ff 100%)',
        zIndex: 2500,
        pointerEvents: 'none',
        boxShadow: '0 0 14px rgba(111, 182, 255, 0.75), 0 0 4px #00e5ff'
      }}
      aria-hidden="true"
    />
  );
};
