import React from 'react'

const symbols: Record<string, React.ReactNode> = {
  'circle-cross': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <circle cx="24" cy="24" r="14" stroke="currentColor" fill="none" strokeWidth="1.2"/>
      <line x1="24" y1="10" x2="24" y2="38" stroke="currentColor" strokeWidth="1"/>
      <line x1="10" y1="24" x2="38" y2="24" stroke="currentColor" strokeWidth="1"/>
    </svg>
  ),
  'lemniscate': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <path d="M12 24 C12 14 20 14 24 24 C28 14 36 14 36 24 C36 34 28 34 24 24 C20 34 12 34 12 24" stroke="currentColor" fill="none" strokeWidth="1.5"/>
    </svg>
  ),
  'crescent-moon': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <path d="M28 8 C16 8 16 40 28 40 C24 40 20 32 20 24 C20 16 24 8 28 8" stroke="currentColor" fill="none" strokeWidth="1.5"/>
    </svg>
  ),
  'venus': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <circle cx="24" cy="18" r="10" stroke="currentColor" fill="none" strokeWidth="1.2"/>
      <line x1="24" y1="28" x2="24" y2="42" stroke="currentColor" strokeWidth="1.2"/>
      <line x1="18" y1="36" x2="30" y2="36" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  ),
  'ram-horns': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <path d="M8 32 C8 16 16 12 24 12 C32 12 40 16 40 32" stroke="currentColor" fill="none" strokeWidth="1.5"/>
      <line x1="24" y1="12" x2="24" y2="6" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  ),
  'triple-crown': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <line x1="16" y1="16" x2="16" y2="8" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="24" y1="16" x2="24" y2="4" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="32" y1="16" x2="32" y2="8" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M12 16 L36 16 L32 36 L16 36 Z" stroke="currentColor" fill="none" strokeWidth="1.2"/>
    </svg>
  ),
  'six-pointed-star': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <path d="M24 6 L30 20 L44 20 L32 30 L38 44 L24 34 L10 44 L16 30 L4 20 L18 20 Z" stroke="currentColor" fill="none" strokeWidth="1.2"/>
    </svg>
  ),
  'star-crown': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <path d="M24 4 L28 18 L42 18 L30 26 L34 40 L24 30 L14 40 L18 26 L6 18 L20 18 Z" stroke="currentColor" fill="none" strokeWidth="1.2"/>
    </svg>
  ),
  'lantern-star': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <rect x="16" y="8" width="16" height="28" rx="2" stroke="currentColor" fill="none" strokeWidth="1.2"/>
      <path d="M18 14 L24 20 L30 14" stroke="currentColor" fill="none" strokeWidth="1"/>
      <circle cx="24" cy="28" r="4" stroke="currentColor" fill="none" strokeWidth="1"/>
      <line x1="24" y1="36" x2="24" y2="42" stroke="currentColor" strokeWidth="1"/>
    </svg>
  ),
  'wheel-spokes': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <circle cx="24" cy="24" r="16" stroke="currentColor" fill="none" strokeWidth="1.2"/>
      <circle cx="24" cy="24" r="6" stroke="currentColor" fill="none" strokeWidth="1"/>
      <line x1="24" y1="8" x2="24" y2="40" stroke="currentColor" strokeWidth="1"/>
      <line x1="8" y1="24" x2="40" y2="24" stroke="currentColor" strokeWidth="1"/>
      <circle cx="6" cy="6" r="2" stroke="currentColor" fill="none" strokeWidth="1"/>
      <circle cx="42" cy="6" r="2" stroke="currentColor" fill="none" strokeWidth="1"/>
      <circle cx="6" cy="42" r="2" stroke="currentColor" fill="none" strokeWidth="1"/>
      <circle cx="42" cy="42" r="2" stroke="currentColor" fill="none" strokeWidth="1"/>
    </svg>
  ),
  'balanced-scales': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <line x1="24" y1="6" x2="24" y2="42" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="8" y1="20" x2="40" y2="20" stroke="currentColor" strokeWidth="1.2"/>
      <line x1="12" y1="20" x2="12" y2="16" stroke="currentColor" strokeWidth="1"/>
      <line x1="36" y1="20" x2="36" y2="16" stroke="currentColor" strokeWidth="1"/>
      <circle cx="24" cy="4" r="3" stroke="currentColor" fill="none" strokeWidth="1"/>
    </svg>
  ),
  'tree-of-life': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <line x1="24" y1="4" x2="24" y2="44" stroke="currentColor" strokeWidth="1.5"/>
      <line x1="16" y1="12" x2="32" y2="12" stroke="currentColor" strokeWidth="1"/>
      <line x1="14" y1="20" x2="34" y2="20" stroke="currentColor" strokeWidth="1"/>
      <line x1="18" y1="28" x2="30" y2="28" stroke="currentColor" strokeWidth="1"/>
      <line x1="12" y1="36" x2="36" y2="36" stroke="currentColor" strokeWidth="1"/>
    </svg>
  ),
  'white-rose': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <circle cx="24" cy="18" r="8" stroke="currentColor" fill="none" strokeWidth="1.2"/>
      <path d="M18 14 C20 10 28 10 30 14 C34 16 34 24 30 26" stroke="currentColor" fill="none" strokeWidth="1"/>
      <line x1="24" y1="26" x2="24" y2="44" stroke="currentColor" strokeWidth="1.2"/>
      <line x1="16" y1="36" x2="32" y2="36" stroke="currentColor" strokeWidth="1"/>
    </svg>
  ),
  'flowing-cups': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <path d="M12 12 Q12 8 16 8 L20 8 Q24 8 24 12 L24 24 Q24 28 20 28 L16 28 Q12 28 12 24 Z" stroke="currentColor" fill="none" strokeWidth="1.2"/>
      <path d="M24 12 Q24 8 28 8 L32 8 Q36 8 36 12 L36 24 Q36 28 32 28 L28 28 Q24 28 24 24 Z" stroke="currentColor" fill="none" strokeWidth="1.2"/>
      <path d="M18 28 Q24 36 30 28" stroke="currentColor" fill="none" strokeWidth="1"/>
      <path d="M20 34 Q24 38 28 34" stroke="currentColor" fill="none" strokeWidth="1"/>
    </svg>
  ),
  'inverted-pentagram': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <path d="M24 8 L28 20 L40 20 L30 28 L34 40 L24 32 L14 40 L18 28 L8 20 L20 20 Z" stroke="currentColor" fill="none" strokeWidth="1.5"/>
      <circle cx="16" cy="42" r="2" stroke="currentColor" fill="none" strokeWidth="1"/>
      <circle cx="32" cy="42" r="2" stroke="currentColor" fill="none" strokeWidth="1"/>
    </svg>
  ),
  'lightning-tower': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <path d="M18 10 L30 10 L28 6 L20 6 Z" stroke="currentColor" fill="none" strokeWidth="1"/>
      <rect x="18" y="10" width="12" height="28" stroke="currentColor" fill="none" strokeWidth="1.5"/>
      <path d="M26 2 L22 14 L28 14 L24 26" stroke="currentColor" fill="none" strokeWidth="1.5"/>
      <circle cx="14" cy="34" r="2" stroke="currentColor" fill="none" strokeWidth="1"/>
      <circle cx="34" cy="34" r="2" stroke="currentColor" fill="none" strokeWidth="1"/>
    </svg>
  ),
  'eight-pointed-star': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <path d="M24 4 L28 18 L42 18 L30 26 L34 40 L24 30 L14 40 L18 26 L6 18 L20 18 Z" stroke="currentColor" fill="none" strokeWidth="1.2"/>
      <path d="M18 36 Q24 32 30 36" stroke="currentColor" fill="none" strokeWidth="1"/>
      <path d="M20 40 Q24 36 28 40" stroke="currentColor" fill="none" strokeWidth="1"/>
    </svg>
  ),
  'crescent-towers': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <path d="M30 8 C18 8 18 28 30 28 C26 28 22 20 22 14 C22 8 26 8 30 8" stroke="currentColor" fill="none" strokeWidth="1.5"/>
      <path d="M12 32 L16 28 L20 32" stroke="currentColor" fill="none" strokeWidth="1"/>
      <path d="M28 32 L32 28 L36 32" stroke="currentColor" fill="none" strokeWidth="1"/>
      <path d="M22 38 Q26 34 30 38" stroke="currentColor" fill="none" strokeWidth="1"/>
    </svg>
  ),
  'radiant-sun': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <circle cx="24" cy="16" r="7" stroke="currentColor" fill="none" strokeWidth="1.5"/>
      <line x1="24" y1="6" x2="24" y2="2" stroke="currentColor" strokeWidth="1"/>
      <line x1="24" y1="26" x2="24" y2="30" stroke="currentColor" strokeWidth="1"/>
      <line x1="14" y1="16" x2="10" y2="16" stroke="currentColor" strokeWidth="1"/>
      <line x1="34" y1="16" x2="38" y2="16" stroke="currentColor" strokeWidth="1"/>
      <line x1="16" y1="8" x2="13" y2="5" stroke="currentColor" strokeWidth="1"/>
      <line x1="32" y1="8" x2="35" y2="5" stroke="currentColor" strokeWidth="1"/>
      <line x1="16" y1="24" x2="13" y2="27" stroke="currentColor" strokeWidth="1"/>
      <line x1="32" y1="24" x2="35" y2="27" stroke="currentColor" strokeWidth="1"/>
      <circle cx="24" cy="38" r="3" stroke="currentColor" fill="none" strokeWidth="1"/>
    </svg>
  ),
  'angel-trumpet': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <path d="M18 8 L24 4 L30 8" stroke="currentColor" fill="none" strokeWidth="1"/>
      <path d="M24 8 L24 16" stroke="currentColor" strokeWidth="1"/>
      <path d="M14 16 Q24 12 34 16" stroke="currentColor" fill="none" strokeWidth="1"/>
      <path d="M12 20 Q8 24 12 28" stroke="currentColor" fill="none" strokeWidth="1"/>
      <rect x="18" y="32" width="4" height="6" stroke="currentColor" fill="none" strokeWidth="1"/>
      <rect x="26" y="32" width="4" height="6" stroke="currentColor" fill="none" strokeWidth="1"/>
    </svg>
  ),
  'laurel-wreath': (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <circle cx="24" cy="24" r="16" stroke="currentColor" fill="none" strokeWidth="1.2" strokeDasharray="3 2"/>
      <path d="M24 16 Q28 20 24 24 Q20 28 24 32 Q28 28 24 24" stroke="currentColor" fill="none" strokeWidth="1.5"/>
      <circle cx="10" cy="10" r="2" stroke="currentColor" fill="none" strokeWidth="1"/>
      <circle cx="38" cy="10" r="2" stroke="currentColor" fill="none" strokeWidth="1"/>
      <circle cx="10" cy="38" r="2" stroke="currentColor" fill="none" strokeWidth="1"/>
      <circle cx="38" cy="38" r="2" stroke="currentColor" fill="none" strokeWidth="1"/>
    </svg>
  ),
}

export default function GeometricSymbol({ symbol, className = '' }: { symbol: string; className?: string }) {
  const content = symbols[symbol] || symbols['circle-cross']

  return (
    <div className={`flex items-center justify-center text-gold/60 ${className}`}>
      {content}
    </div>
  )
}
