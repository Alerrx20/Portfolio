import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BrandMark } from '../BrandMark';
import { LanguageSwitch } from '../LanguageSwitch/LanguageSwitch';
import './TopBar.css';

const NAV_ITEMS = ['HOME', 'WORK', 'PROCESS', 'CONTACT'] as const;

// Item ids stay stable; only the visible label is translated.
const NAV_LABELS = {
  HOME: 'nav.home',
  WORK: 'nav.work',
  PROCESS: 'nav.process',
  CONTACT: 'nav.contact',
} as const;

interface TopBarProps {
  active: string;
  onNav: (item: string) => void;
}

export function TopBar({ active, onNav }: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const activeItemRef = useRef<HTMLSpanElement>(null);
  
  // Coordenadas para la cápsula de fondo deslizante
  const [indicatorCoords, setIndicatorCoords] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0
  });

  // Efecto para calcular y deslizar el fondo dorado de forma ultra fluida
  useEffect(() => {
    const updateIndicator = () => {
      const activeEl = activeItemRef.current;
      const containerEl = containerRef.current;
      
      if (activeEl && containerEl) {
        const activeRect = activeEl.getBoundingClientRect();
        const containerRect = containerEl.getBoundingClientRect();
        
        setIndicatorCoords({
          left: activeRect.left - containerRect.left,
          width: activeRect.width,
          opacity: 1
        });
      } else {
        setIndicatorCoords(prev => ({ ...prev, opacity: 0 }));
      }
    };

    // Pequeño retardo para asegurar que el DOM y las fuentes estén listas
    const timer = setTimeout(updateIndicator, 50);
    window.addEventListener('resize', updateIndicator);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateIndicator);
    };
  }, [active]);

  return (
    <>
      <header className="topbar">
        {/* Bloque Izquierdo: Logotipo */}
        <div className="brand-block">
          <span className="brand-mark">
            <BrandMark />
          </span>
          <div className="brand-text">
            <div className="l1">ALEJANDRO REAL</div>
            <div className="l2">{t('topbar.role')}</div>
          </div>
        </div>

        {/* Bloque Central: Navegación de Alta Gama */}
        <nav className="nav-center" ref={containerRef}>
          {/* Indicador Deslizante Físico */}
          <div 
            className="nav-sliding-indicator"
            style={{
              transform: `translateX(${indicatorCoords.left}px)`,
              width: `${indicatorCoords.width}px`,
              opacity: indicatorCoords.opacity,
            }}
          >
            <div className="nav-sliding-glow" />
          </div>

          {NAV_ITEMS.map(item => {
            const isActive = active === item;
            return (
              <span
                key={item}
                ref={isActive ? activeItemRef : null}
                className={`nav-item-wrapper${isActive ? ' is-active' : ''}`}
                onClick={() => {
                  onNav(item);
                  setMobileMenuOpen(false);
                }}
              >
                {/* Borde exterior sutil */}
                <span className="nav-item-border" />
                
                {/* Botón de texto */}
                <span className={`nav-item${isActive ? ' active' : ''}`}>
                  {t(NAV_LABELS[item])}
                </span>
                
                {/* Efectos de Iluminación individual al pasar el cursor */}
                <span className="nav-glow-line" />
                <span className="nav-flare" />
                <span className="nav-ambient-glow" />
              </span>
            );
          })}
        </nav>

        {/* Bloque Derecho: Estado de Disponibilidad & Botón de Acción */}
        <div className="nav-right">
          <LanguageSwitch className="nav-lang" />

          <span className="status">
            <span className="dot-wrapper">
              <span className="dot-pulse" />
              <span className="dot" />
            </span>
            <span className="status-text">{t('topbar.openToWork')}</span>
          </span>
          
          {/* Botón CTA con efecto Shimmer (Brillo metálico) */}
          <span className="nav-cta-wrapper group">
            <span className="nav-cta-border" />
            <button className="nav-cta">
              {t('topbar.hireMe')}
              <span className="arrow-icon">↗</span>
              <span className="cta-shimmer" />
            </button>
            <span className="nav-cta-glow-line" />
            <span className="nav-cta-flare" />
          </span>

          {/* Botón de Menú Móvil (Hamburguesa) */}
          <button 
            className={`mobile-menu-btn ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={t('topbar.openMenu')}
          >
            <span className="hamburger-line line-top" />
            <span className="hamburger-line line-mid" />
            <span className="hamburger-line line-bot" />
          </button>
        </div>
      </header>

      {/* Menú Lateral Desplegable para Móviles */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-overlay" onClick={() => setMobileMenuOpen(false)} />
        <div className="mobile-drawer-content">
          <div className="drawer-header">
            <span className="brand-mark"><BrandMark /></span>
            <span className="drawer-title">{t('topbar.menu')}</span>
          </div>
          <div className="drawer-divider" />
          <nav className="mobile-nav-links">
            {NAV_ITEMS.map((item, index) => (
              <button
                key={item}
                onClick={() => {
                  onNav(item);
                  setMobileMenuOpen(false);
                }}
                className={`mobile-nav-item ${active === item ? 'active' : ''}`}
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <span className="item-number">0{index + 1}.</span>
                <span className="item-label">{t(NAV_LABELS[item])}</span>
                {active === item && <span className="active-dot" />}
              </button>
            ))}
          </nav>
          
          <div className="drawer-footer">
            <span className="status">
              <span className="dot-wrapper">
                <span className="dot-pulse" />
                <span className="dot" />
              </span>
              <span>{t('topbar.availableForProjects')}</span>
            </span>
            <LanguageSwitch />
          </div>
        </div>
      </div>
    </>
  );
}
