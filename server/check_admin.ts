import mongoose from 'mongoose';
import User from './src/models/User.js';
import dotenv from 'dotenv';

import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);

dotenv.config();

async function check() {
  await mongoose.connect(process.env.MONGODB_URI!);
  const admin = await User.findOne({ email: 'admin@velvetandgilt.com' });
  console.log('Found user:', admin ? admin.email : 'NOT FOUND');
  console.log('User Role:', admin ? `'${admin.role}'` : 'N/A');
  console.log('Role type:', typeof admin?.role);
  await mongoose.disconnect();
}

check();
