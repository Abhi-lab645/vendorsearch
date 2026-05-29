const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Vendor = require('./models/Vendor');
const Institution = require('./models/Institution');

const DB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/messconnect';

async function seed() {
  try {
    await mongoose.connect(DB_URI);
    console.log('Connected to DB');

    await User.deleteMany({});
    await Vendor.deleteMany({});
    await Institution.deleteMany({});

    console.log('Cleared existing data');

    const hashedPassword = await bcrypt.hash('password123', 12);

    // Create Institutions
    const instUser1 = new User({ name: 'Inst One', email: 'inst1@example.com', password: hashedPassword, role: 'institution' });
    const instUser2 = new User({ name: 'Inst Two', email: 'inst2@example.com', password: hashedPassword, role: 'institution' });

    const inst1 = new Institution({
      userId: instUser1._id, name: 'Hostel One', type: 'hostel', address: 'Koramangala, Bangalore',
      location: { type: 'Point', coordinates: [77.6245, 12.9279] }, studentCount: 50
    });
    const inst2 = new Institution({
      userId: instUser2._id, name: 'PG Two', type: 'pg', address: 'Indiranagar, Bangalore',
      location: { type: 'Point', coordinates: [77.6412, 12.9784] }, studentCount: 100
    });

    await instUser1.save(); await inst1.save();
    await instUser2.save(); await inst2.save();

    // Create Vendors
    const locations = [
      { name: 'Koramangala Kitchen', coords: [77.6245, 12.9279] },
      { name: 'Indiranagar Meals', coords: [77.6412, 12.9784] },
      { name: 'HSR Food Point', coords: [77.6399, 12.9116] },
      { name: 'Whitefield Mess', coords: [77.7508, 12.9698] },
      { name: 'Jayanagar Tiffin', coords: [77.5831, 12.9254] },
      { name: 'BTM Layout Caterers', coords: [77.6101, 12.9165] }
    ];

    for (let i = 0; i < locations.length; i++) {
      const loc = locations[i];
      const vendorUser = new User({ name: `Vendor ${i}`, email: `vendor${i}@example.com`, password: hashedPassword, role: 'vendor' });
      const slug = loc.name.toLowerCase().replace(/\s+/g, '-') + '-' + i;
      
      const vendor = new Vendor({
        userId: vendorUser._id,
        businessName: loc.name,
        slug,
        address: `${loc.name} Address, Bangalore`,
        location: { type: 'Point', coordinates: loc.coords },
        serviceRadiusKm: 15,
        cuisineTypes: ['North Indian', 'South Indian'],
        mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
        pricePerStudentDay: { min: 80, max: 120 },
        isProfileComplete: true,
        isVerified: true,
        avgRating: 4 + Math.random(),
        totalReviews: Math.floor(Math.random() * 100),
        photos: ['https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=1200']
      });

      await vendorUser.save();
      await vendor.save();
    }

    console.log('Seed completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

seed();
