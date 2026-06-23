import apple from '../assets/juici/apple.webp'
import berries from '../assets/juici/Berries.webp'
import pineapple from '../assets/juici/pineapple.webp'
import pomegranate from '../assets/juici/pomegranate.webp'
import type { ProductItem } from '../types/product';

export const juicesItems: ProductItem[] = [
  {
    id: 1,
    name: 'برتقال',
    description: 'عصير برتقال طازج ومغذي، بدون إضافات، يُصنع من البرتقال الطازج ليعطي نكهة طبيعية.',
    tag: 'طازج ومغذي',
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&q=80',
    price: 3.5
  },
  {
    id: 2,
    name: 'مانجو',
    description: 'عصير مانجو كريمي وغني، يُصنع من المانجو الطازج ليعطي نكهة فاخرة وملمس ناعم.',
    tag: 'كريمي وغني',
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400&q=80',
    price: 4
  },
  {
    id: 3,
    name: 'توت أحمر',
    description: 'عصير توت أحمر طازج وغني بالفيتامينات، يُصنع من التوت الطازج.',
    tag: 'طازج وغني',
    image: berries,
    price: 4
  },
  {
    id: 4,
    name: 'تفاح زنجبيل',
    description: 'عصير تفاح طازج مع نكهة الزنجبيل المنعشة، يُصنع من التفاح الطازج والزنجبيل.',
    tag: 'منعش ومغذي',
    image: apple,
    price: 4
  },
  {
    id: 5,
    name: 'ليمون نعناع',
    description: 'عصير ليمون طازج مع أوراق النعناع الطازجة، يُصنع من الليمون الطازج والنعناع.',
    tag: 'منعش ومميز',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80',
    price: 3.5
  },
  {
    id: 6,
    name: 'خوخ',
    description: 'عصير خوخ طازج وغني، يُصنع من الخوخ الطازج ليعطي نكهة طبيعية.',
    tag: 'طازج وغني',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&q=80',
    price: 4
  },
  {
    id: 7,
    name: 'أناناس جوز هند',
    description: 'عصير أناناس طازج مع جوز الهند الكريمي، يُصنع من الأناناس الطازج وجوز الهند.',
    tag: 'كريمي ومميز',
    image: pineapple,
    price: 4.5
  },
  {
    id: 8,
    name: 'رمان',
    description: 'عصير رمان طازج وغني بالفيتامينات، يُصنع من الرمان الطازج.',
    tag: 'طازج ومغذي',
    image: pomegranate,
    price: 5
  }
];
