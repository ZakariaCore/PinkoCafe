import { juicesItems } from '../data/juices';
import ProductGrid from '../components/ProductGrid';
import SectionHeader from '../components/SectionHeader';
import SearchBar from '../components/SearchBar';
import Footer from '../components/Footer';
import { useFilter } from '../hooks/useFilter';

export default function Juices() {
  const { filteredItems, searchQuery, setSearchQuery } = useFilter(juicesItems);

  return (
    <>
      <div dir="rtl" style={{ maxWidth: '1100px', margin: '0 auto', padding: '4rem 2rem 5rem' }}>
        <SectionHeader label="طازج يومياً" title="عصائرنا الطبيعية" />

        {/* Search Bar */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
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
