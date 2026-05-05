'use client';

import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export default function LiveClock() {
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    setMounted(true);
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Africa/Addis_Ababa',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      const ethiopianTime = new Intl.DateTimeFormat('en-US', options).format(now);
      setTime(ethiopianTime);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted || !time) return <div className="w-32 h-8" />; // Placeholder

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-600/10 border border-emerald-600/20 text-emerald-600 dark:text-emerald-400 font-mono text-sm font-bold shadow-inner">
      <Clock className="w-4 h-4 animate-pulse" />
      <span>{time}</span>
      <span className="text-[10px] opacity-60 ml-1">EAT</span>
    </div>
  );
}
