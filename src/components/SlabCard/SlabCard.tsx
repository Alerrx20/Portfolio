import { BrandMark } from '../BrandMark';
import { useTranslation } from 'react-i18next';
import { CardShell } from '../card';
import { PORTFOLIO_YEAR } from '../../i18n';
import './SlabCard.css';

function QRMini() {
  const cells: React.ReactNode[] = [];
  for (let i = 0; i < 121; i++) {
    const r = Math.floor(i / 11), c = i % 11;
    const tl = r < 3 && c < 3;
    const tr = r < 3 && c > 7;
    const bl = r > 7 && c < 3;
    if (tl || tr || bl) {
      const ringEdge =
        (r === 0 || r === 2 || c === 0 || c === 2) ||
        (r > 7 && (r === 8 || r === 10)) ||
        (c > 7 && (c === 8 || c === 10));
      const center =
        (tl && r === 1 && c === 1) ||
        (tr && r === 1 && c === 9) ||
        (bl && r === 9 && c === 1);
      cells.push(<i key={i} className={ringEdge || center ? '' : 'off'} />);
    } else {
      const on = ((i * 7 + r * 3 + c * 11) % 7) < 3;
      cells.push(<i key={i} className={on ? '' : 'off'} />);
    }
  }
  return (
    <div className="holo-qr">
      <div className="qr-grid">{cells}</div>
    </div>
  );
}

function Barcode() {
  return (
    <div className="barcode">
      {Array.from({ length: 40 }).map((_, i) => (
        <i key={i} className={i % 5 === 0 ? '' : i % 3 === 0 ? 't' : i % 4 === 0 ? 'x' : ''} />
      ))}
    </div>
  );
}

export function SlabCard() {
  const { t } = useTranslation();

  return (
    <CardShell
      className="slab-stage"
      tiltClassName="slab"
      // Rests slightly turned and faces the pointer (negative strength).
      physics={{ rest: { x: 6, y: -5 }, strength: { x: -5, y: -9 } }}
      outside={<>
        <div className="key-light" />
        <div className="floor-glow" />
      </>}
    >
        <div className="shell" />
        <div className="slab-inner">
          {/* Holo top strip */}
          <div className="holo-strip">
            <div className="holo-info">
              <div className="edition">
                {t('hero.slab.edition', { year: PORTFOLIO_YEAR })}<br />
                {t('hero.slab.series')}
              </div>
              <div className="holo-row-2">
                <span className="serial">77032826</span>
                <span className="mini-logo"><BrandMark size={12} color="#1a1206" /></span>
              </div>
              <Barcode />
            </div>
            <QRMini />
          </div>

          {/* Card body with the collectible card image */}
          <div className="card-body">
            <img
              src="/assets/card-front.png"
              alt={t('hero.cardAlt')}
              className="card-img"
            />
            <div className="card-sheen" />
            <div className="card-foil" />
          </div>
        </div>
    </CardShell>
  );
}
