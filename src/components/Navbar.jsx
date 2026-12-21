import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { siteData } from '../data/siteData';
import MagneticButton from './MagneticButton';
import './Navbar.css';

export function Navbar({ onEnquireClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = siteData.navLinks.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (e, href, id) => {
    e.preventDefault();
    setMenuOpen(false);
    setActiveId(id);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} js-navbar`}>
      <div className="container navbar__inner">
        <a
          href="#home"
          className="navbar__brand"
          onClick={(e) => handleNavClick(e, '#home', 'home')}
          aria-label={`${siteData.brand.name} — Back to top`}
        >
          <span className="navbar__crest" aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
              <rect
                x="1"
                y="1"
                width="34"
                height="34"
                rx="6"
                stroke="rgba(255,176,46,0.45)"
                strokeWidth="1.15"
                fill="rgba(16,27,53,0.9)"
              />
              <path
                d="M12.5 11.5H23.5V16.2C23.5 19.3 21.05 21.8 18 21.8C14.95 21.8 12.5 19.3 12.5 16.2V11.5Z"
                stroke="#FFB02E"
                strokeWidth="1.65"
                strokeLinejoin="round"
              />
              <path
                d="M12.5 13H10C9.45 13 9 13.45 9 14C9 15.8 10.4 17.2 12.5 17.2"
                stroke="#FFB02E"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M23.5 13H26C26.55 13 27 13.45 27 14C27 15.8 25.6 17.2 23.5 17.2"
                stroke="#FFB02E"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path d="M18 21.8V25.5M14 25.8H22" stroke="#FFB02E" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">{siteData.brand.name}</span>
            <span className="navbar__brand-sub">{siteData.brand.logoSubtext}</span>
          </span>
        </a>

        <nav className="navbar__links" aria-label="Primary Navigation">
          {siteData.navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`navbar__link ${activeId === link.id ? 'is-active' : ''}`}
              onClick={(e) => handleNavClick(e, link.href, link.id)}
            >
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <MagneticButton
            className="btn--primary navbar__cta"
            onClick={() => {
              setMenuOpen(false);
              onEnquireClick?.();
            }}
          >
            <span>Enquire Now</span>
            <ArrowRight size={15} aria-hidden="true" />
          </MagneticButton>

          <button
            type="button"
            className="navbar__hamburger"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      <div
        className={`mobile-drawer-backdrop ${menuOpen ? 'is-open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <aside
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer__header">
          <span className="mobile-drawer__title">{siteData.brand.name}</span>
          <button
            type="button"
            className="mobile-drawer__close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={21} />
          </button>
        </div>

        <nav className="mobile-drawer__nav" aria-label="Mobile Navigation">
          {siteData.navLinks.map((link, index) => (
            <a
              key={link.id}
              href={link.href}
              className={`mobile-drawer__link ${activeId === link.id ? 'is-active' : ''}`}
              style={{ '--item-index': index }}
              onClick={(e) => handleNavClick(e, link.href, link.id)}
            >
              <span className="mobile-drawer__index">0{index + 1}</span>
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="mobile-drawer__footer">
          <button
            type="button"
            className="btn btn--primary"
            style={{ width: '100%' }}
            onClick={() => {
              setMenuOpen(false);
              onEnquireClick?.();
            }}
          >
            <span>Enquire Now</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          <p className="mobile-drawer__note">{siteData.brand.demoNotice}</p>
        </div>
      </aside>
    </header>
  );
}

export default Navbar;
