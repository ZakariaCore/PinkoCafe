import { useState, useMemo } from 'react';
import type { ProductItem } from '../types/product';

interface UseFilterReturn {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeCategory: string | 'all';
  setActiveCategory: (category: string | 'all') => void;
  filteredItems: ProductItem[];
}

export function useFilter(items: ProductItem[]): UseFilterReturn {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | 'all'>('all');

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return items.filter(item => {
      const matchesSearch = !normalizedQuery || 
        item.name.toLowerCase().includes(normalizedQuery) || 
        item.description.toLowerCase().includes(normalizedQuery);
      const matchesCategory = activeCategory === 'all' || !item.category || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [items, searchQuery, activeCategory]);

  return {
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    filteredItems,
  };
}