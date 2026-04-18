import dns from 'node:dns';
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '8.8.4.4']);

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import connectDB from '../config/db.js';

dotenv.config();

const categoryPrefixes = ['Luxury', 'Artisan', 'Vintage', 'Modern', 'Classic', 'Royal', 'Bespoke', 'Handcrafted', 'Imperial', 'Gourmet'];
const categoryTypes = ['Collections', 'Essentials', 'Delights', 'Treasures', 'Selections', 'Vaults', 'Series', 'Hampers', 'Accents', 'Finesse'];
const icons = ['inventory_2', 'cardboard_box', 'cookie', 'auto_awesome', 'wine_bar', 'restaurant', 'loyalty', 'diamond', 'spa', 'celebration'];

const productAdjectives = ['Midnight', 'Golden', 'Silver', 'Velvet', 'Silk', 'Emerald', 'Ruby', 'Sapphire', 'Opal', 'Quartz', 'Ebony', 'Ivory', 'Amber', 'Copper', 'Bronze'];
const productNouns = ['Soiree', 'Retreat', 'Collection', 'Selection', 'Essence', 'Heritage', 'Legacy', 'Symphony', 'Opus', 'Curation', 'Gala', 'Festival', 'Ensemble', 'Affair', 'Ritual'];

const generateSlug = (text: string) => text.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

const seedLargeData = async () => {
  try {
    await connectDB();

    console.log('🗑️ Cleaning existing products and categories...');
    await Product.deleteMany({});
    await Category.deleteMany({});

    console.log('📂 Generating 50 categories...');
    const categoriesData = [];
    const usedCategoryNames = new Set();

    while (categoriesData.length < 50) {
      const name = `${categoryPrefixes[Math.floor(Math.random() * categoryPrefixes.length)]} ${categoryTypes[Math.floor(Math.random() * categoryTypes.length)]}`;
      if (!usedCategoryNames.has(name)) {
        usedCategoryNames.add(name);
        categoriesData.push({
          name,
          slug: generateSlug(name) + '-' + categoriesData.length,
          icon: icons[Math.floor(Math.random() * icons.length)],
          type: Math.random() > 0.5 ? 'system' : 'custom',
          description: `A premium collection of ${name.toLowerCase()} items for the discerning curator.`
        });
      }
    }

    const createdCategories = await Category.insertMany(categoriesData);
    console.log(`✅ ${createdCategories.length} categories created.`);

    console.log('📦 Generating 200 products...');
    const productsData = [];
    for (let i = 0; i < 200; i++) {
      const name = `${productAdjectives[Math.floor(Math.random() * productAdjectives.length)]} ${productNouns[Math.floor(Math.random() * productNouns.length)]} #${i + 1}`;
      const category = createdCategories[Math.floor(Math.random() * createdCategories.length)];
      
      productsData.push({
        title: name,
        description: `Experience the luxury of our ${name}. Carefully curated and handcrafted for a premium gifting experience.`,
        price: Math.floor(Math.random() * 450) + 25,
        imageUrl: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=500&auto=format&fit=crop', // Placeholder luxury gift box
        tags: ['PREMIUM', 'LUXURY', 'GIFT'],
        badge: Math.random() > 0.8 ? 'Bestseller' : Math.random() > 0.9 ? 'New' : '',
        category: category._id,
        stock: Math.floor(Math.random() * 100) + 10,
        status: 'active'
      });
    }

    await Product.insertMany(productsData);
    console.log(`✅ 200 products created and linked.`);

    console.log('✨ Data seeding completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedLargeData();
