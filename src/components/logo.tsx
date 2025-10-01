import React from 'react';

interface LogoProps {
  variant?: 'full' | 'icon' | 'wordmark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  theme?: 'light' | 'dark';
}

export function Logo({ variant = 'full', size = 'md', className = '', theme = 'light' }: LogoProps) {
  const sizeClasses = {
    sm: 'h-6',
    md: 'h-8',
    lg: 'h-12',
    xl: 'h-16'
  };

  const textSizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-3xl',
    xl: 'text-4xl'
  };

  const iconColor = theme === 'light' ? '#FF5722' : '#FF5722';
  const textColor = theme === 'light' ? '#2C2C2C' : '#FDFDFD';

  const ScooterIcon = () => (
    <svg 
      className={sizeClasses[size]} 
      viewBox="0 0 40 40" 
      fill="none"
      style={{ color: iconColor }}
    >
      {/* Lightning bolt integrated with scooter design */}
      <path
        d="M8 32C10.2091 32 12 30.2091 12 28C12 25.7909 10.2091 24 8 24C5.79086 24 4 25.7909 4 28C4 30.2091 5.79086 32 8 32Z"
        fill="currentColor"
      />
      <path
        d="M32 32C34.2091 32 36 30.2091 36 28C36 25.7909 34.2091 24 32 24C29.7909 24 28 25.7909 28 28C28 30.2091 29.7909 32 32 32Z"
        fill="currentColor"
      />
      {/* Scooter body with lightning bolt */}
      <path
        d="M12 28H28M15 28V18H25L22 12H18M20 8L16 16H20L18 20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Motion lines */}
      <path
        d="M2 20L6 20M4 16L8 16M6 24L10 24"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );

  const QHMonogram = () => (
    <svg 
      className={sizeClasses[size]} 
      viewBox="0 0 40 40" 
      fill="none"
      style={{ color: iconColor }}
    >
      <defs>
        <linearGradient id="qh-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF5722" />
          <stop offset="100%" stopColor="#03A9F4" />
        </linearGradient>
      </defs>
      {/* Q */}
      <path
        d="M8 12C8 8.68629 10.6863 6 14 6C17.3137 6 20 8.68629 20 12V20C20 23.3137 17.3137 26 14 26C10.6863 26 8 23.3137 8 20V12Z"
        fill="url(#qh-gradient)"
      />
      <path
        d="M16 22L20 26"
        stroke="url(#qh-gradient)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* H */}
      <path
        d="M24 6V26M32 6V26M24 16H32"
        stroke="url(#qh-gradient)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Motion effect */}
      <circle cx="20" cy="20" r="18" stroke="url(#qh-gradient)" strokeWidth="1" fill="none" opacity="0.2" />
    </svg>
  );

  if (variant === 'icon') {
    return (
      <div className={`inline-flex items-center ${className}`}>
        <ScooterIcon />
      </div>
    );
  }

  if (variant === 'wordmark') {
    return (
      <div className={`inline-flex items-center ${className}`}>
        <span 
          className={`font-display ${textSizeClasses[size]} tracking-tight`}
          style={{ color: textColor }}
        >
          QuickHood
        </span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <ScooterIcon />
      <span 
        className={`font-display ${textSizeClasses[size]} tracking-tight`}
        style={{ color: textColor }}
      >
        QuickHood
      </span>
    </div>
  );
}

// Favicon component for different sizes
export function FaviconIcon({ size = 32 }: { size?: number }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 32 32" 
      fill="none"
    >
      <defs>
        <linearGradient id="favicon-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF5722" />
          <stop offset="100%" stopColor="#03A9F4" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="6" fill="url(#favicon-gradient)" />
      <path
        d="M8 8C8 6.89543 8.89543 6 10 6C11.1046 6 12 6.89543 12 8V16C12 17.1046 11.1046 18 10 18C8.89543 18 8 17.1046 8 16V8Z"
        fill="white"
      />
      <path
        d="M10 14L12 16"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M16 6V18M22 6V18M16 12H22"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Scooter wheels */}
      <circle cx="8" cy="24" r="3" fill="white" />
      <circle cx="24" cy="24" r="3" fill="white" />
      {/* Scooter body */}
      <path
        d="M11 24H21M14 24V20H20"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}