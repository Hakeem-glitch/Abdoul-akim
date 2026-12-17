import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileDown,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  QrCode,
  Send,
  UserPlus,
} from 'lucide-react';
import QRCode from 'qrcode';
import {FormEvent, useEffect, useMemo, useState} from 'react';
import {ContactIconKey} from '../data/portfolioData';
import {getLocalizedContactLinks, Language, UI_COPY} from '../data/translations';

interface ContactPageProps {
  lang: Language;
  onNavigateHome: () => void;
}

const CONTACT_ICONS: Record<ContactIconKey, typeof Mail> = {
  mail: Mail,
  phone: Phone,
  linkedin: Linkedin,
  mappin: MapPin,
};

const RECIPIENT_EMAIL = 'bdlkmmama@gmail.com';
const CONTACT_PHONE = '+2290167808787';
const LINKEDIN_URL = 'https://linkedin.com/in/akimmama';

type QrMode = 'vcard' | 'link';

function buildVCardPayload(lang: Language, contactUrl: string): string {
  const role =
    lang === 'en'
      ? '360° Communications Lead, Trainer & Advocacy'
      : 'Responsable de communication 360°, Formateur & Plaidoyer';
  const note =
    lang === 'en'
      ? '360° Communications, Advocacy & Digital Training (FR/EN)'
      : 'Communication 360°, Plaidoyer & Formation digitale (FR/EN)';

  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:MAMA;Abdoul Akim;;;',
    'FN:Abdoul Akim MAMA',
    `TITLE:${role}`,
    `TEL;TYPE=CELL,VOICE:${CONTACT_PHONE}`,
    `EMAIL;TYPE=INTERNET:${RECIPIENT_EMAIL}`,
    `URL:${contactUrl}`,
    `X-SOCIALPROFILE;TYPE=linkedin:${LINKEDIN_URL}`,
    'ADR;TYPE=WORK:;;Setovi;Cotonou;;;Benin',
    `NOTE:${note}`,
    'END:VCARD',
  ].join('\r\n');
}

export function ContactPage({lang, onNavigateHome}: ContactPageProps) {
  const t = UI_COPY[lang].contactPage;
  const aboutCopy = UI_COPY[lang].about;
  const localizedLinks = getLocalizedContactLinks(lang);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [subjectIndex, setSubjectIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showMailtoFallback, setShowMailtoFallback] = useState(false);

  const [qrMode, setQrMode] = useState<QrMode>('vcard');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [qrCopied, setQrCopied] = useState(false);

  const subject = t.subjectOptions[subjectIndex] ?? t.subjectOptions[0];

  const contactUrl = useMemo(() => {
    if (typeof window === 'undefined') return LINKEDIN_URL;
    const base = import.meta.env.BASE_URL.endsWith('/')
      ? import.meta.env.BASE_URL
      : `${import.meta.env.BASE_URL}/`;
    return `${window.location.origin}${base}contact`;
  }, []);

  const qrPayload = useMemo(
    () =>
      qrMode === 'vcard' ? buildVCardPayload(lang, contactUrl) : contactUrl,
    [qrMode, lang, contactUrl],
  );

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(qrPayload, {
      errorCorrectionLevel: 'M',
      margin: 2,
      width: 440,
      color: {
        dark: '#0b0c10',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (!cancelled) {
          setQrDataUrl(url);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setQrDataUrl('');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [qrPayload]);

  const handleDownloadVcf = () => {
    const vcard = buildVCardPayload(lang, contactUrl);
    const blob = new Blob([vcard], {type: 'text/vcard;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'Abdoul-Akim-Mama.vcf';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopyContactLink = async () => {
    try {
      await navigator.clipboard.writeText(contactUrl);
      setQrCopied(true);
      window.setTimeout(() => setQrCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = contactUrl;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
      setQrCopied(true);
      window.setTimeout(() => setQrCopied(false), 2200);
    }
  };

  const buildMailtoHref = () => {
    const mailSubject = `[Portfolio] ${subject}${name.trim() ? `, ${name.trim()}` : ''}`;
    const bodyLines = [
      `${t.mailBodyLabels.name} : ${name.trim() || '-'}`,
      `${t.mailBodyLabels.email} : ${email.trim() || '-'}`,
      `${t.mailBodyLabels.organization} : ${organization.trim() || t.mailBodyLabels.unspecifiedOrg}`,
      '',
      message.trim(),
    ];
    return `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(
      mailSubject,
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setShowMailtoFallback(false);

    if (name.trim().length < 2) {
      setErrorMessage(t.errName);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage(t.errEmail);
      return;
    }
    if (message.trim().length < 10) {
      setErrorMessage(t.errMessage);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          organization: organization.trim(),
          subject,
          message: message.trim(),
          website,
          lang,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (
        response.status === 404 ||
        response.status === 405 ||
        !contentType.includes('application/json')
      ) {
        if (website.trim().length > 0) {
          setSubmitted(true);
          return;
        }
        const staticRes = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(RECIPIENT_EMAIL)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              name: name.trim(),
              email: email.trim(),
              organisation: organization.trim() || t.mailBodyLabels.unspecifiedOrg,
              _subject: `[Portfolio] ${subject} — ${name.trim()}`,
              _replyto: email.trim(),
              _template: 'table',
              message: message.trim(),
            }),
          },
        );
        const staticData = (await staticRes.json()) as {
          success?: boolean | string;
          message?: string;
        };
        if (
          staticRes.ok &&
          (staticData.success === true || staticData.success === 'true')
        ) {
          setSubmitted(true);
          setName('');
          setEmail('');
          setOrganization('');
          setSubjectIndex(0);
          setMessage('');
          return;
        }
        setErrorMessage(t.errGenericServer);
        setShowMailtoFallback(true);
        return;
      }

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        needsActivation?: boolean;
      };

      if (response.ok && data.ok) {
        setSubmitted(true);
        setName('');
        setEmail('');
        setOrganization('');
        setSubjectIndex(0);
        setMessage('');
        return;
      }

      setErrorMessage(data.error || t.errGenericServer);
      if (response.status >= 500) {
        setShowMailtoFallback(true);
      }
    } catch {
      setErrorMessage(t.errNetwork);
      setShowMailtoFallback(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="portfolio-section contact-page">
      <button
        type="button"
        className="contact-back-link"
        onClick={onNavigateHome}
      >
        <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
        <span>{t.backToHome}</span>
      </button>

      <div className="contact-page-grid">
        <div className="contact-form-card">
          <small className="folder-role">{t.roleTag}</small>
          <h1>
            {t.titlePrefix}
            <span>{t.titleHighlight}</span>
            {t.titleSuffix}
          </h1>
          <p className="contact-page-lead">{t.lead}</p>

          {submitted ? (
            <div className="contact-success" role="status">
              <div className="contact-success-icon" aria-hidden="true">
                <CheckCircle2 size={26} strokeWidth={1.9} />
              </div>
              <h2>{t.successTitle}</h2>
              <p>{t.successBody}</p>
              <div className="contact-success-actions">
                <button
                  type="button"
                  className="hero-btn-primary"
                  onClick={() => setSubmitted(false)}
                >
                  {t.successSendAnother}
                </button>
                <button
                  type="button"
                  className="hero-btn-secondary"
                  onClick={onNavigateHome}
                >
                  {t.backToHome}
                </button>
              </div>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-honeypot" aria-hidden="true">
                <label htmlFor="contact-website">{t.websiteLabel}</label>
                <input
                  id="contact-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">{t.nameLabel}</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder={t.namePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">{t.emailLabel}</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder={t.emailPlaceholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-org">{t.orgLabel}</label>
                  <input
                    id="contact-org"
                    type="text"
                    placeholder={t.orgPlaceholder}
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-subject">{t.subjectLabel}</label>
                  <select
                    id="contact-subject"
                    value={subjectIndex}
                    onChange={(e) => setSubjectIndex(Number(e.target.value))}
                  >
                    {t.subjectOptions.map((option, idx) => (
                      <option key={option} value={idx}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">{t.messageLabel}</label>
                <textarea
                  id="contact-message"
                  rows={6}
                  required
                  placeholder={t.messagePlaceholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {errorMessage && (
                <div className="contact-error" role="alert">
                  <p>{errorMessage}</p>
                  {showMailtoFallback && (
                    <a className="contact-fallback-link" href={buildMailtoHref()}>
                      {t.fallbackLinkLabel}
                    </a>
                  )}
                </div>
              )}

              <div className="contact-submit-row">
                <button
                  type="submit"
                  className="hero-btn-primary contact-submit-btn"
                  disabled={submitting}
                >
                  <Send size={16} strokeWidth={2} aria-hidden="true" />
                  <span>{submitting ? t.submitLoading : t.submitIdle}</span>
                </button>
              </div>
            </form>
          )}
        </div>

        <aside className="contact-aside-card">
          <h2>{t.asideTitle}</h2>
          <ul className="contact-aside-list">
            <li>
              <strong>{t.asideBasedLabel}</strong>
              <span>{t.asideBasedValue}</span>
            </li>
            <li>
              <strong>{t.asideLangsLabel}</strong>
              <span>{t.asideLangsValue}</span>
            </li>
            <li>
              <strong>{t.asideAreasLabel}</strong>
              <span>{t.asideAreasValue}</span>
            </li>
          </ul>

          <div className="contact-aside-links">
            <span className="contact-aside-label">{t.asideDirectChannels}</span>
            <div className="ct">
              {localizedLinks.map((item) => {
                const Icon = CONTACT_ICONS[item.icon];
                const tooltip =
                  item.icon === 'mappin'
                    ? `${item.label} : ${item.value}`
                    : item.label;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={tooltip}
                    title={tooltip}
                  >
                    <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="contact-aside-links contact-aside-pdf">
            <span className="contact-aside-label">{t.asidePdfLabel}</span>
            <a
              className="about-doc-link"
              href={aboutCopy.cvPdfHref}
              download={aboutCopy.cvPdfFilename}
            >
              <FileDown size={15} strokeWidth={1.9} aria-hidden="true" />
              <span>{t.asidePdfDownload}</span>
            </a>
          </div>

          <div className="contact-aside-links contact-qr-section">
            <div className="contact-qr-header">
              <span className="contact-aside-label contact-qr-title">
                <QrCode size={15} strokeWidth={2} aria-hidden="true" />
                <span>{t.asideQrTitle}</span>
              </span>
              <div
                className="contact-qr-toggle"
                role="group"
                aria-label={t.asideQrModeGroupAria}
              >
                <button
                  type="button"
                  className={qrMode === 'vcard' ? 'on' : undefined}
                  aria-pressed={qrMode === 'vcard'}
                  onClick={() => setQrMode('vcard')}
                >
                  {t.asideQrModeVCard}
                </button>
                <button
                  type="button"
                  className={qrMode === 'link' ? 'on' : undefined}
                  aria-pressed={qrMode === 'link'}
                  onClick={() => setQrMode('link')}
                >
                  {t.asideQrModeLink}
                </button>
              </div>
            </div>

            <div className="contact-qr-card">
              <div className="contact-qr-frame">
                {qrDataUrl && (
                  <img
                    src={qrDataUrl}
                    alt={
                      qrMode === 'vcard'
                        ? t.asideQrAltVCard
                        : t.asideQrAltLink
                    }
                    width={176}
                    height={176}
                    decoding="async"
                  />
                )}
              </div>
              <p className="contact-qr-hint">
                {qrMode === 'vcard' ? t.asideQrHintVCard : t.asideQrHintLink}
              </p>
            </div>

            <div className="contact-qr-actions">
              {qrDataUrl && (
                <a
                  className="about-doc-link"
                  href={qrDataUrl}
                  download={
                    qrMode === 'vcard'
                      ? 'Abdoul-Akim-Mama-vCard-QR.png'
                      : 'Abdoul-Akim-Mama-Contact-QR.png'
                  }
                >
                  <Download size={14} strokeWidth={2} aria-hidden="true" />
                  <span>{t.asideQrDownloadPng}</span>
                </a>
              )}

              {qrMode === 'vcard' ? (
                <button
                  type="button"
                  className="about-doc-btn"
                  onClick={handleDownloadVcf}
                >
                  <UserPlus size={14} strokeWidth={2} aria-hidden="true" />
                  <span>{t.asideQrDownloadVcf}</span>
                </button>
              ) : (
                <button
                  type="button"
                  className="about-doc-btn"
                  onClick={handleCopyContactLink}
                >
                  {qrCopied ? (
                    <Check size={14} strokeWidth={2.2} aria-hidden="true" />
                  ) : (
                    <Copy size={14} strokeWidth={2} aria-hidden="true" />
                  )}
                  <span>
                    {qrCopied ? t.asideQrCopied : t.asideQrCopyLink}
                  </span>
                </button>
              )}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
