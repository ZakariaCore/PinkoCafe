import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useIsMobile } from '../hooks/useIsMobile';
import { toggleTheme } from '../lib/theme';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home-section');
  const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>(
    () => (document.documentElement.getAttribute('data-theme') as 'light' | 'dark') || 'light'
  );
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const location = useLocation();

  // Update activeSection based on location
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection(location.pathname);
    }
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname !== '/') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -80% 0px', threshold: 0 }
    );

    const sections = ['home-section', 'coffee-section', 'pastries-section', 'juices-section']
      .map(id => document.getElementById(id))
      .filter(Boolean);

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const sectionParam = params.get('section');
    if (sectionParam) {
      setActiveSection(sectionParam);
    }
  }, [location.search]);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const theme = document.documentElement.getAttribute('data-theme') as 'light' | 'dark';
      if (theme) {
        setCurrentTheme(theme);
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (link: { sectionId: string; label: string; path?: string }) => {
    setMenuOpen(false);
    if (link.path) {
      if (location.pathname !== link.path) {
        navigate(link.path);
      } else if (link.path === '/' && link.sectionId !== 'home-section') {
        const element = document.getElementById(link.sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else if (link.path === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      if (location.pathname === '/') {
        const element = document.getElementById(link.sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        navigate('/?section=' + link.sectionId);
      }
    }
  };

  const links = [
    { sectionId: 'home-section', label: 'الرئيسية', path: '/' },
    { sectionId: 'coffee-section', label: 'القهوة', path: '/coffee' },
    { sectionId: 'pastries-section', label: 'المعجنات', path: '/pastries' },
    { sectionId: 'juices-section', label: 'العصائر', path: '/juices' }
  ];

  return (
    <nav dir="rtl" style={{
      position: 'fixed', top: 0, right: 0, left: 0,
      background: 'var(--nav-bg)',
      backdropFilter: 'blur(12px)',
      padding: isMobile ? '0.85rem 1.25rem' : '1.25rem 2rem',
      zIndex: 1000,
      borderBottom: '1px solid rgba(192,120,64,0.12)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* PINKO */}
        <button
          onClick={() => {
            setMenuOpen(false);
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              navigate('/');
            }
          }}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: isMobile ? '1.4rem' : '1.75rem',
            fontWeight: 900,
            color: 'var(--roast)',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            flexShrink: 0
          }}
        >
          PINKO
        </button>

        {/* Desktop links - centered */}
        {!isMobile && (
          <div style={{ display: 'flex', gap: '2rem', position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
            {links.map(l => {
              const isActive = (l.path && activeSection === l.path) || activeSection === l.sectionId;
              return (
                <button
                  key={l.sectionId}
                  onClick={() => scrollToSection(l)}
                  style={{
                    color: isActive ? 'var(--current-accent, var(--caramel))' : 'var(--roast)',
                    textDecoration: isActive ? 'underline' : 'none',
                    textUnderlineOffset: '4px',
                    fontFamily: "'Tajawal', sans-serif",
                    fontSize: '1rem',
                    fontWeight: isActive ? 600 : 400,
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    transition: 'color 0.2s, font-weight 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    const isActiveNow = (l.path && activeSection === l.path) || activeSection === l.sectionId;
                    if (!isActiveNow) {
                      e.currentTarget.style.color = 'var(--current-accent, var(--caramel))';
                    }
                  }}
                  onMouseLeave={(e) => {
                    const isActiveNow = (l.path && activeSection === l.path) || activeSection === l.sectionId;
                    if (!isActiveNow) {
                      e.currentTarget.style.color = 'var(--roast)';
                    }
                  }}
                >
                  {l.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Desktop: theme toggle, Mobile: hamburger + theme toggle */}
        {!isMobile ? (
          <button
            onClick={toggleTheme}
            aria-label="تبديل الثيم"
            style={{
              background: 'transparent', border: 'none',
              color: 'var(--roast)', fontSize: '1.5rem', cursor: 'pointer',
              padding: '0.5rem', flexShrink: 0
            }}
          >
            {currentTheme === 'dark' ? <Sun size={22} color="var(--roast)" /> : <Moon size={22} color="var(--roast)" />}
          </button>
        ) : (
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <button
              onClick={toggleTheme}
              aria-label="تبديل الثيم"
              style={{
                background: 'transparent', border: 'none',
                color: 'var(--roast)', fontSize: '1.5rem', cursor: 'pointer',
                padding: '0.25rem'
              }}
            >
              {currentTheme === 'dark' ? <Sun size={20} color="var(--roast)" /> : <Moon size={20} color="var(--roast)" />}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              style={{
                background: 'transparent', border: 'none',
                color: 'var(--roast)', fontSize: '1.75rem', cursor: 'pointer'
              }}
            >
              {menuOpen ? <X size={22} color="var(--roast)" /> : <Menu size={22} color="var(--roast)" />}
            </button>
          </div>
        )}
      </div>

      {/* Mobile dropdown */}
      {isMobile && menuOpen && (
        <div
          id="mobile-menu"
          style={{
            display: 'flex', flexDirection: 'column',
            padding: '1rem 0', borderTop: '1px solid rgba(192,120,64,0.2)', marginTop: '1rem',
            background: 'var(--nav-bg-mobile)'
          }}
        >
          {links.map(l => {
            const isActive = (l.path && activeSection === l.path) || activeSection === l.sectionId;
            return (
              <button
                key={l.sectionId}
                onClick={() => scrollToSection(l)}
                style={{
                  color: isActive ? 'var(--current-accent, var(--caramel))' : 'var(--roast)',
                  textDecoration: isActive ? 'underline' : 'none',
                  textUnderlineOffset: '4px',
                  fontFamily: "'Tajawal', sans-serif",
                  fontSize: '1rem',
                  fontWeight: isActive ? 600 : 400,
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  padding: '0.75rem 0',
                  textAlign: 'right',
                  transition: 'color 0.2s, font-weight 0.2s'
                }}
                onMouseEnter={(e) => {
                  const isActiveNow = (l.path && activeSection === l.path) || activeSection === l.sectionId;
                  if (!isActiveNow) {
                    e.currentTarget.style.color = 'var(--current-accent, var(--caramel))';
                  }
                }}
                onMouseLeave={(e) => {
                  const isActiveNow = (l.path && activeSection === l.path) || activeSection === l.sectionId;
                  if (!isActiveNow) {
                    e.currentTarget.style.color = 'var(--roast)';
                  }
                }}
              >
                {l.label}
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
}
