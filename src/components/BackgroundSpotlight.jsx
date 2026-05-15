import { useState, useEffect } from 'react';
import { motion, useSpring } from 'framer-motion';

const BackgroundSpotlight = () => {
  const mouseX = useSpring(0, { stiffness: 300, damping: 30 });
  const mouseY = useSpring(0, { stiffness: 300, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{
        x: mouseX,
        y: mouseY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      className="fixed top-0 left-0 w-[600px] h-[600px] bg-accent-blue/10 rounded-full blur-[120px] pointer-events-none -z-10"
    />
  );
};

export default BackgroundSpotlight;
