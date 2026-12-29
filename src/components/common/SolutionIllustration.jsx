import React from 'react';

/**
 * Original SVG fintech illustrations using LockTechX logo palette (Navy, Violet, Cyan)
 */
export default function SolutionIllustration({ variant = 'violet', label = 'Fintech Module' }) {
  const palette =
    variant === 'cyan'
      ? { primary: '#00C4E2', secondary: '#5E2CE8', bg: '#E5FAFD' }
      : variant === 'navy'
      ? { primary: '#161930', secondary: '#00C4E2', bg: '#EEF2F9' }
      : { primary: '#5E2CE8', secondary: '#00C4E2', bg: '#EFEAFF' };

  return (
    <div
      className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-brand-border"
      style={{ backgroundColor: palette.bg }}
      role="img"
      aria-label={label}
    >
      <svg viewBox="0 0 320 160" fill="none" className="h-full w-full" aria-hidden="true">
        <circle cx="54" cy="34" r="46" fill={palette.primary} fillOpacity="0.1" />
        <circle cx="272" cy="130" r="52" fill={palette.secondary} fillOpacity="0.14" />

        {/* Central UI Window */}
        <rect x="60" y="24" width="200" height="112" rx="14" fill="#FFFFFF" stroke="#E4E9F2" strokeWidth="1.5" />
        <rect x="74" y="38" width="66" height="10" rx="5" fill={palette.primary} fillOpacity="0.85" />
        <rect x="74" y="56" width="112" height="7" rx="3.5" fill="#CBD5E1" />
        <rect x="74" y="70" width="90" height="7" rx="3.5" fill="#E2E8F0" />

        {/* Status Blocks */}
        <rect x="74" y="90" width="52" height="32" rx="8" fill={palette.bg} />
        <rect x="134" y="90" width="52" height="32" rx="8" fill="#F7F9FC" stroke="#E4E9F2" />
        <rect x="194" y="90" width="52" height="32" rx="8" fill={palette.secondary} fillOpacity="0.15" />

        {/* Connected Shield Node */}
        <circle cx="232" cy="52" r="18" fill={palette.primary} />
        <path
          d="M232 43L239 46V51.5C239 55.8 236 59.5 232 61C228 59.5 225 55.8 225 51.5V46L232 43Z"
          fill="#FFFFFF"
        />
      </svg>
    </div>
  );
}
