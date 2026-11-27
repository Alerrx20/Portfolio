import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import './AnimatedTitle.css';

/** The middle line gets the iridescent gradient. */
const IRIDESCENT_LINE = 1;

export function AnimatedTitle() {
  const { t, i18n } = useTranslation();
  const lines = t('hero.titleLines', { returnObjects: true });
  let idx = 0;

  return (
    // key: replay the word-by-word entrance when the language changes
    <h1 className="hero-title" key={i18n.language}>
      {lines.map((line, li) => {
        const words = line.split(' ');
        return (
          <span className="line" key={li}>
            {words.map((word, wi) => {
              const delay = idx * 90;
              idx++;
              return (
                <Fragment key={wi}>
                  <span
                    className={`word${li === IRIDESCENT_LINE ? ' iri' : ''}`}
                    style={{ animationDelay: `${delay}ms` }}
                  >
                    {word}
                  </span>
                  {wi < words.length - 1 && ' '}
                </Fragment>
              );
            })}
          </span>
        );
      })}
    </h1>
  );
}
