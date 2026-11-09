interface LogoProps { size?: number; }

export function LogoJava({ size = 52 }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52" fill="none">
      <path d="M20 36s-2.5 1.5 1.8 2c5.3.6 8-.4 13.8-2.2 0 0 1.5.9 3.6 1.7C30 41 10.4 40.2 20 36z" fill="#EA2D2E"/>
      <path d="M18 32.5s-2.8 2 1.5 2.4c5.6.6 10-.4 13.5-1.5 0 0 1 .8 2.6 1.4C25 38 6 37 18 32.5z" fill="#EA2D2E"/>
      <path d="M29.5 23.5c2.5 2.8-0.6 5.4-.6 5.4s6.4-3.3 3.4-7.4c-2.8-3.8-4.9-5.7 6.6-12.2 0 0-18 4.5-9.4 14.2z" fill="#EA2D2E"/>
      <path d="M39.8 38.8s1.8 1.5-2 2.7c-7.2 2.2-30 2.8-36.4 0-2.3-1 2-2.4 3.4-2.7.7-.2 1-.2 1-.2-1.2-.8-7.8 1.7-3.3 2.4 12.8 2.1 43.5-1 37.3-2.2z" fill="#EA2D2E"/>
      <path d="M21 27.5s-5.7 1.4-2 1.8c1.6.2 4.8.2 7.8-.1 2.4-.2 4.9-.7 4.9-.7s-.9.4-1.5.7c-6.2 1.6-18.2 1-14.8-.7 2.8-1.4 5.6-1 5.6-1z" fill="#EA2D2E"/>
      <path d="M37 33.7c6.3-3.3 3.4-6.4 1.3-6-.5.1-.8.2-.8.2s.2-.4.6-.5c4.5-1.6 8 4.7-1.3 7.2 0 0 .1-.1.2-.9z" fill="#EA2D2E"/>
      <path d="M31.5 4s3.3 3.3-3.1 8.4C23 17 27.3 19.8 28.4 23c-3.2-2.9-5.6-5.4-4-7.8 2.4-3.5 9-5.3 7.1-11.2z" fill="#EA2D2E"/>
      <path d="M22.4 48.2c6 .4 15.2-.2 15.4-3 0 0-.4 1.1-4.9 1.9-5.1.9-11.4.8-15.1.2 0 0 .8.6 4.6.9z" fill="#EA2D2E"/>
    </svg>
  );
}

export function LogoSpringBoot({ size = 52 }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52" fill="none">
      <circle cx="26" cy="26" r="22" fill="#6DB33F"/>
      <path d="M26 44C15 44 6 36.5 6 26S15 8 26 8c7 0 13.2 3.4 17 8.7" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <path d="M14 26C14 19.4 19.4 14 26 14s12 5.4 12 12c0 4.8-2.8 9-7 11.1" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <circle cx="32" cy="20" r="3.5" fill="white"/>
    </svg>
  );
}

export function LogoAngular({ size = 52 }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52" fill="none">
      <polygon points="26,3 48,11 44,40 26,49 8,40 4,11" fill="#DD0031"/>
      <polygon points="26,3 26,49 8,40 4,11" fill="#C3002F"/>
      <polygon points="26,8 36,34 31.5,34 29,27 23,27 20.5,34 16,34 26,8" fill="white"/>
      <rect x="24" y="27" width="4" height="4" fill="#DD0031"/>
    </svg>
  );
}

export function LogoTypeScript({ size = 52 }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52" fill="none">
      <rect x="3" y="3" width="46" height="46" rx="4" fill="#3178C6"/>
      <path d="M23.5 26.5H17v-3.5h17v3.5H27.5V40H23.5V26.5z" fill="white"/>
      <path d="M31 37.5c1 .6 2.2 1 3.6 1 1.5 0 2.3-.6 2.3-1.6 0-.9-.5-1.4-2.5-2-3.2-1.1-4.4-2.5-4.4-4.5 0-2.6 2-4.4 5.3-4.4 1.5 0 2.9.3 3.8.8l-.7 3c-.7-.4-1.8-.7-2.9-.7-1.2 0-1.9.5-1.9 1.4 0 .8.6 1.2 2.7 2 3 1.1 4.2 2.6 4.2 4.6 0 2.8-2 4.6-5.7 4.6-1.7 0-3.3-.4-4.3-1l.5-3.2z" fill="white"/>
    </svg>
  );
}

export function LogoMicroservices({ size = 52 }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52" fill="none">
      {/* Central hub */}
      <circle cx="26" cy="26" r="6" fill="#FF6600" opacity="0.9"/>
      {/* Nodes */}
      <circle cx="26" cy="8" r="4" fill="#FF8800"/>
      <circle cx="42" cy="18" r="4" fill="#FF8800"/>
      <circle cx="42" cy="36" r="4" fill="#FF8800"/>
      <circle cx="26" cy="44" r="4" fill="#FF8800"/>
      <circle cx="10" cy="36" r="4" fill="#FF8800"/>
      <circle cx="10" cy="18" r="4" fill="#FF8800"/>
      {/* Connections */}
      <line x1="26" y1="20" x2="26" y2="12" stroke="#FF6600" strokeWidth="1.5" strokeDasharray="2,2"/>
      <line x1="32" y1="23" x2="38" y2="20" stroke="#FF6600" strokeWidth="1.5" strokeDasharray="2,2"/>
      <line x1="32" y1="29" x2="38" y2="32" stroke="#FF6600" strokeWidth="1.5" strokeDasharray="2,2"/>
      <line x1="26" y1="32" x2="26" y2="40" stroke="#FF6600" strokeWidth="1.5" strokeDasharray="2,2"/>
      <line x1="20" y1="29" x2="14" y2="32" stroke="#FF6600" strokeWidth="1.5" strokeDasharray="2,2"/>
      <line x1="20" y1="23" x2="14" y2="20" stroke="#FF6600" strokeWidth="1.5" strokeDasharray="2,2"/>
      {/* Rabbit ear */}
      <path d="M22 5 Q22 1 26 2 Q28 1 28 5" stroke="#FF6600" strokeWidth="1.5" fill="none"/>
    </svg>
  );
}

export function LogoDockerJenkins({ size = 52 }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52" fill="none">
      {/* Docker whale */}
      <path d="M8 28 Q8 20 16 20 L36 20 Q44 20 44 28 Q44 36 36 38 Q32 40 26 39 Q16 40 12 36 Q8 34 8 28z" fill="#2496ED"/>
      {/* Whale eye */}
      <circle cx="37" cy="30" r="2" fill="white"/>
      {/* Containers on whale */}
      <rect x="13" y="13" width="7" height="6" rx="1" fill="white" opacity="0.9"/>
      <rect x="22" y="13" width="7" height="6" rx="1" fill="white" opacity="0.9"/>
      <rect x="31" y="13" width="7" height="6" rx="1" fill="white" opacity="0.9"/>
      <rect x="17" y="7" width="7" height="6" rx="1" fill="white" opacity="0.7"/>
      <rect x="26" y="7" width="7" height="6" rx="1" fill="white" opacity="0.7"/>
      {/* Water */}
      <path d="M8 38 Q14 36 20 38 Q26 40 32 38 Q38 36 44 38" stroke="#1a6fa8" strokeWidth="2" fill="none"/>
    </svg>
  );
}

export function LogoAWS({ size = 52 }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52" fill="none">
      <path d="M16 28 L10 44 M16 28 L22 44 M13 38 L19 38" stroke="#FF9900" strokeWidth="3" strokeLinecap="round"/>
      <path d="M24 44 L24 28 M24 28 Q24 24 28 24 Q32 24 32 28 L32 44" stroke="#FF9900" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <path d="M36 44 L36 28 L44 28 M36 36 L43 36 M36 44 L44 44" stroke="#FF9900" strokeWidth="3" strokeLinecap="round"/>
      {/* Cloud arc */}
      <path d="M8 18 Q8 8 20 8 Q24 4 32 8 Q42 8 44 18" stroke="#FF9900" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M5 20 Q6 14 12 14 Q12 10 18 10" stroke="#FF9900" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5"/>
    </svg>
  );
}

export function LogoArgoCD({ size = 52 }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52" fill="none">
      {/* Octopus body */}
      <ellipse cx="26" cy="22" rx="12" ry="10" fill="#EF7B4D"/>
      {/* Face */}
      <circle cx="22" cy="21" r="2.5" fill="white"/>
      <circle cx="30" cy="21" r="2.5" fill="white"/>
      <circle cx="22.8" cy="21.5" r="1.2" fill="#1a0a05"/>
      <circle cx="30.8" cy="21.5" r="1.2" fill="#1a0a05"/>
      {/* Tentacles */}
      <path d="M14 28 Q10 32 12 38 Q14 42 16 38 Q18 34 16 30" fill="#EF7B4D"/>
      <path d="M19 30 Q17 36 18 42 Q20 46 22 42 Q22 38 21 32" fill="#EF7B4D"/>
      <path d="M26 31 Q26 37 26 43 Q27 47 29 43 Q29 39 28 33" fill="#EF7B4D"/>
      <path d="M32 30 Q34 36 34 42 Q36 46 38 42 Q38 38 36 32" fill="#EF7B4D"/>
      <path d="M37 28 Q42 32 40 38 Q38 42 36 38 Q34 34 36 30" fill="#EF7B4D"/>
      {/* Helm circle */}
      <circle cx="26" cy="14" r="5" stroke="white" strokeWidth="2" fill="none"/>
      <circle cx="26" cy="14" r="1.5" fill="white"/>
      <line x1="26" y1="9" x2="26" y2="11" stroke="white" strokeWidth="1.5"/>
      <line x1="26" y1="17" x2="26" y2="19" stroke="white" strokeWidth="1.5"/>
      <line x1="21" y1="14" x2="23" y2="14" stroke="white" strokeWidth="1.5"/>
      <line x1="29" y1="14" x2="31" y2="14" stroke="white" strokeWidth="1.5"/>
    </svg>
  );
}

export function LogoMicrofrontends({ size = 52 }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52" fill="none">
      {/* Top module */}
      <rect x="18" y="4" width="16" height="12" rx="2" fill="#7B4DFF" opacity="0.9"/>
      <rect x="20" y="6" width="5" height="2" rx="1" fill="white" opacity="0.8"/>
      <rect x="20" y="10" width="10" height="1.5" rx="0.75" fill="white" opacity="0.5"/>
      {/* Bottom left */}
      <rect x="4" y="22" width="16" height="12" rx="2" fill="#5B3DCC" opacity="0.9"/>
      <rect x="6" y="24" width="5" height="2" rx="1" fill="white" opacity="0.8"/>
      <rect x="6" y="28" width="10" height="1.5" rx="0.75" fill="white" opacity="0.5"/>
      {/* Bottom right */}
      <rect x="32" y="22" width="16" height="12" rx="2" fill="#9B6DFF" opacity="0.9"/>
      <rect x="34" y="24" width="5" height="2" rx="1" fill="white" opacity="0.8"/>
      <rect x="34" y="28" width="10" height="1.5" rx="0.75" fill="white" opacity="0.5"/>
      {/* Bottom center */}
      <rect x="18" y="38" width="16" height="10" rx="2" fill="#7B4DFF" opacity="0.7"/>
      {/* Connecting lines */}
      <line x1="26" y1="16" x2="12" y2="22" stroke="#7B4DFF" strokeWidth="1.5" strokeDasharray="2,2"/>
      <line x1="26" y1="16" x2="40" y2="22" stroke="#7B4DFF" strokeWidth="1.5" strokeDasharray="2,2"/>
      <line x1="26" y1="16" x2="26" y2="22" stroke="#7B4DFF" strokeWidth="1.5" opacity="0.4"/>
      <line x1="12" y1="34" x2="26" y2="38" stroke="#7B4DFF" strokeWidth="1.5" strokeDasharray="2,2"/>
      <line x1="40" y1="34" x2="26" y2="38" stroke="#7B4DFF" strokeWidth="1.5" strokeDasharray="2,2"/>
    </svg>
  );
}

export function LogoGrafana({ size = 52 }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52" fill="none">
      {/* Outer ring */}
      <circle cx="26" cy="26" r="20" stroke="#F46800" strokeWidth="2.5" fill="none"/>
      {/* Gauge arc */}
      <path d="M10 34 A18 18 0 1 1 42 34" stroke="#F46800" strokeWidth="4" strokeLinecap="round" fill="none"/>
      {/* Tick marks */}
      <line x1="26" y1="8" x2="26" y2="12" stroke="#F46800" strokeWidth="2"/>
      <line x1="39" y1="14" x2="36.5" y2="17" stroke="#F46800" strokeWidth="2"/>
      <line x1="44" y1="26" x2="40" y2="26" stroke="#F46800" strokeWidth="2"/>
      <line x1="13" y1="14" x2="15.5" y2="17" stroke="#F46800" strokeWidth="2"/>
      <line x1="8" y1="26" x2="12" y2="26" stroke="#F46800" strokeWidth="2"/>
      {/* Needle */}
      <line x1="26" y1="26" x2="36" y2="14" stroke="#FFB347" strokeWidth="2.5" strokeLinecap="round"/>
      {/* Center dot */}
      <circle cx="26" cy="26" r="3.5" fill="#F46800"/>
      {/* Chart bars at bottom */}
      <rect x="15" y="36" width="3" height="6" rx="1" fill="#F46800" opacity="0.6"/>
      <rect x="20" y="33" width="3" height="9" rx="1" fill="#F46800" opacity="0.8"/>
      <rect x="25" y="30" width="3" height="12" rx="1" fill="#F46800"/>
      <rect x="30" y="32" width="3" height="10" rx="1" fill="#F46800" opacity="0.8"/>
      <rect x="35" y="35" width="3" height="7" rx="1" fill="#F46800" opacity="0.6"/>
    </svg>
  );
}

export function LogoPostgres({ size = 52 }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 52 52" fill="none">
      {/* Elephant head */}
      <ellipse cx="26" cy="24" rx="14" ry="13" fill="#336791"/>
      {/* Left ear */}
      <ellipse cx="12" cy="20" rx="5" ry="7" fill="#336791"/>
      <ellipse cx="12" cy="20" rx="3" ry="5" fill="#264d6d"/>
      {/* Right side tusk area */}
      <ellipse cx="38" cy="22" rx="4" ry="6" fill="#336791"/>
      {/* Eye left */}
      <circle cx="20" cy="20" r="2.5" fill="white"/>
      <circle cx="20.7" cy="20.5" r="1.3" fill="#1a3a55"/>
      {/* Eye right */}
      <circle cx="31" cy="20" r="2.5" fill="white"/>
      <circle cx="31.7" cy="20.5" r="1.3" fill="#1a3a55"/>
      {/* Nose/trunk */}
      <path d="M26 33 Q24 38 26 44 Q28 48 30 44 Q30 40 28 35" fill="#336791"/>
      {/* Tusk */}
      <path d="M34 30 Q40 34 38 40" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      {/* Head tuft */}
      <path d="M18 12 Q22 6 26 10 Q28 4 33 8" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

export function getTechLogo(id: string, size = 52) {
  switch (id) {
    case 'java':            return <LogoJava size={size} />;
    case 'spring-boot':    return <LogoSpringBoot size={size} />;
    case 'angular':        return <LogoAngular size={size} />;
    case 'typescript':     return <LogoTypeScript size={size} />;
    case 'microservices':  return <LogoMicroservices size={size} />;
    case 'docker-jenkins': return <LogoDockerJenkins size={size} />;
    case 'aws':            return <LogoAWS size={size} />;
    case 'argocd':         return <LogoArgoCD size={size} />;
    case 'microfrontends': return <LogoMicrofrontends size={size} />;
    case 'grafana':        return <LogoGrafana size={size} />;
    case 'postgresql':     return <LogoPostgres size={size} />;
    default:               return null;
  }
}
