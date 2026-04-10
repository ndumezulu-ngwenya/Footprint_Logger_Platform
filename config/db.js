const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    console.log('⏳ Attempting to reach MongoDB Atlas...');
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000, // Increased to 10s for slower DNS
      socketTimeoutMS: 45000,
    });
    console.log(`🍃 MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Database Connection Error: ${error.message}`);
    if (error.name === 'MongooseServerSelectionError') {
      console.warn('👉 Tip: Check if your ISP or Firewall is blocking Port 27017. Try a mobile hotspot to verify.');
    }
  }
};

module.exports = connectDB;