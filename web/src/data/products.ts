export interface Product {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  price: number;
  imageUrl: string;
  gallery?: string[];
  tags: string[];
  badge?: string;
  category: string;
  contents?: { name: string; description: string; icon: string }[];
  reviews?: { author: string; rating: number; comment: string; date?: string }[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'the-midnight-soiree',
    title: 'The Midnight Soiree',
    description: 'Fine wine, dark cocoa, and artisan crackers.',
    longDescription: 'An exquisite sunset experience, featuring our signature English Earl Grey tea, house-baked scones, and a selection of hand-poured beach chocolates. Perfectly presented in a gold-woven wicker hamper. The Midnight Soiree is designed for those quiet, indulgent moments where only the finest artisans will do.',
    price: 185.00,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMKqrZkIP1jfObCv-h-l-qsaTSuoDnXr_BNbjOVTKTs07bO5YGPpA6tCblCs_tK6h-2Hzgt8ZwvTUfLskoT6nIiCiN0NRgtLZetz5hlB07m2NsdjbOWKjVd8fvj6_Jx28CssGYCDkC-baPCKb_DOVFESddSScPFlrfWKfNq4NjAzsZplQoXdXCuOl2L9xyeEu4QfsBZVW7FANYDe9LTOX5p0-yP7oLd5rFhvLu4XmqAc9gwliGHWtZUfecIHIwjRnWJGwiUsbFD-kK',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBMKqrZkIP1jfObCv-h-l-qsaTSuoDnXr_BNbjOVTKTs07bO5YGPpA6tCblCs_tK6h-2Hzgt8ZwvTUfLskoT6nIiCiN0NRgtLZetz5hlB07m2NsdjbOWKjVd8fvj6_Jx28CssGYCDkC-baPCKb_DOVFESddSScPFlrfWKfNq4NjAzsZplQoXdXCuOl2L9xyeEu4QfsBZVW7FANYDe9LTOX5p0-yP7oLd5rFhvLu4XmqAc9gwliGHWtZUfecIHIwjRnWJGwiUsbFD-kK',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDbZu-4FW2-XqaCkkuIgVbEAq8IflmLV6IAYgdqPQLXqANvqDSSe46a-9IRgv8qOwx673b6k4eRZPDvaCI3MZiqtip5Wxe0s7aFAz0DHz8z0yMhZhog_b_33i4tLZX5N21caura_PuPoCSjyVU-73jqpsJyu0v2rr6M1lICS-Z-HtsfykU3sZyiY3X1w-PxJbooI6zur7PxCVr0VDiFQWhOD4d-Wwl-6aYreakLXBpD0yx1Ur-zNNloFfha55h1u_SRWFY-i52Nct7j',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCwOVIgapaBEumFzgljXvpHhzYTaaK33kAfkIwuzOTtTROR3EVRnV3UX0lFFobasGH6FowYpIIXFJNyK9K1N81RltejUXivrWWcJCCfKx253BalOtf3vQ-uy6oK9LebVaUzqpiIFpcNiiDeQX2-Z8eVzUkZD8Cj17_5FIR5qf4kIR-i0FdUK2LkietmO6zo4_zcuUuHZhh4RHafsVPGqj_USX7DdEtNLjvSx3xR09aJTxyavKfckaB3QlKY1bwiSwV1_vEw1cg4m1Kz'
    ],
    tags: ['CELEBRATION', 'GOURMET'],
    badge: 'Limited Edition',
    category: 'hamper',
    contents: [
      { name: 'English Earl Grey Tin (100g)', description: 'Hand-picked bergmot orange from small family-run tea estates in Greece.', icon: 'coffee' },
      { name: 'Handmade Sultana Scones', description: 'Four golden-baked scones, buttery and fresh from the oven.', icon: 'bakery_dining' },
      { name: 'Cornish Clotted Cream Jar', description: 'Silky, rich cream sourced directly from the pasture.', icon: 'eco' },
      { name: 'French Macarons (Box of 6)', description: 'Artisanal almond shells filled with seasonal ganache.', icon: 'cookie' }
    ],
    reviews: [
      { author: 'Beatrice Ashford', rating: 5, comment: "The attention to detail in the packaging alone was breathtaking. The Earl Grey was the finest I've ever tasted, and the scones arrived as if they'd just come out of the oven. A truly premium experience.", date: '21 Dec 2024' },
      { author: 'James Montgomery', rating: 5, comment: "Sent this as an anniversary gift and it was the highlight of the week. Velvet & Gilt truly understands the art of gifting. Worth every penny for the reaction it earned!", date: '15 Jan 2025' }
    ]
  },
  {
    id: 'botanical-retreat',
    title: 'Botanical Retreat',
    description: 'Organic teas & botanical skincare.',
    price: 142.00,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwOVIgapaBEumFzgljXvpHhzYTaaK33kAfkIwuzOTtTROR3EVRnV3UX0lFFobasGH6FowYpIIXFJNyK9K1N81RltejUXivrWWcJCCfKx253BalOtf3vQ-uy6oK9LebVaUzqpiIFpcNiiDeQX2-Z8eVzUkZD8Cj17_5FIR5qf4kIR-i0FdUK2LkietmO6zo4_zcuUuHZhh4RHafsVPGqj_USX7DdEtNLjvSx3xR09aJTxyavKfckaB3QlKY1bwiSwV1_vEw1cg4m1Kz',
    tags: ['WELLNESS', 'FLORAL'],
    category: 'hamper'
  },
  {
    id: 'the-artisan-morning',
    title: 'The Artisan Morning',
    description: 'Fresh coffee & baked goods.',
    price: 98.00,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCW9GSjnZVPeU0nYN4lgXtXPU10mHg2A0TxmABOHYhMMC_gycA8F9Sk1V6bEQXKywd8bb74Upr_a2Srt2Qb8YQo1r04LQQTb8_qySmsW3zi8MCNz2IKIYff6Yx_4Hs2lcecYQagwdn7-1874BjQAmqpA9qu4AZI5Sr5UrO5yTvIn8jSikSR7peAZJ9j5glCaZ-tWlEIF_5DXC_0fFZfoQwFW8xf4QS99zVPGxmYlBkp8efLA9Yx6Q9_NkVDtClsZnRqOgeKT5UXLaHi',
    tags: ['HOUSEWARMING', 'MORNING'],
    category: 'hamper'
  },
  {
    id: 'grand-celebration',
    title: 'Grand Celebration',
    description: 'A massive collection of our finest items.',
    price: 320.00,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfX-LJL6A7o87wqLN89-7eumTrfCwqLbiO1_udUdCN2LnTAiEaAOvo3FWjfGUeYEcgq_JzcQAXV-2lgfFakHqnAuxgOlTCpaIz2aqcZES3ErIHbbdXURU5vNZqzfBWEFDzZuWCL1fiNPFwKlHvv38314Ha8LiJGDldeoaW1GMGvfDXUgfuF6CG_4kGyhH4GssG1OSKkUBGhFvEKf7fLNmwYSIA_KNxbVq1tVEzxYP-WMIe7BJ1w3ju5vfutUJcTd4p28jtPeqUeJTT',
    tags: ['PREMIUM', 'CHAMPAGNE'],
    category: 'hamper'
  },
  {
    id: 'serenity-essentials',
    title: 'Serenity Essentials',
    description: 'Essential oils, candles, and bath salts.',
    price: 115.00,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXl28trSXp3Qv_RgHSfM00zy6O4l5NxR0JniIErVs_kiiQbv67ZkeprY7S93L2ZVX0R0XKob-jyvU0vUSHfPrtNVRteywqvsRXBneHPNRglCyJUn4Xng8lxSl_fRelNY0I9e-ULIkHgUIF6dBDIBmi9Qney8CJhQ_Z9jwBWobSDB8GXu_1E6JHIlCM39dRNZ0qB3CgzWXwztGj3k5_gH2qbUfd0B86wrFgFL9Y0cpiF4F3clUq3iahIRNMj7lNPtHKkb0GmwFabfdq',
    tags: ['SPA', 'RELAX'],
    category: 'hamper'
  },
  {
    id: 'the-orchard-picnic',
    title: 'The Orchard Picnic',
    description: 'Dried fruits, nuts, and charcuterie board items.',
    price: 155.00,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpZOJPUw6Pafq5J1ctf_RgVQWsMavHb_jtqoJarbJHYVScoqs9ImF0QQsW0bTLIX_ABFA6L61aPGIihdZZOJsORuLfUb9T8x9sxKZ58I1EhKRyFxpiERDYHzBqeJXkR2FnahHylQTTUKgD7irX4-FjmGOX6nmvlSg4bnMx2L8VYlZrkr6iizinUUMZ_Jco5miq46ONuV9aa9YQC0ccVzXHVXuwGVjE_-O8PFzRPVT_hIpVW3W0bEJW-EOUM0IKytTlJKtG0TuGsFXW',
    tags: ['FRUIT', 'OUTDOOR'],
    category: 'hamper'
  },
  {
    id: 'ember-oak-candle',
    title: 'Ember & Oak Scented Candle',
    description: 'Signature Collection hand-poured soy wax candle. 40hr burn time.',
    price: 42.00,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyvJzRuUo_I6UcJTbmrHrIIMs9Bxf5QIpq0Nu0F2Oxa5W1_aAMgT4KzVy8YhI5jJ1Sb0gUklLFH5K082hXX-fDkyCmQfSJOBJ4d1p0xJD6Y9TAMclmCHhE2tkAfIhlXfXrWGKwsbKhFtsUqL9FKbbZW_OjeTw7_sxsylk3eNoAhZVzY4d3SO4OXCyQSozWPue8PhifYmE4hSGn1i1tEkUUwwuUvtkrLERnqqC1Xt8ByoFMmM10DerD_PQkkzolL0mCElM1FX94piHP',
    tags: ['HOME', 'SCENT'],
    category: 'item'
  },
  {
    id: 'champagne-truffles',
    title: 'Champagne Truffles Collection',
    description: 'Handcrafted dark chocolate truffles with champagne ganache.',
    price: 36.00,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTHjO16fXX6rG7D-gP3yQ3eH3fE_VqI4f2F7oG-rR8e74tq3q3PqWb4i1Jt4w9oU6mX_BfEaVd1yYt4wQ0fF_c8D_XqYd6MhP_A1r2e_w1v6b5y8p_qXkFfR1eZqZ9oR5nU7L29Yw3W2J8wYpP_vN_oVn76C1p1kKt2L6z7J6cZ45PjI4h1nOQ563NMyS9_7R_pB-gD3q3V9_P_W3p61wD1H0fD5D2R-_9hI-x444fXbq6zQJm05x-_jC_f9-T0w',
    tags: ['SWEET', 'CHOCOLATE'],
    badge: 'Bestseller',
    category: 'build-item'
  },
  {
    id: 'reserve-coffee-blend',
    title: 'Reserve Coffee Blend',
    description: 'Single-origin espresso beans from Colombia.',
    price: 28.00,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB25g6t9aN_2hR139P3N-3U9aA9Wd_Y7zB6B_qE2oR_f1Vj8sS9fF3Y5n8Zq9m1H_pE3KjX9a-f0pP0d4qQZ0N9o1BkV--tIq5Jm8q-T6L1sQ5eIq6U5fC_w0G8o4C1sA2x0m8J0V7d5P6H7W_C6eL2t5O9V-_t1p3T7G2Q9fT2f2R1s-K4Z2vT3R3z8-_K7A',
    tags: ['COFFEE', 'MORNING'],
    category: 'build-item'
  }
];

export const getProductById = (id: string): Product | undefined => {
  return PRODUCTS.find(p => p.id === id);
};
