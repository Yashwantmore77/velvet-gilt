import dns from 'node:dns';
// Force Google DNS — fixes ISP DNS issues with MongoDB Atlas SRV records
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '8.8.4.4']);

import app from './app.js';
import connectDB from './config/db.js';
import env from './config/env.js';

const start = async () => {
  // Connect to MongoDB
  await connectDB();

  // Start Express server
  app.listen(env.PORT, () => {
    console.log(`\n🚀 Velvet & Gilt API running on http://localhost:${env.PORT}`);
    console.log(`   Environment: ${env.NODE_ENV}`);
    console.log(`   Health check: http://localhost:${env.PORT}/api/health\n`);
  });
};

start().catch((err) => {
  console.error('❌ Failed to start server:', err);
  process.exit(1);
});
