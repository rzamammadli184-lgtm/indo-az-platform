import React from 'react';

export default function ParticleAura({ className = "" }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Deep radial light source (Light: airy sage-mint glow, Dark: deep emerald glow) */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-emerald-300/25 dark:bg-[#124236]/35 rounded-full blur-[120px] animate-pulse-subtle"></div>
      <div className="absolute -bottom-20 right-1/4 w-[500px] h-[400px] bg-teal-200/30 dark:bg-[#0A3026]/40 rounded-full blur-[100px]"></div>

      {/* Bokeh Stardust Points */}
      <div className="absolute top-16 left-[15%] w-1.5 h-1.5 rounded-full bg-[#007052]/30 dark:bg-[#5ECDAF]/40 blur-[0.5px] animate-float-slow"></div>
      <div className="absolute top-36 left-[30%] w-2.5 h-2.5 rounded-full bg-[#E88560]/25 dark:bg-white/20 blur-[1px] animate-float-reverse"></div>
      <div className="absolute top-24 right-[25%] w-2 h-2 rounded-full bg-[#007052]/25 dark:bg-[#5ECDAF]/30 blur-[0.5px] animate-float-slow"></div>
      <div className="absolute top-1/2 left-[8%] w-1.5 h-1.5 rounded-full bg-emerald-700/20 dark:bg-white/25 animate-float-slow"></div>
      <div className="absolute top-2/3 right-[15%] w-2 h-2 rounded-full bg-[#007052]/30 dark:bg-[#5ECDAF]/35 blur-[0.5px] animate-float-reverse"></div>
      <div className="absolute bottom-20 left-[45%] w-2 h-2 rounded-full bg-[#E88560]/20 dark:bg-white/15 animate-float-slow"></div>
      <div className="absolute bottom-32 right-[35%] w-1.5 h-1.5 rounded-full bg-[#007052]/20 dark:bg-[#5ECDAF]/25 animate-float-reverse"></div>
    </div>
  );
}
