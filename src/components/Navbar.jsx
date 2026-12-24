import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteData } from '../data/siteData';
import './Navbar.css';

export function Navbar({ onEnquireClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', ...siteData.navLinks.map((item) => item.id)];
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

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
      { rootMargin: '-32% 0px -48% 0px', threshold: [0.1, 0.35, 0.6] }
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
          <span className="navbar__dot" aria-hidden="true" />
          <span className="navbar__brand-name">{siteData.brand.name}</span>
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

          <button
            type="button"
            className="navbar__enquire-link"
            onClick={() => onEnquireClick?.()}
          >
            Enquire
          </button>
        </nav>

        <button
          type="button"
          className="navbar__hamburger"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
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
          <span className="mobile-drawer__brand">
            <span className="navbar__dot" aria-hidden="true" />
            <span>{siteData.brand.name}</span>
          </span>
          <button
            type="button"
            className="mobile-drawer__close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={20} />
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
            <span>Book a Diagnostic Session</span>
          </button>
          <p className="mobile-drawer__note">{siteData.brand.demoNotice}</p>
        </div>
      </aside>
    </header>
  );
}

export default Navbar;
