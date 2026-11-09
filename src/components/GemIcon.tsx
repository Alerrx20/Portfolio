import React from 'react';

type GemColor = 'gold' | 'purple' | 'blue';

interface GemIconProps extends React.SVGProps<SVGSVGElement> {
  color?: GemColor;
  size?: number;
}

const GemIcon: React.FC<GemIconProps> = ({ color = 'gold', size = 100, ...props }) => {
  const palettes: Record<GemColor, {
    light: string[];
    dark: string[];
    stroke: string;
    border: string;
    innerBorder: string;
    line: string;
  }> = {
    gold: {
      light: ['#fffbdf', '#ffa600'],
      dark: ['#d48200', '#4a2300'],
      stroke: '#ffa600',
      border: '#ffd984',
      innerBorder: '#b0741a',
      line: '#fff5cc'
    },
    purple: {
      light: ['#f3d5ff', '#b134ff'],
      dark: ['#700bb3', '#2a004a'],
      stroke: '#bd53ff',
      border: '#e2b3ff',
      innerBorder: '#7923b3',
      line: '#f9f0ff'
    },
    blue: {
      light: ['#d2f1ff', '#0099ff'],
      dark: ['#005db3', '#001d4a'],
      stroke: '#26a6ff',
      border: '#9fddff',
      innerBorder: '#135ca3',
      line: '#eaf7ff'
    }
  };

  const current = palettes[color];

  return (
    <svg 
      xmlns="http://w3.org" 
      viewBox="0 0 100 100" 
      width={size} 
      height={size} 
      {...props}
    >
      <defs>
        <style>{`
          @keyframes shineSweep {
            0% { transform: translate(-30px, -30px); }
            30% { transform: translate(30px, 30px); }
            100% { transform: translate(30px, 30px); }
          }
          @keyframes borderPulse {
            0% { opacity: 0.4; stroke-width: 2.5px; }
            50% { opacity: 0.8; stroke-width: 4px; }
            100% { opacity: 0.4; stroke-width: 2.5px; }
          }
          .shine-beam-${color} { animation: shineSweep 4s infinite ease-in-out; }
          .moving-glow-${color} { animation: borderPulse 3s infinite ease-in-out; }
        `}</style>
        
        <filter id={`blur-${color}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
        
        <clipPath id={`clip-${color}`}>
          <polygon points="0,-11 10,0 0,11 -10,0" />
        </clipPath>
        
        <linearGradient id={`grad-${color}-lt`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={current.light[0]} />
          <stop offset="100%" stopColor={current.light[1]} />
        </linearGradient>
        <linearGradient id={`grad-${color}-dk`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={current.dark[0]} />
          <stop offset="100%" stopColor={current.dark[1]} />
        </linearGradient>
        <linearGradient id={`shine-grad-${color}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g transform="translate(50, 50)">
        <path className={`moving-glow-${color}`} d="M 0,-24 L 24,0 L 0,24 L -24,0 Z" fill="none" stroke={current.stroke} filter={`url(#blur-${color})`} />
        <path d="M 0,-24 L 24,0 L 0,24 L -24,0 Z" fill="none" stroke={current.border} strokeWidth="1.5" />
        <path d="M 0,-21 L 21,0 L 0,21 L -21,0 Z" fill="none" stroke={current.innerBorder} strokeWidth="1" />
        
        <g>
          <polygon points="0,0 10,0 0,-11" fill={`url(#grad-${color}-lt)`} />
          <polygon points="0,0 -10,0 0,-11" fill={`url(#grad-${color}-lt)`} opacity="0.9" />
          <polygon points="0,0 10,0 0,11" fill={`url(#grad-${color}-dk)`} />
          <polygon points="0,0 -10,0 0,11" fill={`url(#grad-${color}-dk)`} opacity="0.8" />
          <line x1="-10" y1="0" x2="10" y2="0" stroke={current.line} strokeWidth="0.7" opacity="0.5" />
        </g>
        
        <g clipPath={`url(#clip-${color})`}>
          <rect className={`shine-beam-${color}`} x="-20" y="-20" width="10" height="40" fill={`url(#shine-grad-${color})`} transform="rotate(25)" />
        </g>
      </g>
    </svg>
  );
};

export default GemIcon;