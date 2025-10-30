import User from "../../schemas/userSchema.js";
import sendRes from "../../utils/responseHandler.js";
import genOTP from "../../utils/genOTP.js";

async function resendOTP(req, res) {
  try {
    const { email } = req.body;

    const checkEmail = await User.findOne({ email });

    if (!checkEmail) return sendRes(res, 400, "Email not found.");

    const otpSent = await genOTP({
      userId: checkEmail._id,
      email: checkEmail.email,
    });

    if (otpSent) {
      return sendRes(
        res,
        200,
        "OTP sent successfully. Please verify to reset your password."
      );
    } else {
      return sendRes(res, 500, "Failed to send OTP email.");
    }
  } catch (error) {
    console.error("Resend OTP Error:", error);
    sendRes(res, 500, "Error resending OTP.");
  }
}

export default resendOTP;
