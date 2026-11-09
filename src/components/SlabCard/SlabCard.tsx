import { useRef, useEffect } from 'react';
import { BrandMark } from '../BrandMark';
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
  const stageRef = useRef<HTMLDivElement>(null);
  const slabRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const slab = slabRef.current;
    if (!stage || !slab) return;

    let rafId: number;
    const target = { rx: 6, ry: -5 };
    const cur = { rx: 6, ry: -5 };

    const tick = () => {
      cur.rx += (target.rx - cur.rx) * 0.12;
      cur.ry += (target.ry - cur.ry) * 0.12;
      slab.style.transform = `rotateX(${cur.rx}deg) rotateY(${cur.ry}deg)`;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const onMove = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      target.ry = -nx * 18 - 2;
      target.rx = ny * 10 + 4;
      const sheen = slab.querySelector<HTMLElement>('.card-sheen');
      if (sheen) sheen.style.setProperty('--sheen-x', `${nx * 60}%`);
    };
    const onLeave = () => { target.rx = 6; target.ry = -5; };

    stage.addEventListener('mousemove', onMove);
    stage.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(rafId);
      stage.removeEventListener('mousemove', onMove);
      stage.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div className="slab-stage" ref={stageRef}>
      <div className="key-light" />
      <div className="floor-glow" />
      <div className="slab" ref={slabRef}>
        <div className="shell" />
        <div className="slab-inner">
          {/* Holo top strip */}
          <div className="holo-strip">
            <div className="holo-info">
              <div className="edition">
                2025 CREATOR EDITION<br />
                PORTFOLIO MASTER 1/1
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
              alt="Visionary Architect — Creator Edition 1/1"
              className="card-img"
            />
            <div className="card-sheen" />
            <div className="card-foil" />
          </div>
        </div>
      </div>
    </div>
  );
}
