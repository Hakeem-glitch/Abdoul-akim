import {
  BarChart3,
  ChevronDown,
  Compass,
  FileDown,
  Globe,
  GraduationCap,
  Languages,
  Linkedin,
  Mail,
  MapPin,
  Megaphone,
  Moon,
  Newspaper,
  PenTool,
  Phone,
  Printer,
  Search,
  Sun,
} from 'lucide-react';
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {ContactPage} from './components/ContactPage';
import {DossierModal} from './components/DossierModal';
import {ShareProfileButton} from './components/ShareProfileButton';
import {StatCounter} from './components/StatCounter';
import {PROFILE_PHOTO} from './data/images';
import {useContinuousRail} from './hooks/useContinuousRail';
import {
  CareerItem,
  ContactIconKey,
  FAQ_ITEMS,
  FilterOption,
  SkillIconKey,
} from './data/portfolioData';
import {
  getLocalizedAbout,
  getLocalizedCareerItems,
  getLocalizedContactLinks,
  getLocalizedFaqItems,
  getLocalizedFilters,
  getLocalizedProcessTracks,
  getLocalizedSkillCards,
  getLocalizedStats,
  getLocalizedTestimonials,
  Language,
  UI_COPY,
} from './data/translations';

const SKILL_ICONS: Record<SkillIconKey, typeof Compass> = {
  compass: Compass,
  search: Search,
  languages: Languages,
  graduation: GraduationCap,
  newspaper: Newspaper,
  megaphone: Megaphone,
  pentool: PenTool,
  barchart: BarChart3,
  globe: Globe,
};

const CONTACT_ICONS: Record<ContactIconKey, typeof Mail> = {
  mail: Mail,
  phone: Phone,
  linkedin: Linkedin,
  mappin: MapPin,
};

type PageView = 'home' | 'contact';
type ThemeMode = 'dark' | 'light';

const APP_BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;
const CONTACT_PATH = `${APP_BASE}contact`;

function getInitialPage(): PageView {
  if (typeof window === 'undefined') return 'home';
  const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const normalizedContact = CONTACT_PATH.replace(/\/+$/, '');
  return normalizedPath === normalizedContact ||
    normalizedPath === '/contact' ||
    window.location.hash === '#contact-page'
    ? 'contact'
    : 'home';
}

function getInitialLang(): Language {
  if (typeof window === 'undefined') return 'fr';
  try {
    const saved = window.localStorage.getItem('portfolio_lang');
    if (saved === 'en' || saved === 'fr') return saved;
  } catch {
    // Ignore storage access restrictions
  }
  return 'fr';
}

function getInitialTheme(): {theme: ThemeMode; isManual: boolean} {
  if (typeof window === 'undefined') return {theme: 'dark', isManual: false};
  try {
    const saved = window.localStorage.getItem('portfolio_theme');
    if (saved === 'light' || saved === 'dark') {
      return {theme: saved, isManual: true};
    }
  } catch {
    // Ignore storage access restrictions
  }
  const prefersLight =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: light)').matches;
  return {theme: prefersLight ? 'light' : 'dark', isManual: false};
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [initialThemeState] = useState(getInitialTheme);
  const [theme, setTheme] = useState<ThemeMode>(initialThemeState.theme);
  const [isManualTheme, setIsManualTheme] = useState<boolean>(
    initialThemeState.isManual,
  );
  const [currentPage, setCurrentPage] = useState<PageView>(getInitialPage);
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [filter, setFilter] = useState<FilterOption>('*');
  const [translatedIds, setTranslatedIds] = useState<Record<string, boolean>>(
    {},
  );
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  );
  const [statsVisible, setStatsVisible] = useState<boolean>(false);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const [testimonialsHovered, setTestimonialsHovered] = useState<boolean>(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    FAQ_ITEMS[0]?.id ?? null,
  );

  const statsRef = useRef<HTMLDivElement>(null);

  const copy = UI_COPY[lang];
  const localizedCareerItems = useMemo(
    () => getLocalizedCareerItems(lang),
    [lang],
  );
  const localizedTestimonials = useMemo(
    () => getLocalizedTestimonials(lang),
    [lang],
  );
  const localizedFilters = useMemo(() => getLocalizedFilters(lang), [lang]);
  const localizedSkillCards = useMemo(
    () => getLocalizedSkillCards(lang),
    [lang],
  );
  const localizedStats = useMemo(() => getLocalizedStats(lang), [lang]);
  const localizedProcessTracks = useMemo(
    () => getLocalizedProcessTracks(lang),
    [lang],
  );
  const localizedAbout = useMemo(() => getLocalizedAbout(lang), [lang]);
  const localizedFaqItems = useMemo(() => getLocalizedFaqItems(lang), [lang]);
  const localizedContactLinks = useMemo(
    () => getLocalizedContactLinks(lang),
    [lang],
  );

  const visibleCards = useMemo(
    () =>
      localizedCareerItems.filter(
        (item) => filter === '*' || item.category === filter,
      ),
    [localizedCareerItems, filter],
  );

  const loopedCards = useMemo(
    () =>
      visibleCards.length > 1
        ? [
            ...visibleCards.map((card) => ({card, loopKey: `${card.id}-a`})),
            ...visibleCards.map((card) => ({card, loopKey: `${card.id}-b`})),
          ]
        : visibleCards.map((card) => ({card, loopKey: `${card.id}-a`})),
    [visibleCards],
  );

  const loopedTestimonials = useMemo(
    () =>
      localizedTestimonials.length > 1
        ? [
            ...localizedTestimonials.map((item) => ({
              item,
              loopKey: `${item.id}-a`,
            })),
            ...localizedTestimonials.map((item) => ({
              item,
              loopKey: `${item.id}-b`,
            })),
          ]
        : localizedTestimonials.map((item) => ({
            item,
            loopKey: `${item.id}-a`,
          })),
    [localizedTestimonials],
  );

  const projectsRail = useContinuousRail({
    itemCount: visibleCards.length,
    speedPxPerSec: 48,
    paused: Boolean(selectedProjectId) || currentPage !== 'home',
    resetKey: filter,
  });

  const testimonialsRail = useContinuousRail({
    itemCount: localizedTestimonials.length,
    speedPxPerSec: 32,
    paused:
      Boolean(selectedProjectId) ||
      currentPage !== 'home' ||
      testimonialsHovered,
  });

  const selectedItem: CareerItem | null = useMemo(
    () =>
      localizedCareerItems.find((item) => item.id === selectedProjectId) ??
      null,
    [localizedCareerItems, selectedProjectId],
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      currentPage === 'contact' ? copy.docTitleContact : copy.docTitleHome;
    try {
      window.localStorage.setItem('portfolio_lang', lang);
    } catch {
      // Ignore storage access restrictions
    }
  }, [lang, currentPage, copy.docTitleContact, copy.docTitleHome]);

  useEffect(() => {
    setTranslatedIds({});
  }, [lang]);

  useEffect(() => {
    if (!isManualTheme) return;
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('portfolio_theme', theme);
    } catch {
      // Ignore storage access restrictions
    }
  }, [theme, isManualTheme]);

  useEffect(() => {
    if (isManualTheme || typeof window.matchMedia !== 'function') return;
    const media = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = (event: MediaQueryListEvent) => {
      setTheme(event.matches ? 'light' : 'dark');
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [isManualTheme]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(getInitialPage());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const timers = new WeakMap<HTMLElement, number>();
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const heading = target?.closest<HTMLElement>('h1, h2, h3, h4');
      if (!heading) return;

      const existing = timers.get(heading);
      if (existing) window.clearTimeout(existing);

      heading.classList.add('is-title-active');
      const timerId = window.setTimeout(() => {
        heading.classList.remove('is-title-active');
        timers.delete(heading);
      }, 460);
      timers.set(heading, timerId);
    };

    document.addEventListener('pointerdown', onPointerDown, {passive: true});
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, []);

  useEffect(() => {
    if (currentPage !== 'home') {
      setActiveSection('contact');
      return;
    }

    const sections = Array.from(document.querySelectorAll('section[id]'));
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {rootMargin: '-45% 0px -50% 0px'},
    );

    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
  }, [currentPage]);

  useEffect(() => {
    if (currentPage !== 'home') return;
    const el = statsRef.current;
    if (!el || statsVisible) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStatsVisible(true);
          io.disconnect();
        }
      },
      {threshold: 0.15},
    );

    io.observe(el);
    return () => io.disconnect();
  }, [statsVisible, currentPage]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 320);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (currentPage !== 'home') return;

    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (!elements.length) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top < window.innerHeight * 0.9
          ) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        }
      },
      {threshold: 0.08, rootMargin: '0px 0px -30px 0px'},
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [currentPage]);

  useEffect(() => {
    if (currentPage !== 'home' || !pendingSectionId) return;

    const targetId = pendingSectionId;
    setPendingSectionId(null);

    const frame = window.requestAnimationFrame(() => {
      if (targetId === 'home') {
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({behavior: 'smooth'});
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [currentPage, pendingSectionId]);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      if (sectionId === 'contact') {
        setSelectedProjectId(null);
        setCurrentPage('contact');
        setActiveSection('contact');
        const currentNormalized = window.location.pathname.replace(/\/+$/, '');
        if (currentNormalized !== CONTACT_PATH.replace(/\/+$/, '')) {
          window.history.pushState({}, '', CONTACT_PATH);
        }
        window.scrollTo({top: 0, behavior: 'auto'});
        return;
      }

      if (currentPage !== 'home') {
        setCurrentPage('home');
        setActiveSection(sectionId);
        setPendingSectionId(sectionId);
        window.history.pushState(
          {},
          '',
          sectionId === 'home' ? APP_BASE : `${APP_BASE}#${sectionId}`,
        );
        return;
      }

      setActiveSection(sectionId);
      if (sectionId === 'home') {
        window.scrollTo({top: 0, behavior: 'smooth'});
      } else {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({behavior: 'smooth'});
      }
    },
    [currentPage],
  );

  const toggleTranslate = (id: string) => {
    setTranslatedIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  const handleBackToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      <nav className="portfolio-nav" aria-label={copy.navAriaLabel}>
        {copy.navItems.map((item) => {
          const isCurrent =
            currentPage === 'contact'
              ? item.id === 'contact'
              : activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.id === 'contact' ? CONTACT_PATH : `#${item.id}`}
              className={isCurrent ? 'on' : undefined}
              onClick={(e) => {
                e.preventDefault();
                navigateToSection(item.id);
              }}
            >
              {item.label}
            </a>
          );
        })}

        <div
          className="lang-switch"
          role="group"
          aria-label={copy.langSwitchAriaLabel}
        >
          <button
            type="button"
            className={lang === 'fr' ? 'on' : undefined}
            aria-pressed={lang === 'fr'}
            onClick={() => setLang('fr')}
          >
            FR
          </button>
          <button
            type="button"
            className={lang === 'en' ? 'on' : undefined}
            aria-pressed={lang === 'en'}
            onClick={() => setLang('en')}
          >
            EN
          </button>
        </div>

        <button
          type="button"
          className="theme-toggle"
          aria-label={
            theme === 'dark' ? copy.themeSwitchToLight : copy.themeSwitchToDark
          }
          title={
            theme === 'dark' ? copy.themeSwitchToLight : copy.themeSwitchToDark
          }
          onClick={() => {
            setIsManualTheme(true);
            setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
          }}
        >
          {theme === 'dark' ? (
            <Sun size={16} strokeWidth={2} aria-hidden="true" />
          ) : (
            <Moon size={16} strokeWidth={2} aria-hidden="true" />
          )}
        </button>
      </nav>

      {currentPage === 'contact' ? (
        <ContactPage
          lang={lang}
          onNavigateHome={() => navigateToSection('home')}
        />
      ) : (
        <>
          <section id="home" className="portfolio-section">
            <div className="folder">
              <div className="folder-head">
                <div className="folder-id">
                  <div className="folder-disc">
                    <img
                      src={PROFILE_PHOTO}
                      alt="Abdoul Akim Mama"
                      className="folder-avatar"
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <strong>Abdoul Akim Mama</strong>
                    <span>{copy.hero.locationLine}</span>
                  </div>
                </div>
              </div>

              <small className="folder-role">{copy.hero.roleLine}</small>

              <h1>
                {copy.hero.titlePrefix}
                <span>{copy.hero.titleHighlight}</span>
                {copy.hero.titleSuffix}
              </h1>

              <p className="folder-lead">{copy.hero.lead}</p>

              <div className="hero-actions">
                <a href="#projects" className="hero-btn-primary">
                  {copy.hero.ctaPrimary}
                </a>
              </div>

              <div
                className="folder-proof"
                aria-label={copy.hero.proofAriaLabel}
              >
                {copy.hero.proofItems.map((proof) => (
                  <div key={proof.label}>
                    <b>{proof.value}</b>
                    <span>{proof.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="who">
              <b>ABDOUL AKIM MAMA</b> &nbsp;|&nbsp; {copy.hero.whoLine}
            </div>
            <div className="sc" aria-hidden="true">
              {copy.navItems.map((item) => (
                <i key={item.id} />
              ))}
            </div>
          </section>

          <section id="projects" className="portfolio-section">
            <div className="reveal">
              <h2>
                {copy.projects.headingPrefix}
                <span>{copy.projects.headingHighlight}</span>
              </h2>
              <div
                className="f"
                role="group"
                aria-label={copy.projects.filterAriaLabel}
              >
                {localizedFilters.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={filter === option.value ? 'on' : undefined}
                    onClick={() => setFilter(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <div className="rail-w">
                <div
                  className="rail"
                  id="rail"
                  ref={projectsRail.railRef}
                  onScroll={projectsRail.onScroll}
                >
                  {loopedCards.map(({card, loopKey}) => {
                    const previewVisual = card.visuals[0];
                    const dossierLabel =
                      card.visuals.length === 1
                        ? copy.projects.openDossierSingle
                        : card.visuals.length > 1
                          ? copy.projects.openDossierPlural(card.visuals.length)
                          : copy.projects.openDossierEmpty;

                    return (
                      <article
                        key={loopKey}
                        className="card card-interactive"
                        data-t={card.category}
                        onClick={() => setSelectedProjectId(card.id)}
                      >
                        <div className="lgw">
                          {card.logo ? (
                            <img
                              className={
                                card.logo.whiteBackground ? 'w' : undefined
                              }
                              alt={card.logo.alt}
                              src={card.logo.src}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <span className="ini">{card.initials}</span>
                          )}
                        </div>
                        <small>{card.period}</small>
                        <h3>{card.organization}</h3>
                        <em>{card.role}</em>
                        <p>{card.description}</p>

                        {previewVisual && (
                          <div className="card-preview">
                            <img
                              src={previewVisual.thumbSrc ?? previewVisual.src}
                              alt={previewVisual.caption}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        )}

                        <div className="card-footer">
                          <button
                            type="button"
                            className="card-open-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProjectId(card.id);
                            }}
                          >
                            {dossierLabel}
                          </button>
                          {card.link && (
                            <a
                              className="card-ext-link"
                              href={card.link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {card.link.label}
                            </a>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
                <button
                  type="button"
                  className="arr"
                  id="nx"
                  aria-label={copy.projects.nextAriaLabel}
                  onClick={projectsRail.scrollNext}
                >
                  ›
                </button>
              </div>

              <div className="dots" id="dots">
                {visibleCards.map((card, index) => (
                  <i
                    key={card.id}
                    className={
                      index === projectsRail.activeIndex ? 'on' : undefined
                    }
                    onClick={() => projectsRail.scrollToIndex(index)}
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>

            <div id="testimonials" className="subsection reveal">
              <h3 className="subsection-title">
                {copy.testimonials.headingPrefix}
                <span>{copy.testimonials.headingHighlight}</span>
              </h3>

              <div
                className="rail-w"
                onMouseEnter={() => setTestimonialsHovered(true)}
                onMouseLeave={() => setTestimonialsHovered(false)}
                onFocusCapture={() => setTestimonialsHovered(true)}
                onBlurCapture={() => setTestimonialsHovered(false)}
              >
                <div
                  className="rail"
                  id="testimonial-rail"
                  ref={testimonialsRail.railRef}
                  onScroll={testimonialsRail.onScroll}
                >
                  {loopedTestimonials.map(({item, loopKey}) => {
                    const showAlternate = Boolean(
                      item.alternateQuote && translatedIds[item.id],
                    );
                    const activeText =
                      showAlternate && item.alternateQuote
                        ? item.alternateQuote
                        : item.quote;
                    const isLong = activeText.length > 330;
                    const isExpanded = Boolean(expandedIds[item.id]);
                    const displayText =
                      isLong && !isExpanded
                        ? `${activeText.slice(0, 315).trimEnd()}…`
                        : activeText;

                    return (
                      <article key={loopKey} className="card t-card">
                        <div className="t-top">
                          <img
                            className="t-avatar"
                            src={item.avatar}
                            alt={item.author}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <small>{item.source}</small>
                            <span className="t-date">
                              {item.dateAndContext}
                            </span>
                          </div>
                        </div>
                        <blockquote className="t-quote">
                          « {displayText} »
                        </blockquote>
                        {(item.alternateQuote || isLong) && (
                          <div className="t-actions">
                            {item.alternateQuote &&
                              item.toggleToAlternateLabel && (
                                <button
                                  type="button"
                                  className="t-toggle-btn"
                                  onClick={() => toggleTranslate(item.id)}
                                >
                                  {showAlternate
                                    ? item.toggleBackLabel
                                    : item.toggleToAlternateLabel}
                                </button>
                              )}
                            {isLong && (
                              <button
                                type="button"
                                className="t-toggle-btn"
                                onClick={() => toggleExpand(item.id)}
                              >
                                {isExpanded
                                  ? copy.testimonials.readLess
                                  : copy.testimonials.readMore}
                              </button>
                            )}
                          </div>
                        )}
                        <div className="t-meta">
                          <strong>{item.author}</strong>
                          <span>{item.role}</span>
                        </div>
                      </article>
                    );
                  })}
                </div>
                <button
                  type="button"
                  className="arr"
                  aria-label={copy.testimonials.nextAriaLabel}
                  onClick={testimonialsRail.scrollNext}
                >
                  ›
                </button>
              </div>

              <div className="dots">
                {localizedTestimonials.map((item, index) => (
                  <i
                    key={item.id}
                    className={
                      index === testimonialsRail.activeIndex ? 'on' : undefined
                    }
                    onClick={() => testimonialsRail.scrollToIndex(index)}
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          </section>

          <section id="skills" className="portfolio-section">
            <div className="reveal">
              <h2>
                <span>{copy.skills.headingHighlight}</span>
              </h2>
              <div className="skills-grid">
                {localizedSkillCards.map((item) => {
                  const Icon = SKILL_ICONS[item.icon];
                  return (
                    <article key={item.id} className="skill-card">
                      <div className="skill-icon" aria-hidden="true">
                        <Icon size={20} strokeWidth={1.9} />
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                      <span className="skill-tags">{item.tags}</span>
                    </article>
                  );
                })}
              </div>
            </div>

            <div id="why" className="subsection reveal">
              <h3 className="subsection-title">
                {copy.why.headingPrefix}
                <span>{copy.why.headingHighlight}</span>
              </h3>
              <div ref={statsRef} className="stats">
                {localizedStats.map((stat, idx) => (
                  <div key={stat.value} className="stat">
                    <b>
                      <StatCounter
                        value={stat.value}
                        active={statsVisible}
                        delayMs={idx * 70}
                      />
                    </b>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              <div className="process-head">
                <h3>
                  {copy.why.processHeadingPrefix}
                  <span>{copy.why.processHeadingHighlight}</span>
                </h3>
                <p>{copy.why.processLead}</p>
              </div>

              <div className="process-grid">
                {localizedProcessTracks.map((track) => (
                  <article key={track.id} className="process-card">
                    <small>{track.tag}</small>
                    <h4>{track.title}</h4>
                    <p className="process-sub">{track.subtitle}</p>
                    <ol className="process-steps">
                      {track.steps.map((step) => (
                        <li key={step.number} className="process-step">
                          <span className="process-num">{step.number}</span>
                          <div>
                            <strong>{step.title}</strong>
                            <p>{step.detail}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="about" className="portfolio-section">
            <div className="reveal">
              <h2>
                {copy.about.headingPrefix}
                <span>{copy.about.headingHighlight}</span>
              </h2>
              <div className="about">
                <div className="about-disc">
                  <img
                    className="about-avatar"
                    alt="Abdoul Akim Mama"
                    src={PROFILE_PHOTO}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <p className="about-lead">{localizedAbout.lead}</p>
                  {localizedAbout.introParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <ul className="about-solidarity">
                    {localizedAbout.solidarityItems.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {localizedAbout.closingParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <div className="about-actions">
                    <ShareProfileButton lang={lang} />
                    <a
                      className="about-doc-link"
                      href={copy.about.cvPdfHref}
                      download={copy.about.cvPdfFilename}
                    >
                      <FileDown size={15} strokeWidth={1.9} aria-hidden="true" />
                      <span>{copy.about.cvDownloadLabel}</span>
                    </a>
                    <button
                      type="button"
                      className="about-doc-btn"
                      onClick={() => window.print()}
                    >
                      <Printer size={15} strokeWidth={1.9} aria-hidden="true" />
                      <span>{copy.about.printLabel}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="faq" className="portfolio-section reveal">
            <h2>
              {copy.faq.headingPrefix}
              <span>{copy.faq.headingHighlight}</span>
            </h2>
            <p className="faq-lead">{copy.faq.lead}</p>
            <div className="faq-list">
              {localizedFaqItems.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`faq-item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`panel-${item.id}`}
                      onClick={() =>
                        setOpenFaqId((prev) =>
                          prev === item.id ? null : item.id,
                        )
                      }
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        size={18}
                        strokeWidth={2}
                        className="faq-chevron"
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div id={`panel-${item.id}`} className="faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <section id="me-contacter" className="portfolio-section reveal">
            <h2>
              {copy.homeContact.headingPrefix}
              <span>{copy.homeContact.headingHighlight}</span>
            </h2>
            <p className="contact-lead">{copy.homeContact.lead}</p>
            <div className="ct">
              {localizedContactLinks.map((item) => {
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
                    <Icon size={21} strokeWidth={1.9} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </section>
        </>
      )}

      <footer className="portfolio-footer">{copy.footer}</footer>

      <button
        type="button"
        className={`back-to-top ${showBackToTop && !selectedProjectId ? 'visible' : ''}`}
        aria-label={copy.backToTopAriaLabel}
        title={copy.backToTopTitle}
        onClick={handleBackToTop}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>

      <DossierModal
        item={selectedItem}
        lang={lang}
        onClose={() => setSelectedProjectId(null)}
      />
    </>
  );
}
