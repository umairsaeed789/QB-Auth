import mongoose from "mongoose";
import dotenv from "dotenv";
import OTP from "../schemas/otpSchema.js";

dotenv.config();

console.log("⚡ Starting OTP cleanup worker...");

async function connectDB() {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) throw new Error("❌ MONGO_URI is missing in .env");

    await mongoose.connect(uri);
    console.log("📦 MongoDB connected successfully for OTP cleanup.");
  } catch (err) {
    console.error("🚨 MongoDB connection failed:", err.message);
    process.exit(1);
  }
}

async function deleteExpiredOtps() {
  try {
    const now = new Date();
    const result = await OTP.deleteMany({
      isUsed: false,
      expiredAt: { $lt: now },
    });

    if (result.deletedCount > 0) {
      console.log(
        `🧹 Deleted ${
          result.deletedCount
        } expired unverified OTP(s) at ${now.toLocaleTimeString()}`
      );
    } else {
      console.log(
        `✅ No expired unverified OTPs found at ${now.toLocaleTimeString()}`
      );
    }
  } catch (err) {
    console.error("❌ Error while cleaning expired OTPs:", err.message);
  }
}

async function startWorker() {
  await connectDB();
  console.log("🕒 OTP cleanup worker running every 60 minutes...");
  await deleteExpiredOtps(); // Run once immediately
  setInterval(deleteExpiredOtps, 60 * 60 * 1000); // Then run every 5 minutes
}

startWorker();
