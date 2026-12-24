import { Mail, MapPin, Phone } from 'lucide-react';
import { siteData } from '../data/siteData';
import './Footer.css';

function SocialIcon({ platform }) {
  if (platform === 'youtube') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (platform === 'linkedin') {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
              <span className="footer-brand__dot" aria-hidden="true" />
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
              <li>
                <a href="#home" onClick={(e) => handleSmoothNav(e, '#home')}>
                  Home
                </a>
              </li>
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
            <h3 className="footer-col__title">Programs</h3>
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
            <h3 className="footer-col__title">Contact</h3>
            <ul className="footer-contact-list">
              <li>
                <Phone size={14} className="footer-contact-icon" aria-hidden="true" />
                <span>{siteData.contact.phoneDisplay}</span>
              </li>
              <li>
                <Mail size={14} className="footer-contact-icon" aria-hidden="true" />
                <span>{siteData.contact.email}</span>
              </li>
              <li>
                <MapPin size={14} className="footer-contact-icon" aria-hidden="true" />
                <span>{siteData.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {siteData.brand.copyrightYear} {siteData.brand.name}. Demo Showcase.
          </p>
          <p className="footer-bottom__right">
            All institute data editable via <code>siteData.js</code>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
