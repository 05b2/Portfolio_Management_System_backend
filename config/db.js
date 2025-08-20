// config/db.js (Updated)
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
    
    // Create default admin user if none exists
    

    
    const adminExists = await User.findOne({ role: 'admin' });
    if (!adminExists && process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
      const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
      await User.create({
        email: process.env.ADMIN_EMAIL,
        passwordHash: hashedPassword,
        role: 'admin'
      });
      console.log("✅ Default admin user created");
    }
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

