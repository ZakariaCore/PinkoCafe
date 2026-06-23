import ProductCard from './ProductCard';
import type { ProductItem } from '../types/product';

interface ProductGridProps {
  items: ProductItem[];
}

export default function ProductGrid({ items }: ProductGridProps) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1.25rem'
      }}
    >
      {items.map((item) => (
        <ProductCard
          key={item.id}
          image={item.image}
          name={item.name}
          origin={item.origin}
          description={item.description}
          tag={item.tag}
          price={item.price}
        />
      ))}
    </div>
  );
}
