import User from "../../schemas/userSchema.js";
import sendRes from "../../utils/responseHandler.js";
import { comparePassword } from "../../utils/encryptUtils.js";
import {
  generateAccessToken,
  generateRefreshToken,
  hashToken,
} from "../../utils/tokens.js";

async function signIn(req, res) {
  try {
    const { email, password, rememberMe } = req.body;

    const existingUser = await User.findOne({ email });
    if (!existingUser) return sendRes(res, 400, "Invalid user.");

    const isMatch = await comparePassword(password, existingUser.password);
    if (!isMatch) return sendRes(res, 400, "Invalid password.");

    if(!existingUser.isVerified){
      return sendRes(res, 403, "Account not verified")
    }

    const accessToken = generateAccessToken({ id: existingUser._id });

    const refreshToken = generateRefreshToken({ id: existingUser._id });
    const refreshHash = hashToken(refreshToken);
    existingUser.refereshTokenHash = refreshHash;
    await existingUser.save();

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true, // true if https/ngrok/production
      sameSite: "none", // needed for cross-site cookies
      path: "/", // cookie valid everywhere
      maxAge: rememberMe ? 30 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000, // <-- here
    });

    return res.json({
      success: true,
      accessToken,
      message: "Login successful",
    });
  } catch (error) {
    console.error("SignIn Error:", error);
    sendRes(res, 500, "SignIn Error");
  }
}

export default signIn;
