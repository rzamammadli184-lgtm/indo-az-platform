import React from 'react';

// Unified Brand Icon Badge with authentic frosted glassmorphic styling
export function IconBadge({ 
  icon: Icon, 
  tone = "green", // "green" | "coral" | "mint" | "neutral" | "glassEmerald"
  size = "md",   // "sm" | "md" | "lg"
  className = "" 
}) {
  const sizeMap = {
    sm: "w-8 h-8 rounded-xl",
    md: "w-11 h-11 rounded-2xl",
    lg: "w-14 h-14 rounded-2xl",
    xl: "w-16 h-16 rounded-3xl",
  };

  const iconSizeMap = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
    xl: "w-7 h-7",
  };

  const toneMap = {
    green: "bg-emerald-900/10 border-emerald-800/15 text-indo-green",
    coral: "bg-indo-coral/15 border-indo-coral/25 text-indo-coralDark",
    mint: "bg-indo-mint/20 border-indo-mint/30 text-indo-dark",
    neutral: "bg-gray-100/80 border-gray-200/70 text-gray-700",
    white: "bg-emerald-900/10 border-emerald-800/15 text-indo-green dark:bg-white/15 dark:border-white/25 dark:text-white backdrop-blur-md",
    glassEmerald: "bg-emerald-900/10 border-emerald-800/15 text-indo-green dark:bg-[#18483D]/90 dark:border-[#5ECDAF]/30 dark:text-[#5ECDAF] shadow-sm backdrop-blur-md",
  };

  return (
    <div 
      className={`${sizeMap[size] || sizeMap.md} ${toneMap[tone] || toneMap.green} border backdrop-blur-md flex items-center justify-center shrink-0 shadow-sm transition-transform duration-200 ${className}`}
    >
      {Icon && <Icon className={iconSizeMap[size] || iconSizeMap.md} strokeWidth={1.8} />}
    </div>
  );
}

export function InstagramIcon({ className = "w-4 h-4" }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function GoogleIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.65v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.14z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.26v3.15C3.25 21.36 7.33 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.26C.46 8.17 0 9.97 0 12s.46 3.83 1.26 5.42l4.02-3.15z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.25 2.64 1.26 6.58l4.02 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
      />
    </svg>
  );
}
