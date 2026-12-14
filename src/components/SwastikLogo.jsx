import React from 'react';

export default function SwastikLogo({ size = 20, color = '#ffffff' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-label="Swastik Logo"
    >
      {/* Classic symmetrical right-facing Swastik */}
      <path
        d="M12 3.5V20.5M3.5 12H20.5M12 3.5H19.5M20.5 12V19.5M12 20.5H4.5M3.5 12V4.5"
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Four auspicious quadrant dots (bindus) */}
      <circle cx="8" cy="8" r="1.25" fill={color} />
      <circle cx="16" cy="8" r="1.25" fill={color} />
      <circle cx="16" cy="16" r="1.25" fill={color} />
      <circle cx="8" cy="16" r="1.25" fill={color} />
    </svg>
  );
}
