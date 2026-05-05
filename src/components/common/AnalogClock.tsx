'use client';

import { useState, useEffect } from 'react';

export default function AnalogClock() {
  const [mounted, setMounted] = useState(false);
  const [rotation, setRotation] = useState({ hour: 0, minute: 0, second: 0 });

  useEffect(() => {
    setMounted(true);
    const updateClock = () => {
      const now = new Date();
      const eatTime = new Date(now.toLocaleString('en-US', { timeZone: 'Africa/Addis_Ababa' }));
      const seconds = eatTime.getSeconds();
      const minutes = eatTime.getMinutes();
      const hours = eatTime.getHours() % 12;

      setRotation({
        second: seconds * 6,
        minute: minutes * 6 + seconds * 0.1,
        hour: hours * 30 + minutes * 0.5,
      });
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return <div className="w-24 h-24 md:w-32 md:h-32" />; // Placeholder

  return (
    <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-emerald-600/30 bg-card/50 backdrop-blur-sm shadow-xl flex items-center justify-center">
      {/* Clock Face Dots */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-emerald-600/20 rounded-full"
          style={{
            transform: `rotate(${i * 30}deg) translateY(-42%)`,
            height: i % 3 === 0 ? '4px' : '2px',
            width: i % 3 === 0 ? '4px' : '2px',
            top: '50%',
            left: '50%',
            marginTop: '-1px',
            marginLeft: '-1px',
            transformOrigin: '50% 50%',
            translate: `0 -${i % 3 === 0 ? '44' : '42'}px`
          }}
        />
      ))}

      {/* Hour Hand */}
      <div
        className="absolute w-1.5 h-10 bg-emerald-700 rounded-full origin-bottom"
        style={{
          transform: `rotate(${rotation.hour}deg)`,
          bottom: '50%',
          transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      />

      {/* Minute Hand */}
      <div
        className="absolute w-1 h-14 bg-emerald-500 rounded-full origin-bottom"
        style={{
          transform: `rotate(${rotation.minute}deg)`,
          bottom: '50%',
          transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      />

      {/* Second Hand */}
      <div
        className="absolute w-0.5 h-16 bg-red-500/80 rounded-full origin-bottom"
        style={{
          transform: `rotate(${rotation.second}deg)`,
          bottom: '50%',
          transition: 'transform 0.1s linear',
        }}
      />

      {/* Center Pin */}
      <div className="absolute w-3 h-3 bg-emerald-900 rounded-full border-2 border-white dark:border-black z-10" />
    </div>
  );
}
