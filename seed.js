require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Pillar = require('./models/Pillar');
const AdminUser = require('./models/AdminUser');

const DEFAULT_PILLARS = [
  {
    title: "Mother's Love Home & Foster Care",
    icon: 'home',
    shortDescription: 'Safe shelter, nutrition, healthcare, and family-based care for resident orphans and foster children.',
    fullDetails: 'Provides family-style housing, meals, medical support, and foster care coordination in Jinja, Uganda.',
    order: 1,
    published: true,
  },
  {
    title: 'Vocational & Life Skills Training',
    icon: 'wrench',
    shortDescription: 'Hands-on training in fashion design, electrical installation, hotel management, nursing, and construction.',
    fullDetails: 'Equips youth with practical trades and mentorship to build sustainable livelihoods.',
    order: 2,
    published: true,
  },
  {
    title: 'Community Outreach & Family Support',
    icon: 'heart',
    shortDescription: 'Counseling, rescue from neglect and malnutrition, and practical aid for struggling families in Jinja.',
    fullDetails: 'Works directly with local households to strengthen family stability and child welfare.',
    order: 3,
    published: true,
  },
  {
    title: 'Agricultural Sustainability',
    icon: 'sprout',
    shortDescription: 'Cultivating land in Kamuli to harvest maize and reduce food costs for the feeding program.',
    fullDetails: 'Supports long-term food security for the home and school kitchen.',
    order: 4,
    published: true,
  },
  {
    title: 'Spiritual & Personal Growth',
    icon: 'book',
    shortDescription: 'Weekly prayer sessions, debates, counseling, and Christian discipleship across the community.',
    fullDetails: 'Builds character, confidence, and mentorship alongside academic and practical care.',
    order: 5,
    published: true,
  },
];

async function run() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is required in .env');
  }

  await mongoose.connect(process.env.MONGODB_URI);

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@siitanest.org').toLowerCase().trim();
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMeNow123!';
  const existingAdmin = await AdminUser.findOne({ email: adminEmail });

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await AdminUser.create({ email: adminEmail, passwordHash, role: 'admin' });
    console.log(`Created admin account: ${adminEmail}`);
  } else {
    console.log(`Admin account already exists: ${adminEmail}`);
  }

  const count = await Pillar.countDocuments();
  if (count === 0) {
    await Pillar.insertMany(DEFAULT_PILLARS);
    console.log(`Seeded ${DEFAULT_PILLARS.length} core pillars.`);
  } else {
    console.log(`Pillars collection already has ${count} records; skipping seed.`);
  }

  await mongoose.disconnect();
}

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
