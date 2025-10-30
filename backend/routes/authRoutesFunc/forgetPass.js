import sendRes from "../../utils/responseHandler.js";
import user from "../../schemas/userSchema.js";
import genOTP from "../../utils/genOTP.js";

async function forgetPass(req, res) {
  try {
    const { email } = req.body;

    const existingUser = await user.findOne({ email });

    if (!existingUser) {
      return sendRes(res, 400, "No account is registered with this email.");
    }

    await genOTP(existingUser, "reset");
    return sendRes(res, 200, "OTP sent successfully to your email.", { email });

  } catch (error) {
    console.error("OTP Error:", error);
    sendRes(res, 500, "Error resending OTP.");
  }
}

export default forgetPass;
