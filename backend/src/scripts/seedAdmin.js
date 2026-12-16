import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../models/User.js';

if (!process.env.MONGODB_URI || !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
  throw new Error('Set MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD in .env before seeding.');
}
await mongoose.connect(process.env.MONGODB_URI);
const existing = await User.findOne({ email: process.env.ADMIN_EMAIL.toLowerCase() });
if (existing) {
  console.log('An account with ADMIN_EMAIL already exists. No changes made.');
} else {
  await User.create({
    name: process.env.ADMIN_NAME || 'Administrator',
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD,
    role: 'admin'
  });
  console.log('Administrator account created.');
}
await mongoose.disconnect();
