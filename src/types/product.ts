export interface ProductItem {
  id: number;
  name: string;
  description: string;
  image: string;
  price: number;
  tag: string;
  origin?: string;
  category?: string;
}