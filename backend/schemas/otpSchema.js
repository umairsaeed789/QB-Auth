import mongoose from "mongoose";

const otpSchema = new mongoose.Schema(
  {
    otp: { type: String, required: true },
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    isUsed: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
    expiredAt: {
      type: Date,
      default: () => Date.now() + 1 * 60 * 1000, // expires in 1 minute
    },
    updatedAt: { type: Date, default: Date.now },
    type: { type: String, enum: ["signUp", "reset"], required: true },
  },
  { timestamps: true }
);

const OTP = mongoose.model("OTP", otpSchema);
export default OTP;
