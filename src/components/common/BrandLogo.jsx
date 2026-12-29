import React from 'react';
import { BRAND_NAME, BRAND_TAGLINE } from '../../config/brand';

export default function BrandLogo({ showTagline = false, lightText = false, size = 'md' }) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';
  const splitIndex = BRAND_NAME.toLowerCase().endsWith('x') ? BRAND_NAME.length - 1 : BRAND_NAME.length;
  const baseName = BRAND_NAME.slice(0, splitIndex);
  const tailChar = BRAND_NAME.slice(splitIndex);

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0 drop-shadow-sm`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lt-violet" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6D2CF5" />
            <stop offset="100%" stopColor="#461CC2" />
          </linearGradient>
          <linearGradient id="lt-cyan" x1="58" y1="6" x2="6" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00DAF0" />
            <stop offset="100%" stopColor="#009CC2" />
          </linearGradient>
        </defs>
        {/* Top-left to bottom-right Violet diagonal */}
        <path
          d="M8 10C8 8.343 9.343 7 11 7H21.5L56 53.5C56.8 54.6 56.02 57 54.6 57H43.5L8 10Z"
          fill="url(#lt-violet)"
        />
        {/* Top-right to bottom-left Cyan diagonal */}
        <path
          d="M43.5 7H54.5C56 7 56.8 8.8 55.8 10.1L21.5 57H10.5C9 57 8.1 55.3 9.1 54L43.5 7Z"
          fill="url(#lt-cyan)"
        />
        {/* Circuit traces on Cyan diagonal */}
        <path
          d="M41 21L47 13M45 25L50 18.5"
          stroke="#FFFFFF"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <circle cx="48" cy="12" r="2.2" fill="#FFFFFF" />
        <circle cx="51" cy="17.5" r="2.2" fill="#FFFFFF" />
        <path
          d="M22 43L16 51M18 39L13 45.5"
          stroke="#FFFFFF"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <circle cx="15" cy="52" r="2.2" fill="#FFFFFF" />
        <circle cx="12" cy="46.5" r="2.2" fill="#FFFFFF" />
        {/* Center Padlock */}
        <path
          d="M32 21.5C29.239 21.5 27 23.739 27 26.5V29.5H37V26.5C37 23.739 34.761 21.5 32 21.5ZM24.2 29.5V26.5C24.2 22.192 27.692 18.7 32 18.7C36.308 18.7 39.8 22.192 39.8 26.5V29.5H41C42.105 29.5 43 30.395 43 31.5V41.5C43 43.4 39.5 45.5 32 45.5C24.5 45.5 21 43.4 21 41.5V31.5C21 30.395 21.895 29.5 23 29.5H24.2Z"
          fill="#FFFFFF"
        />
        <circle cx="32" cy="36.2" r="2.1" fill="#161930" />
        <rect x="31.1" y="36.8" width="1.8" height="3.8" rx="0.9" fill="#161930" />
      </svg>

      <div className="leading-none">
        <div className={`font-heading font-extrabold tracking-tight ${textSize}`}>
          <span className={lightText ? 'text-white' : 'text-brand-navy'}>{baseName}</span>
          {tailChar && <span className="text-gradient">{tailChar}</span>}
        </div>
        {showTagline && (
          <div
            className={`mt-1 text-[10px] font-semibold tracking-wider uppercase ${
              lightText ? 'text-slate-300' : 'text-brand-muted'
            }`}
          >
            {BRAND_TAGLINE}
          </div>
        )}
      </div>
    </div>
  );
}
