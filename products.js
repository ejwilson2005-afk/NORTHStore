export const products = [
  {
    id: 'cloud-runner-sneakers',
    name: 'Cloud Runner Sneakers',
    category: 'Footwear',
    price: 12600,
    oldPrice: 16800,
    rating: 4.9,
    reviews: 8420,
    badge: '#1 Trending',
    stock: 'Only 9 left',
    trendScore: 99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'smart-glow-desk-lamp',
    name: 'Smart Glow Desk Lamp',
    category: 'Home Tech',
    price: 8400,
    oldPrice: 11900,
    rating: 4.8,
    reviews: 5310,
    badge: 'Viral Pick',
    stock: 'In stock',
    trendScore: 94,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'minimal-crossbody-bag',
    name: 'Minimal Crossbody Bag',
    category: 'Accessories',
    price: 7200,
    oldPrice: 9600,
    rating: 4.7,
    reviews: 3928,
    badge: 'Going Fast',
    stock: 'Only 14 left',
    trendScore: 92,
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'oversized-streetwear-hoodie',
    name: 'Oversized Streetwear Hoodie',
    category: 'Apparel',
    price: 6800,
    oldPrice: 8800,
    rating: 4.8,
    reviews: 6112,
    badge: 'Creator Favorite',
    stock: 'In stock',
    trendScore: 90,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'travel-tech-organizer',
    name: 'Travel Tech Organizer',
    category: 'Travel',
    price: 4200,
    oldPrice: 6000,
    rating: 4.5,
    reviews: 1838,
    badge: 'Best Value',
    stock: 'Selling fast',
    trendScore: 82,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80'
  }
];

export function formatMoney(cents) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
}
