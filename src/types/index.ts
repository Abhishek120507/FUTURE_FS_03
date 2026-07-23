export type MenuCategory = 'tea' | 'coffee' | 'snacks';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  rating: number;
  available: boolean;
  image: string;
  tag?: 'Bestseller' | 'New' | 'Chef’s Pick';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface WhyCard {
  id: string;
  title: string;
  description: string;
  icon: string;
}
