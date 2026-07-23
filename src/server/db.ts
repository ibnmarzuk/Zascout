import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import bcrypt from "bcryptjs";
import { User } from "./models/User.js";

let mongoServer: MongoMemoryServer | null = null;

export const connectDB = async () => {
  try {
    let uri = process.env.MONGODB_URI;

    if (!uri) {
      console.log("No MONGODB_URI found in env. Starting MongoMemoryServer...");
      mongoServer = await MongoMemoryServer.create();
      uri = mongoServer.getUri();
    }

    await mongoose.connect(uri);
    console.log(`MongoDB Connected: ${uri.startsWith('mongodb://127.0.0.1') ? 'Memory Server' : 'Remote'}`);

    // Seed default user account if not exists
    const existingUser = await User.findOne({ email: "ibnmarzuk207@gmail.com" });
    if (!existingUser) {
      const hashedPassword = await bcrypt.hash("Abdurry207", 10);
      const seededUser = new User({
        name: "Abdurrahman Marzuk",
        username: "ibnmarzuk207",
        email: "ibnmarzuk207@gmail.com",
        password: hashedPassword,
        hasCompletedOnboarding: true,
        contributorType: "Developer",
        skills: ["React", "TypeScript", "Node.js", "Web3"],
        interests: ["DeFi", "DAO Governance", "Bounties"]
      });
      await seededUser.save();
      console.log("Seeded user account ibnmarzuk207@gmail.com successfully.");
    } else {
      // Ensure password is updated if it was previously set incorrectly
      const hashedPassword = await bcrypt.hash("Abdurry207", 10);
      existingUser.password = hashedPassword;
      await existingUser.save();
      console.log("Updated password for ibnmarzuk207@gmail.com.");
    }
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
  }
};

