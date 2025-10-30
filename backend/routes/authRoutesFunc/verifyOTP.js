import OTP from "../../schemas/otpSchema.js";
import User from "../../schemas/userSchema.js";
import sendRes from "../../utils/responseHandler.js";

async function verifyOTP(req, res) {
  try {
    const { otp } = req.body;

    const otpRecord = await OTP.findOne({ otp });
    if (!otpRecord) return sendRes(res, 400, "Invalid OTP");
    
    const userId = otpRecord.user_id;
    const type = otpRecord.type;

    const isExpired = Date.now() - otpRecord.createdAt.getTime() > 60 * 1000;
    if (isExpired) {
      otpRecord.expiredAt = new Date();
      await otpRecord.save();
      if (type === "signUp") {
        await User.findOneAndDelete({ userId: userId });
      }
      return sendRes(res, 400, "OTP expired. Account deleted.");
    }

    otpRecord.isUsed = true;
    await otpRecord.save();

    await User.findOneAndUpdate({ userId: userId }, { isVerified: true });

    const user = await User.findOne({ userId: userId });
    if (!user) return sendRes(res, 400, "User not found");

    return sendRes(res, 200, "OTP verified successfully!", {
      type,
      email: user.email,
    });
  } catch (error) {
    console.error("Verify OTP Error:", error);
    sendRes(res, 500, `Verification error: ${error.message}`);
  }
}

export default verifyOTP;
