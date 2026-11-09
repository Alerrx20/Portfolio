import './AnimatedTitle.css';

const LINES: Array<Array<{ t: string; iri: boolean }>> = [
  [{ t: 'Crafting', iri: false }, { t: 'scalable', iri: false }],
  [{ t: 'digital', iri: true }, { t: 'experiences,', iri: true }],
  [{ t: 'frame', iri: false }, { t: 'by', iri: false }, { t: 'frame.', iri: false }],
];

export function AnimatedTitle() {
  let idx = 0;
  return (
    <h1 className="hero-title">
      {LINES.map((line, li) => (
        <span className="line" key={li}>
          {line.map((w, wi) => {
            const delay = idx * 90;
            idx++;
            return (
              <>
                <span
                  key={wi}
                  className={`word${w.iri ? ' iri' : ''}`}
                  style={{ animationDelay: `${delay}ms` }}
                >
                  {w.t}
                </span>
                {wi < line.length - 1 && ' '}
              </>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
