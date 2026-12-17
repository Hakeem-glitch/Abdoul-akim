import {useEffect, useRef, useState} from 'react';
import {Language, UI_COPY} from '../data/translations';

interface ShareProfileButtonProps {
  lang: Language;
}

export function ShareProfileButton({lang}: ShareProfileButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const t = UI_COPY[lang].share;

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setShareUrl(window.location.href.split('#')[0]);
    }
  }, []);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(t.shareText);
  const whatsappPayload = encodeURIComponent(`${t.shareText} ${shareUrl}`);

  const links = [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      id: 'twitter',
      label: 'X / Twitter',
      href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      href: `https://wa.me/?text=${whatsappPayload}`,
    },
  ];

  const handleCopy = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = shareUrl;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        setCopied(ok);
        if (ok) window.setTimeout(() => setCopied(false), 2200);
      } catch {
        setCopied(false);
      }
    }
  };

  return (
    <div ref={containerRef} className="about-share">
      <button
        type="button"
        className={`share-trigger ${open ? 'on' : ''}`}
        aria-expanded={open}
        aria-controls="about-share-panel"
        onClick={() => setOpen((prev) => !prev)}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </svg>
        {t.triggerLabel}
      </button>

      {open && (
        <div
          id="about-share-panel"
          className="share-options"
          role="region"
          aria-label={t.regionAriaLabel}
        >
          {links.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="share-option-link"
              onClick={() => setOpen(false)}
            >
              {item.label} ↗
            </a>
          ))}
          <button
            type="button"
            className="share-option-copy"
            onClick={handleCopy}
          >
            {copied ? t.copiedLabel : t.copyLabel}
          </button>
        </div>
      )}
    </div>
  );
}
