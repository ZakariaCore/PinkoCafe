import { coffeeItems } from '../data/coffee';
import ProductGrid from '../components/ProductGrid';
import SectionHeader from '../components/SectionHeader';
import SearchBar from '../components/SearchBar';
import Footer from '../components/Footer';
import { useFilter } from '../hooks/useFilter';

export default function Coffee() {
  const { filteredItems, searchQuery, setSearchQuery, activeCategory, setActiveCategory } = useFilter(coffeeItems);

  return (
    <>
      <div dir="rtl" style={{ maxWidth: '1100px', margin: '0 auto', padding: '4rem 2rem 5rem' }}>
        <SectionHeader label="قائمة المشروبات" title="القهوة" />

        {/* Search Bar */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        {/* Category Filters */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {[
            { value: 'all', label: 'الكل' },
            { value: 'hot-classic', label: 'ساخنة كلاسيكية' },
            { value: 'hot-modern', label: 'ساخنة عصرية' },
            { value: 'cold', label: 'باردة' },
            { value: 'dessert', label: 'ديسيرت' }
          ].map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              style={{
                fontSize: '0.75rem',
                padding: '0.35rem 1rem',
                borderRadius: '30px',
                border: '1px solid',
                cursor: 'pointer',
                transition: 'background 0.2s, color 0.2s',
                letterSpacing: '0.05em',
                background: activeCategory === cat.value ? 'var(--caramel)' : 'transparent',
                color: activeCategory === cat.value ? '#fff' : 'var(--muted)',
                borderColor: activeCategory === cat.value ? 'var(--caramel)' : 'rgba(192, 120, 64, 0.3)',
                fontFamily: "'Tajawal', sans-serif"
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results */}
        {filteredItems.length > 0 ? (
          <ProductGrid items={filteredItems} />
        ) : (
          <div style={{
            textAlign: 'center',
            padding: '4rem 0',
            color: 'var(--muted)',
            fontSize: '1.1rem',
            fontFamily: "'Tajawal', sans-serif"
          }}>
            لا توجد نتائج
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
