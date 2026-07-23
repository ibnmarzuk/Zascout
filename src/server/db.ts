import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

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
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
  }
};
