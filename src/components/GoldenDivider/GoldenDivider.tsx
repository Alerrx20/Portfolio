import './GoldenDivider.css';

export function GoldenDivider() {
  return (
    <div className="golden-divider">
      <div className="golden-divider__container">
        <div className="golden-divider__line-left" />
        <div className="golden-divider__line-right" />
        <div className="golden-divider__diamond">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30">
            <defs>
              <linearGradient id="gd-diamond-fill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffd700" stopOpacity={0.15} />
                <stop offset="50%" stopColor="#fff8dc" stopOpacity={0.08} />
                <stop offset="100%" stopColor="#daa520" stopOpacity={0.15} />
              </linearGradient>
            </defs>
            <g transform="translate(15, 15) rotate(45)">
              <rect x="-8" y="-8" width="16" height="16"
                    stroke="#ffd700" strokeWidth="1.5"
                    fill="url(#gd-diamond-fill)" />
              <path d="M -8,3 L -3,3 L -3,-8" stroke="#daa520" strokeWidth="0.8" fill="none" />
              <path d="M 8,-3 L 3,-3 L 3,8" stroke="#daa520" strokeWidth="0.8" fill="none" />
              <circle cx="0" cy="0" r="1.5" fill="#fff8dc" opacity="0.8" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}