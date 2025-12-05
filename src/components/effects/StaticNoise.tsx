import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

export function StaticNoise() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isActive, setIsActive] = useState(false);

  // Random static bursts
  useEffect(() => {
    const triggerStatic = () => {
      const delay = Math.random() * 20000 + 10000;
      setTimeout(() => {
        setIsActive(true);
        setTimeout(() => setIsActive(false), 200 + Math.random() * 300);
        triggerStatic();
      }, delay);
    };
    triggerStatic();
  }, []);

  // Draw static noise
  useEffect(() => {
    if (!isActive || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let animationId: number;

    const drawNoise = () => {
      const imageData = ctx.createImageData(canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        const value = Math.random() * 255;
        data[i] = value;     // R
        data[i + 1] = value; // G
        data[i + 2] = value; // B
        data[i + 3] = 50;    // A (semi-transparent)
      }

      ctx.putImageData(imageData, 0, 0);
      
      if (isActive) {
        animationId = requestAnimationFrame(drawNoise);
      }
    };

    drawNoise();

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [isActive]);

  return (
    <>
      {isActive && (
        <motion.canvas
          ref={canvasRef}
          className="pointer-events-none fixed inset-0 z-[100]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          exit={{ opacity: 0 }}
        />
      )}
      
      {/* Scanlines overlay - always visible */}
      <div 
        className="pointer-events-none fixed inset-0 z-[99] opacity-[0.03]"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)',
        }}
      />
    </>
  );
}
