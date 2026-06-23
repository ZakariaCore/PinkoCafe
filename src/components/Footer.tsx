import { Coffee, Croissant, Citrus, Home, MessageCircle, Send, Clock, MapPin } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useIsMobile } from '../hooks/useIsMobile';

export default function Footer() {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const location = useLocation();
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    if (location.pathname === '/') {
      if (id === 'home-section') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      navigate('/?section=' + id);
    }
  };

  const links = [
    { sectionId: 'home-section', label: 'الرئيسية', icon: Home },
    { sectionId: 'coffee-section', label: 'القهوة', icon: Coffee },
    { sectionId: 'pastries-section', label: 'المعجنات', icon: Croissant },
    { sectionId: 'juices-section', label: 'العصائر', icon: Citrus }
  ];

  return (
    <footer
      dir="rtl"
      style={{
        background: 'var(--footer-bg)',
        padding: isMobile ? '2.5rem 1.5rem' : '4rem 2rem',
        color: 'var(--footer-text)'
      }}
    >
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '2rem'
      }}>
        {/* Logo Section */}
        <div style={{ textAlign: 'center' }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: isMobile ? '1.8rem' : '2.25rem',
            fontWeight: 900,
            color: 'var(--caramel)',
            marginBottom: '0.5rem'
          }}>
            PINKO
            <span style={{ color: 'var(--footer-text)', display: 'block', fontStyle: 'italic', fontSize: '0.7em', fontWeight: 400 }}>
              Coffee
            </span>
          </h2>
        </div>

        {/* Contact Info Section */}
        <div style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? '1.25rem' : '2.5rem',
          alignItems: 'center',
          flexWrap: 'wrap',
          justifyContent: 'center',
          width: '100%'
        }}>
          <a
            href="https://wa.me/963930562753"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--footer-text)',
              fontFamily: "'Tajawal', sans-serif",
              fontSize: '0.95rem',
              opacity: 0.8,
              transition: 'opacity 0.2s, color 0.2s',
              textDecoration: 'none'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = '1';
              e.currentTarget.style.color = 'var(--caramel)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '0.8';
              e.currentTarget.style.color = 'var(--footer-text)';
            }}
          >
            <MessageCircle size={16} color={isMobile ? 'var(--caramel)' : undefined} />
            واتساب
          </a>

          <a
            href="https://t.me/963930562753"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--footer-text)',
              fontFamily: "'Tajawal', sans-serif",
              fontSize: '0.95rem',
              opacity: 0.8,
              transition: 'opacity 0.2s, color 0.2s',
              textDecoration: 'none'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = '1';
              e.currentTarget.style.color = 'var(--caramel)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '0.8';
              e.currentTarget.style.color = 'var(--footer-text)';
            }}
          >
            <Send size={16} color={isMobile ? 'var(--caramel)' : undefined} />
            تيليغرام
          </a>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--footer-text)',
            fontFamily: "'Tajawal', sans-serif",
            fontSize: '0.95rem',
            opacity: 0.8
          }}>
            <Clock size={16} color={isMobile ? 'var(--caramel)' : undefined} />
            ٧ صباحاً — ٢ مساءً
          </div>

          <a
            href="https://maps.google.com/?q=36.21629383641218,37.154595712745596"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--footer-text)',
              fontFamily: "'Tajawal', sans-serif",
              fontSize: '0.95rem',
              opacity: 0.8,
              transition: 'opacity 0.2s, color 0.2s',
              textDecoration: 'none'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = '1';
              e.currentTarget.style.color = 'var(--caramel)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '0.8';
              e.currentTarget.style.color = 'var(--footer-text)';
            }}
          >
            <MapPin size={16} color={isMobile ? 'var(--caramel)' : undefined} />
            موقعنا
          </a>
        </div>

        {/* Navigation Links */}
        <div style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? '1.25rem' : '3rem',
          alignItems: 'center'
        }}>
          {links.map(l => {
            const IconComponent = l.icon;
            return (
              <button
                key={l.sectionId}
                onClick={() => scrollToSection(l.sectionId)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--footer-text)',
                  fontFamily: "'Tajawal', sans-serif",
                  fontSize: '0.95rem',
                  opacity: 0.8,
                  transition: 'opacity 0.2s, color 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '1';
                  e.currentTarget.style.color = 'var(--caramel)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '0.8';
                  e.currentTarget.style.color = 'var(--footer-text)';
                }}
              >
                {IconComponent && <IconComponent size={16} color={isMobile ? 'var(--caramel)' : undefined} />}
                {l.label}
              </button>
            );
          })}
        </div>

        {/* Copyright */}
        <div style={{
          width: '100%',
          borderTop: '1px solid rgba(234,236,240,0.15)',
          paddingTop: '1.5rem',
          textAlign: 'center'
        }}>
          <p style={{
            fontFamily: "'Tajawal', sans-serif",
            color: 'var(--footer-text)',
            opacity: 0.5,
            fontSize: '0.8rem'
          }}>
            © {currentYear} PINKO Coffee · جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </footer>
  );
}
