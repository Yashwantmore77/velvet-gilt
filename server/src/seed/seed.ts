import dns from 'node:dns';
// Force Google DNS — fixes ISP DNS issues with MongoDB Atlas SRV records
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '8.8.4.4']);

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import connectDB from '../config/db.js';

dotenv.config();

const categories = [
  { name: 'Artisanal Hampers', slug: 'hamper', icon: 'inventory_2', type: 'system', description: 'Curated gift collections for the discerning recipient.' },
  { name: 'Luxe Vessels', slug: 'vessel', icon: 'cardboard_box', type: 'system', description: 'Hand-woven baskets and signature presentation boxes.' },
  { name: 'Dark Chocolates', slug: 'chocolates', icon: 'cookie', type: 'custom', description: 'Hand-tempered single-origin cocoa creations.' },
  { name: 'Home Fragrance', slug: 'fragrance', icon: 'auto_awesome', type: 'custom', description: 'Soy-wax candles and botanical reed diffusers.' },
  { name: 'Fine Wines', slug: 'wines', icon: 'wine_bar', type: 'custom', description: 'Select vintages from family-owned estates.' },
  { name: 'Gourmet Selection', slug: 'build-item', icon: 'restaurant', type: 'system', description: 'Individual components for bespoke hamper builds.' },
];

const rawProducts = [
  {
    title: 'The Midnight Soiree',
    description: 'Fine wine, dark cocoa, and artisan crackers.',
    price: 185.00,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMKqrZkIP1jfObCv-h-l-qsaTSuoDnXr_BNbjOVTKTs07bO5YGPpA6tCblCs_tK6h-2Hzgt8ZwvTUfLskoT6nIiCiN0NRgtLZetz5hlB07m2NsdjbOWKjVd8fvj6_Jx28CssGYCDkC-baPCKb_DOVFESddSScPFlrfWKfNq4NjAzsZplQoXdXCuOl2L9xyeEu4QfsBZVW7FANYDe9LTOX5p0-yP7oLd5rFhvLu4XmqAc9gwliGHWtZUfecIHIwjRnWJGwiUsbFD-kK',
    tags: ['CELEBRATION', 'GOURMET'],
    badge: 'Limited Edition',
    categorySlug: 'hamper',
    stock: 25,
  },
  {
    title: 'Botanical Retreat',
    description: 'Organic teas & botanical skincare.',
    price: 142.00,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwOVIgapaBEumFzgljXvpHhzYTaaK33kAfkIwuzOTtTROR3EVRnV3UX0lFFobasGH6FowYpIIXFJNyK9K1N81RltejUXivrWWcJCCfKx253BalOtf3vQ-uy6oK9LebVaUzqpiIFpcNiiDeQX2-Z8eVzUkZD8Cj17_5FIR5qf4kIR-i0FdUK2LkietmO6zo4_zcuUuHZhh4RHafsVPGqj_USX7DdEtNLjvSx3xR09aJTxyavKfckaB3QlKY1bwiSwV1_vEw1cg4m1Kz',
    tags: ['WELLNESS', 'FLORAL'],
    categorySlug: 'hamper',
    stock: 15,
  },
  {
    title: 'Champagne Truffles Collection',
    description: 'Handcrafted dark chocolate truffles with champagne ganache.',
    price: 36.00,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTHjO16fXX6rG7D-gP3yQ3eH3fE_VqI4f2F7oG-rR8e74tq3q3PqWb4i1Jt4w9oU6mX_BfEaVd1yYt4wQ0fF_c8D_XqYd6MhP_A1r2e_w1v6b5y8p_qXkFfR1eZqZ9oR5nU7L29Yw3W2J8wYpP_vN_oVn76C1p1kKt2L6z7J6cZ45PjI4h1nOQ563NMyS9_7R_pB-gD3q3V9_P_W3p61wD1H0fD5D2R-_9hI-x444fXbq6zQJm05x-_jC_f9-T0w',
    tags: ['SWEET', 'CHOCOLATE'],
    badge: 'Bestseller',
    categorySlug: 'chocolates',
    stock: 120,
  },
  {
    title: 'Ember & Oak Scented Candle',
    description: 'Hand-poured soy wax with notes of charred wood and oakmoss.',
    price: 42.00,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyvJzRuUo_I6UcJTbmrHrIIMs9Bxf5QIpq0Nu0F2Oxa5W1_aAMgT4KzVy8YhI5jJ1Sb0gUklLFH5K082hXX-fDkyCmQfSJOBJ4d1p0xJD6Y9TAMclmCHhE2tkAfIhlXfXrWGKwsbKhFtsUqL9FKbbZW_OjeTw7_sxsylk3eNoAhZVzY4d3SO4OXCyQSozWPue8PhifYmE4hSGn1i1tEkUUwwuUvtkrLERnqqC1Xt8ByoFMmM10DerD_PQkkzolL0mCElM1FX94piHP',
    tags: ['HOME', 'SCENT'],
    categorySlug: 'fragrance',
    stock: 45,
  },
  {
    title: 'Reserve Cabernet Sauvignon',
    description: 'A deep, complex red from the heart of the Napa Valley.',
    price: 65.00,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDbZu-4FW2-XqaCkkuIgVbEAq8IflmLV6IAYgdqPQLXqANvqDSSe46a-9IRgv8qOwx673b6k4eRZPDvaCI3MZiqtip5Wxe0s7aFAz0DHz8z0yMhZhog_b_33i4tLZX5N21caura_PuPoCSjyVU-73jqpsJyu0v2rr6M1lICS-Z-HtsfykU3sZyiY3X1w-PxJbooI6zur7PxCVr0VDiFQWhOD4d-Wwl-6aYreakLXBpD0yx1Ur-zNNloFfha55h1u_SRWFY-i52Nct7j',
    tags: ['WINE', 'GIFT'],
    categorySlug: 'wines',
    stock: 30,
  },
  {
    title: 'Woven Wicker Basket',
    description: 'A classic, high-quality wicker basket for artisanal hampers.',
    price: 45.00,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMKqrZkIP1jfObCv-h-l-qsaTSuoDnXr_BNbjOVTKTs07bO5YGPpA6tCblCs_tK6h-2Hzgt8ZwvTUfLskoT6nIiCiN0NRgtLZetz5hlB07m2NsdjbOWKjVd8fvj6_Jx28CssGYCDkC-baPCKb_DOVFESddSScPFlrfWKfNq4NjAzsZplQoXdXCuOl2L9xyeEu4QfsBZVW7FANYDe9LTOX5p0-yP7oLd5rFhvLu4XmqAc9gwliGHWtZUfecIHIwjRnWJGwiUsbFD-kK',
    categorySlug: 'vessel',
    stock: 50,
  }
];

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Category.deleteMany({});

    console.log('🗑️ Existing data cleared.');

    // Create Admin User
    await User.create({
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@velvetandgilt.com',
      username: 'admin',
      password: 'AdminPassword123!',
      role: 'admin'
    });

    console.log('👤 Admin user created.');

    // Create Categories
    const createdCategories = await Category.insertMany(categories);
    console.log('📁 Categories created.');

    // Map raw products to include category references
    const finalProducts = rawProducts.map(p => {
      const cat = createdCategories.find(c => c.slug === p.categorySlug);
      const { categorySlug, ...rest } = p;
      return {
        ...rest,
        category: cat ? cat._id : null,
        status: 'active'
      };
    });

    // Create Products
    await Product.insertMany(finalProducts);
    console.log(`📦 ${finalProducts.length} products seeded with category links.`);

    console.log('✅ Seeding completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedData();
