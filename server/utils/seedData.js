import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Donation from '../models/Donation.js';
import Notification from '../models/Notification.js';
import StatusHistory from '../models/StatusHistory.js';
import QRVerification from '../models/QRVerification.js';
import DonationSchedule from '../models/DonationSchedule.js';
import AdminLog from '../models/AdminLog.js';
import connectDB from '../config/db.js';

dotenv.config();
connectDB();

const hashPass = async (pass) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(pass, salt);
};

const seedData = async () => {
  try {
    await User.deleteMany();
    await Donation.deleteMany();
    await Notification.deleteMany();
    await StatusHistory.deleteMany();
    await QRVerification.deleteMany();
    await DonationSchedule.deleteMany();
    await AdminLog.deleteMany();

    // Admin password (pre-save hook will hash this)
    await User.create({ name: 'Admin', email: 'admin@resqfood.com', password: 'admin123', role: 'admin' });

    // Donors (use plain text so model hook hashes them during creation)
    const donorsData = [
      { name: 'Taj Hotel', email: 'taj@example.com', password: 'donor123', role: 'donor', profile: { businessType: 'hotel', city: 'Mumbai', latitude: 18.9220, longitude: 72.8347 } },
      { name: 'Fresh Bakery', email: 'bakery@example.com', password: 'donor123', role: 'donor', profile: { businessType: 'bakery', city: 'Delhi', latitude: 28.6139, longitude: 77.2090 } },
      { name: 'BigBazaar', email: 'bigbazaar@example.com', password: 'donor123', role: 'donor', profile: { businessType: 'supermarket', city: 'Bangalore', latitude: 12.9716, longitude: 77.5946 } },
      { name: 'Cafe Coffee Day', email: 'ccd@example.com', password: 'donor123', role: 'donor', profile: { businessType: 'cafeteria', city: 'Pune', latitude: 18.5204, longitude: 73.8567 } },
      { name: 'Haldirams', email: 'haldirams@example.com', password: 'donor123', role: 'donor', profile: { businessType: 'restaurant', city: 'Hyderabad', latitude: 17.3850, longitude: 78.4867 } }
    ];
    const donors = await Promise.all(donorsData.map(d => User.create(d)));

    // NGOs (use plain text so model hook hashes them during creation)
    const ngosData = [
      { name: 'Feeding India Foundation', email: 'feedingindia@example.com', password: 'ngo123', role: 'ngo', isVerified: true, profile: { capacity: 500, city: 'Mumbai', foodTypesAccepted: ['cooked', 'raw'] } },
      { name: 'Roti Bank Mumbai', email: 'rotibank@example.com', password: 'ngo123', role: 'ngo', isVerified: true, profile: { capacity: 1000, city: 'Mumbai', foodTypesAccepted: ['cooked'] } },
      { name: 'Akshaya Patra Bangalore', email: 'akshaya@example.com', password: 'ngo123', role: 'ngo', isVerified: true, profile: { capacity: 5000, city: 'Bangalore', foodTypesAccepted: ['raw'] } },
      { name: 'Robin Hood Army Delhi', email: 'rha@example.com', password: 'ngo123', role: 'ngo', isVerified: true, profile: { capacity: 300, city: 'Delhi', foodTypesAccepted: ['cooked', 'packaged'] } },
      { name: 'Annakshetra Pune', email: 'annakshetra@example.com', password: 'ngo123', role: 'ngo', isVerified: true, profile: { capacity: 200, city: 'Pune', foodTypesAccepted: ['bakery'] } }
    ];
    const ngos = await Promise.all(ngosData.map(n => User.create(n)));

    const expiryTime = new Date();
    expiryTime.setHours(expiryTime.getHours() + 5);

    const sampleDonations = await Donation.insertMany([
      { donor: donors[0]._id, foodName: 'Buffet Leftovers', category: 'cooked', vegNonVeg: 'veg', quantity: 10, meals: 25, expiryTime, pickupAddress: 'Mumbai' },
      { donor: donors[1]._id, foodName: 'Bread and Pastries', category: 'bakery', vegNonVeg: 'veg', quantity: 5, meals: 15, expiryTime, pickupAddress: 'Delhi' },
      { donor: donors[2]._id, foodName: 'Vegetables', category: 'vegetables', vegNonVeg: 'veg', quantity: 20, meals: 50, expiryTime, pickupAddress: 'Bangalore', status: 'accepted', ngo: ngos[2]._id },
      { donor: donors[3]._id, foodName: 'Sandwiches', category: 'cooked', vegNonVeg: 'nonveg', quantity: 3, meals: 10, expiryTime, pickupAddress: 'Pune', status: 'completed', ngo: ngos[4]._id },
      { donor: donors[4]._id, foodName: 'Sweets', category: 'cooked', vegNonVeg: 'veg', quantity: 2, meals: 5, expiryTime, pickupAddress: 'Hyderabad', status: 'expired' }
    ]);

    console.log('Database seeded successfully');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
