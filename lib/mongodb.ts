import mongoose from "mongoose";

// Assert the environment variable exists
const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  throw new Error("CRITICAL FAILURE: Please define the MONGODB_URI environment variable inside .env.local");
}

// Next.js hot-reloading caching logic
let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function connectDB() {
  // If a connection already exists, return it immediately
  if (cached.conn) {
    return cached.conn;
  }

  // If no connection promise exists, initialize it
  if (!cached.promise) {
    const opts = {
      bufferCommands: false, // Disable Mongoose buffering for serverless environments
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongooseInstance) => {
      console.log("🟢 SYSTEM LOG: New MongoDB Connection Established.");
      return mongooseInstance;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    console.error("🔴 SYSTEM LOG: MongoDB Connection Failed.", e);
    throw e;
  }

  return cached.conn;
}

export default connectDB;