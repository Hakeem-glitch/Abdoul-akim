import {useEffect, useState} from 'react';
import {CareerItem, ProjectVisual} from '../data/portfolioData';
import {Language, UI_COPY} from '../data/translations';

interface DossierModalProps {
  item: CareerItem | null;
  lang: Language;
  onClose: () => void;
}

export function DossierModal({item, lang, onClose}: DossierModalProps) {
  const [zoomedVisual, setZoomedVisual] = useState<ProjectVisual | null>(null);
  const t = UI_COPY[lang].modal;

  useEffect(() => {
    setZoomedVisual(null);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (zoomedVisual) {
          setZoomedVisual(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, zoomedVisual, onClose]);

  if (!item) return null;

  return (
    <div
      className="dossier-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
      onClick={onClose}
    >
      <div className="dossier-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="dossier-close"
          onClick={onClose}
          aria-label={t.closeDossierAria}
        >
          ✕
        </button>

        <div className="dossier-header">
          <div className="lgw">
            {item.logo ? (
              <img
                className={item.logo.whiteBackground ? 'w' : undefined}
                alt={item.logo.alt}
                src={item.logo.src}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            ) : (
              <span className="ini">{item.initials}</span>
            )}
          </div>
          <div className="dossier-meta">
            <small>{item.period}</small>
            <h3 id="dossier-title">{item.organization}</h3>
            <em>{item.role}</em>
          </div>
        </div>

        <p className="dossier-summary">{item.description}</p>
        <p className="dossier-anecdote">{item.anecdote}</p>

        <div className="dossier-deliverables">
          <h4>{t.deliverablesTitle}</h4>
          <ul>
            {item.deliverables.map((entry) => (
              <li key={entry}>· {entry}</li>
            ))}
          </ul>
        </div>

        {item.link && (
          <p className="dossier-external">
            <a
              href={item.link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.link.label}
            </a>
          </p>
        )}

        {item.visuals.length > 0 && (
          <div className="dossier-gallery-section">
            <div className="dossier-gallery-head">
              <h4>{t.galleryTitle(item.visuals.length)}</h4>
            </div>

            <div className="dossier-gallery">
              {item.visuals.map((visual) => (
                <figure key={visual.id} className="dossier-figure">
                  <button
                    type="button"
                    className="dossier-thumb-btn"
                    onClick={() => setZoomedVisual(visual)}
                    aria-label={`${t.zoomAriaPrefix} : ${visual.caption}`}
                  >
                    <img
                      src={visual.thumbSrc ?? visual.src}
                      alt={visual.caption}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                  <figcaption>
                    <span className="dossier-kind">{visual.kind}</span>
                    <span className="dossier-caption">{visual.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>

      {zoomedVisual && (
        <div
          className="lightbox-backdrop"
          onClick={(e) => {
            e.stopPropagation();
            setZoomedVisual(null);
          }}
        >
          <div className="lightbox-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="dossier-close"
              onClick={() => setZoomedVisual(null)}
              aria-label={t.closePreviewAria}
            >
              ✕
            </button>
            <img
              src={zoomedVisual.src}
              alt={zoomedVisual.caption}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
            />
            <p>
              <strong>{zoomedVisual.kind}</strong> · {zoomedVisual.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
