import snabo from '../assets/pastries/snabo.webp'
import type { ProductItem } from '../types/product';

export const pastriesItems: ProductItem[] = [
  {
    id: 1,
    name: 'كيك شوكولاتة',
    description: 'كيك شوكولاتة غني ومركب من طبقات كثيفة مع صوص شوكولاتة داكنة، يذوب في الفم ويترك نكهة مميزة.',
    tag: 'الشكل الأكثر طلباً',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80',
    price: 5
  },
  {
    id: 2,
    name: 'تشيز كيك',
    description: 'تشيز كيك كريمي ناعم مع قاعدة بسكويت مقرمشة، مغطى بمربى الفراولة أو الكريمة الطازجة.',
    tag: 'ناعم وملطّف',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&q=80',
    price: 5.5
  },
  {
    id: 3,
    name: 'كرواسون',
    description: 'كرواسون فرنسي مقرمش مع طبقات زبدية رقيقة، يُخبز حتى يصبح ذهبي ومغلف بالزبدة.',
    tag: 'مقرمش وغني',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80',
    price: 3.5
  },
  {
    id: 4,
    name: 'براونيز',
    description: 'براونيز شوكولاتة رطب وغني، مع قطع شوكولاتة داخلة وملمس ناعم من الداخل.',
    tag: 'رطب وغني',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80',
    price: 4
  },
  {
    id: 5,
    name: 'تارت فانيليا',
    description: 'تارت فانيليا ناعم مع قاعدة تارت مقرمشة، وملمس ناعم من الكريمة الفانيليا.',
    tag: 'ناعم وملطّف',
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400&q=80',
    price: 4.5
  },
  {
    id: 6,
    name: 'مافن توت',
    description: 'مافن طازج مع قطع توت طبيعية داخلة، مغطى بسكر مطحون أو صوص الكريمة.',
    tag: 'طازج وطبيعي',
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&q=80',
    price: 3.5
  },
  {
    id: 7,
    name: 'سينابون',
    description: 'سينابون رملي وغني، مع صوص الفانيليا أو الكراميل، يذوب في الفم.',
    tag: 'غني وذو رائحة طيبة',
    image: snabo,
    price: 5
  },
  {
    id: 8,
    name: 'كوكيز',
    description: 'كوكيز مقرمش وغني، مع قطع شوكولاتة أو البندق، مثالي مع القهوة أو الحليب.',
    tag: 'مقرمش وممتع',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&q=80',
    price: 3
  }
];
