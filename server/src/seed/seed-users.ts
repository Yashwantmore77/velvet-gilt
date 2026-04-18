import dns from 'node:dns';
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '8.8.4.4']);

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import connectDB from '../config/db.js';

dotenv.config();

const firstNames = ['Aarav', 'Vihaan', 'Aditya', 'Saanvi', 'Ananya', 'Diya', 'Arjun', 'Ishan', 'Kavya', 'Myra', 'James', 'Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'Lucas', 'Mia', 'Ethan', 'Isabella'];
const lastNames = ['Sharma', 'Verma', 'Gupta', 'Malhotra', 'Kapoor', 'Singh', 'Patel', 'Smith', 'Johnson', 'Brown', 'Williams', 'Jones', 'Miller', 'Davis', 'Wilson', 'Anderson', 'Taylor', 'Thomas', 'Moore', 'White'];
const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'icloud.com', 'me.com'];

const generateUsers = (count: number) => {
  const users = [];
  for (let i = 0; i < count; i++) {
    const fName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const username = `${fName.toLowerCase()}${lName.toLowerCase()}${Math.floor(Math.random() * 1000)}`;
    const email = `${username}@${domains[Math.floor(Math.random() * domains.length)]}`;
    
    users.push({
      firstName: fName,
      lastName: lName,
      email: email,
      username: username,
      password: 'UserPassword123!',
      role: 'customer',
      isActive: Math.random() > 0.1 // 90% active
    });
  }
  return users;
};

const seedUsers = async () => {
  try {
    await connectDB();
    
    // We don't deleteMany here because we want to keep the admin
    console.log('🌱 Generating 100 customers...');
    const customers = generateUsers(100);
    
    await User.insertMany(customers);
    console.log('✅ 100 customers seeded successfully.');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedUsers();
