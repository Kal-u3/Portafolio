import React from 'react';

export const AvatarChild = ({ gender }: { gender: 'male' | 'female' }) => {
  const isGirl = gender === 'female';
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
      <defs>
        <clipPath id="avatar-clip">
          <circle cx="50" cy="50" r="48" />
        </clipPath>
      </defs>
      
      <circle cx="50" cy="50" r="48" fill="rgba(255,255,255,0.02)" />
      
      <g clipPath="url(#avatar-clip)">
        {isGirl ? (
          <g transform="translate(0, 15)">
            {/* Back Hair */}
            <circle cx="50" cy="35" r="28" fill="#3B2A1E" />
            <circle cx="22" cy="40" r="14" fill="#3B2A1E" />
            <circle cx="78" cy="40" r="14" fill="#3B2A1E" />
            
            {/* Shoulders & Dress */}
            <path d="M 20 85 C 20 55 80 55 80 85 Z" fill="#E27373" />
            <path d="M 20 85 C 30 65 70 65 80 85 Z" fill="#D35F5F" />
            
            {/* Neck */}
            <rect x="42" y="50" width="16" height="20" fill="#E2A676" />
            
            {/* Head */}
            <circle cx="50" cy="38" r="22" fill="#F0C9A8" />
            
            {/* Face details */}
            <circle cx="41" cy="40" r="2.5" fill="#241B1B" />
            <circle cx="59" cy="40" r="2.5" fill="#241B1B" />
            <path d="M 46 48 Q 50 52 54 48" fill="none" stroke="#D35F5F" strokeWidth="2" strokeLinecap="round" />
            <circle cx="37" cy="44" r="5" fill="#E27373" opacity="0.3" />
            <circle cx="63" cy="44" r="5" fill="#E27373" opacity="0.3" />
            
            {/* Bangs */}
            <path d="M 28 36 C 28 8 72 8 72 36 C 65 24 50 20 35 24 Q 30 30 28 36 Z" fill="#241B1B" />
            <path d="M 40 18 Q 50 26 60 18 Q 50 15 40 18 Z" fill="#3B2A1E" />
          </g>
        ) : (
          <g transform="translate(0, 15)">
            {/* Shoulders & Shirt */}
            <path d="M 15 85 C 15 55 85 55 85 85 Z" fill="#4A90E2" />
            <path d="M 30 85 L 50 65 L 70 85 Z" fill="#3A7BC2" />
            
            {/* Neck */}
            <rect x="42" y="50" width="16" height="20" fill="#E2A676" />
            
            {/* Head */}
            <circle cx="50" cy="38" r="22" fill="#F0C9A8" />
            
            {/* Ears */}
            <circle cx="26" cy="40" r="5" fill="#E2A676" />
            <circle cx="74" cy="40" r="5" fill="#E2A676" />
            
            {/* Face details */}
            <circle cx="41" cy="40" r="2.5" fill="#241B1B" />
            <circle cx="59" cy="40" r="2.5" fill="#241B1B" />
            <path d="M 45 49 Q 50 53 55 49" fill="none" stroke="#D35F5F" strokeWidth="2" strokeLinecap="round" />
            <circle cx="37" cy="44" r="4" fill="#E27373" opacity="0.3" />
            <circle cx="63" cy="44" r="4" fill="#E27373" opacity="0.3" />
            
            {/* Bangs / Top Hair */}
            <path d="M 28 35 C 24 8 36 6 50 6 C 64 6 76 8 72 35 C 65 24 55 26 48 20 C 43 25 35 22 28 35 Z" fill="#3B2A1E" />
          </g>
        )}
      </g>
    </svg>
  );
};
