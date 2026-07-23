import type { Testimonial } from '../types';

// Avatars are procedurally illustrated (DiceBear) — no real customer photos used.
const avatar = (seed: string) =>
  `https://api.dicebear.com/7.x/notionists/svg?seed=${seed}&backgroundColor=f5e6cc`;

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Priya Ramesh',
    role: 'Regular, since 2022',
    quote:
      'The masala tea tastes exactly like my grandmother used to make. I stop by every single morning before work.',
    rating: 5,
    avatar: avatar('priya'),
  },
  {
    id: 't2',
    name: 'Arun Kumar',
    role: 'College student',
    quote:
      'Best filter coffee in Hormavu, hands down. The chicken puffs are always fresh, never sitting around.',
    rating: 5,
    avatar: avatar('arun'),
  },
  {
    id: 't3',
    name: 'Divya Shankar',
    role: 'Nearby office worker',
    quote:
      'Quick, friendly service even during the lunch rush. Ordering ahead on WhatsApp saves me so much time.',
    rating: 4,
    avatar: avatar('divya'),
  },
  {
    id: 't4',
    name: 'Karthik Iyer',
    role: 'Local resident',
    quote:
      'Clean counter, hygienic setup, and the bajji is always crisp. My kids ask to come here every weekend.',
    rating: 5,
    avatar: avatar('karthik'),
  },
  {
    id: 't5',
    name: 'Meena Sundar',
    role: 'Home baker',
    quote:
      'Reasonably priced for the quality you get. The cardamom tea is my personal favourite in the city.',
    rating: 5,
    avatar: avatar('meena'),
  },
  {
    id: 't6',
    name: 'Rahul Nair',
    role: 'Delivery partner',
    quote:
      'I pick up orders here often — always packed neatly and ready on time. A genuinely well-run little shop.',
    rating: 4,
    avatar: avatar('rahul'),
  },
];
