import { Mail, MapPin, Phone } from 'lucide-react';
import { siteData } from '../data/siteData';
import './Footer.css';

function SocialIcon({ platform }) {
  if (platform === 'youtube') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (platform === 'linkedin') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer({ onSelectCourse }) {
  const handleSmoothNav = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a
              href="#home"
              className="footer-brand__lockup"
              onClick={(e) => handleSmoothNav(e, '#home')}
            >
              <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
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
              <span>{siteData.brand.name}</span>
            </a>

            <p className="footer-brand__desc">{siteData.brand.tagline}</p>
            <p className="footer-brand__demo">{siteData.brand.demoNotice}</p>

            <div className="footer-socials" aria-label="Social Media Links">
              {siteData.socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="footer-social-btn"
                  aria-label={`${item.label} (Placeholder Link)`}
                  onClick={(e) => handleSmoothNav(e, item.href)}
                >
                  <SocialIcon platform={item.platform} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-col__title">Navigation</h3>
            <ul className="footer-links">
              {siteData.navLinks.map((link) => (
                <li key={link.id}>
                  <a href={link.href} onClick={(e) => handleSmoothNav(e, link.href)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col__title">Academic Tracks</h3>
            <ul className="footer-links">
              {siteData.courses.map((course) => (
                <li key={course.id}>
                  <button
                    type="button"
                    className="footer-course-btn"
                    onClick={() => onSelectCourse?.(course.title)}
                  >
                    {course.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col__title">Campus & Desk</h3>
            <ul className="footer-contact-list">
              <li>
                <Phone size={15} className="text-gold" aria-hidden="true" />
                <span>{siteData.contact.phoneDisplay}</span>
              </li>
              <li>
                <Mail size={15} className="text-gold" aria-hidden="true" />
                <span>{siteData.contact.email}</span>
              </li>
              <li>
                <MapPin size={15} className="text-gold" aria-hidden="true" />
                <span>{siteData.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {siteData.brand.copyrightYear} {siteData.brand.name}. Interactive Demo Showcase.
          </p>
          <p className="footer-bottom__right">
            Editable content centrally configured via <code>siteData.js</code>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
