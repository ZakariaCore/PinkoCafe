import { useState, useEffect } from 'react';
import { Coffee, Croissant, Citrus } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { coffeeItems } from '../data/coffee';
import { pastriesItems } from '../data/pastries';
import { juicesItems } from '../data/juices';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import { useFilter } from '../hooks/useFilter';

type ActiveSection = 'all' | 'coffee' | 'pastries' | 'juices';

const themes = {
  all:      { accent: 'var(--caramel)' },
  coffee:   { accent: 'var(--caramel)' },
  pastries: { accent: 'var(--caramel)' },
  juices:   { accent: 'var(--roast)' },
};

export default function Home() {
  const [searchGlobal, setSearchGlobal] = useState('');
  const [activeSection, setActiveSection] = useState<ActiveSection>('all');
  const location = useLocation();

  // Initialize useFilter for each section with searchGlobal as searchQuery
  const { filteredItems: filteredCoffee, setSearchQuery: setCoffeeSearch } = useFilter(coffeeItems);
  const { filteredItems: filteredPastries, setSearchQuery: setPastriesSearch } = useFilter(pastriesItems);
  const { filteredItems: filteredJuices, setSearchQuery: setJuicesSearch } = useFilter(juicesItems);

  // Synchronize searchGlobal with all useFilter instances
  useEffect(() => {
    setCoffeeSearch(searchGlobal);
    setPastriesSearch(searchGlobal);
    setJuicesSearch(searchGlobal);
  }, [searchGlobal, setCoffeeSearch, setPastriesSearch, setJuicesSearch]);

  useEffect(() => {
    const t = themes[activeSection];
    document.documentElement.style.setProperty('--current-accent', t.accent);
  }, [activeSection]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const sectionId = params.get('section');
    if (sectionId) {
      // Map section id to ActiveSection
      let targetSection: ActiveSection = 'all';
      if (sectionId === 'coffee-section') targetSection = 'coffee';
      if (sectionId === 'pastries-section') targetSection = 'pastries';
      if (sectionId === 'juices-section') targetSection = 'juices';
      if (sectionId === 'home-section') targetSection = 'all';

      // First set the active section so it's shown
      setActiveSection(targetSection);

      // Then scroll to the section after a delay
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, [location.search]);

  const shouldShow = (section: ActiveSection) => activeSection === 'all' || activeSection === section;

  return (
    <div dir="rtl" id="home-section">
      <Hero />

      {/* Global Search and Tags */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <SearchBar
            value={searchGlobal}
            onChange={setSearchGlobal}
            placeholder="ابحث في القهوة والمعجنات والعصائر..."
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          {[
            { value: 'all' as ActiveSection, text: 'الكل' },
            { value: 'coffee' as ActiveSection, text: 'القهوة', icon: Coffee },
            { value: 'pastries' as ActiveSection, text: 'المعجنات', icon: Croissant },
            { value: 'juices' as ActiveSection, text: 'العصائر', icon: Citrus }
          ].map((tag) => {
            const isActive = tag.value === activeSection;
            const IconComponent = tag.icon;
            return (
              <button
                key={tag.value}
                onClick={() => setActiveSection(tag.value)}
                style={{
                fontSize: '0.8rem',
                padding: '0.5rem 1.4rem',
                borderRadius: '50px',
                border: `1px solid ${isActive ? themes[tag.value].accent : 'rgba(192,120,64,0.25)'}`,
                cursor: 'pointer',
                transition: 'background 0.2s, color 0.2s',
                letterSpacing: '0.05em',
                background: isActive ? themes[tag.value].accent : 'var(--cream)',
                color: isActive ? '#fff' : 'var(--roast)',
                fontFamily: "'Tajawal', sans-serif",
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem'
              }}
            >
              {IconComponent && <IconComponent size={14} color={isActive ? '#fff' : 'var(--roast)'} />}
              {tag.text}
            </button>
            );
          })}
        </div>
      </div>

      {/* Coffee Section */}
      {shouldShow('coffee') && (
        <div
          id="coffee-section"
          style={{ background: 'var(--cream)', width: '100%' }}
        >
          <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '5rem 2rem' }}>
            {filteredCoffee.length > 0 ? (
              <ProductGrid items={filteredCoffee} />
            ) : (
              <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--muted)', fontSize: '1.1rem', fontFamily: "'Tajawal', sans-serif" }}>
                لا توجد نتائج للقهوة
              </div>
            )}
          </div>
        </div>
      )}

      {/* Pastries Section */}
      {shouldShow('pastries') && (
        <div
          id="pastries-section"
          style={{ background: 'var(--cream)', width: '100%' }}
        >
          <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '5rem 2rem' }}>
            {filteredPastries.length > 0 ? (
              <ProductGrid items={filteredPastries} />
            ) : (
              <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--muted)', fontSize: '1.1rem', fontFamily: "'Tajawal', sans-serif" }}>
                لا توجد نتائج للمعجنات
              </div>
            )}
          </div>
        </div>
      )}

      {/* Juices Section */}
      {shouldShow('juices') && (
        <div
          id="juices-section"
          style={{ background: 'var(--cream)', width: '100%' }}
        >
          <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '5rem 2rem' }}>
            {filteredJuices.length > 0 ? (
              <ProductGrid items={filteredJuices} />
            ) : (
              <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--muted)', fontSize: '1.1rem', fontFamily: "'Tajawal', sans-serif" }}>
                لا توجد نتائج للعصائر
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}
