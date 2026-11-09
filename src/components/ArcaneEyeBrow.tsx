import React from 'react';

interface ArcaneEyeBrowProps {
  text: string;         // Variable obligatoria para el texto del componente
  glowFactor?: number;  // Controla la intensidad del brillo (por defecto 1.2)
}

export function ArcaneEyeBrow({ text, glowFactor = 1.2 }: ArcaneEyeBrowProps) {
  return (
    <div 
      className="skills-eyebrow-container"
      style={{ '--glow-factor': glowFactor } as React.CSSProperties}
    >
      {/* 1. Destello / Punto Brillante (Sparkle) */}
      <div className="eyebrow-sparkle-wrapper">
        <svg 
          className="eyebrow-sparkle" 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Brillo de destello horizontal (efecto de lente sutil) */}
          <ellipse cx="12" cy="12" rx="10" ry="1.5" fill="url(#lensFlare)" opacity="0.8" />
          
          {/* Estrella de 4 puntas de alta definición */}
          <path 
            d="M12 3C12 7.5 10 12 3 12C10 12 12 16.5 12 21C12 16.5 14 12 21 12C14 12 12 7.5 12 3Z" 
            fill="url(#sparkleGold)" 
          />
          
          {/* Núcleo hiperbrillante blanco */}
          <circle cx="12" cy="12" r="1.5" fill="#FFFFFF" className="sparkle-core" />
          
          <defs>
            <linearGradient id="sparkleGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFECA1" />
              <stop offset="50%" stopColor="#E8B33A" />
              <stop offset="100%" stopColor="#8D6512" />
            </linearGradient>
            <radialGradient id="lensFlare" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFECA1" />
              <stop offset="30%" stopColor="#E8B33A" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
        </svg>
        {/* Halo de luz difusa detrás de la estrella */}
        <div className="sparkle-glow-radial" />
      </div>

      {/* 2. La Raya Dorada de Conexión */}
      <div className="eyebrow-gold-line" />

      {/* 3. El Texto dinámico pasado por variable */}
      <span className="eyebrow-label">{text}</span>

      {/* Bloque CSS Puro encapsulado */}
      <style>{`
        .skills-eyebrow-container {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          user-select: none;
        }

        .eyebrow-sparkle-wrapper {
          position: relative;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .eyebrow-sparkle {
          width: 20px;
          height: 20px;
          z-index: 2;
          filter: drop-shadow(0 0 4px rgba(232, 179, 58, calc(0.6 * var(--glow-factor))));
          animation: sparkle-pulse 3s ease-in-out infinite alternate;
        }

        .sparkle-glow-radial {
          position: absolute;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(232, 179, 58, 0.8) 0%, rgba(232, 179, 58, 0) 70%);
          filter: blur(2px);
          z-index: 1;
          opacity: calc(0.85 * var(--glow-factor));
          animation: bloom-pulse 3s ease-in-out infinite alternate;
        }

        .sparkle-core {
          animation: core-flare 1.5s ease-in-out infinite alternate;
        }

        .eyebrow-gold-line {
          width: 32px;
          height: 1.5px;
          background: linear-gradient(90deg, #e8b33a 0%, #e8b33a 70%, rgba(232, 179, 58, 0.3) 100%);
          border-radius: 1px;
          box-shadow: 0 0 6px rgba(232, 179, 58, calc(0.2 * var(--glow-factor)));
        }

        .eyebrow-label {
          font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
          font-size: 11px;
          font-weight: 700;
          color: #d99e32;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          text-shadow: 0 0 8px rgba(217, 158, 50, calc(0.25 * var(--glow-factor)));
          line-height: 1;
        }

        @keyframes sparkle-pulse {
          0% { transform: scale(0.9) rotate(-5deg); }
          100% { transform: scale(1.1) rotate(10deg); }
        }

        @keyframes bloom-pulse {
          0% { transform: scale(0.85); }
          100% { transform: scale(1.2); }
        }

        @keyframes core-flare {
          0% { r: 1.2px; }
          100% { r: 1.7px; }
        }
      `}</style>
    </div>
  );
}