import sendRes from "../utils/responseHandler.js";
import User from "../schemas/userSchema.js";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../utils/tokens.js";

async function refereshToken(req, res) {
  try {
    const token = req.cookies?.refereshToken;
    if (!token) return sendRes(res, 401, "No refresh token");

    let payload;
    try {
      payload = verifyRefreshToken(token);
    } catch (error) {
      sendRes(res, 401, "Invalid or expired refresh token");
    }

    const user = await User.findOne(payload.id);
    if (!user) return sendRes(res, 404, "User not found");

    const incomingHash = hashToken(token);
    if (!user.refereshTokenHash || user.refereshTokenHash !== incomingHash) {
      user.refereshTokenHash = null;
      await user.save();
      res.clearCookie("refreshToken");
      return sendRes(res, 401, "Refresh token mismatch");
    }

    const newRefreshToken = generateRefreshToken({ id: user._id });
    const newRefreshHash = hashToken(newRefreshToken);
    user.refereshTokenHash = newRefreshHash;
    await user.save();
    // const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    // const newAccessToken = jwt.sign(
    //   { id: decoded.id },
    //   process.env.JWT_ACCESS_SECRET,
    //   { expiresIn: "15m" }
    // );
    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: process.env.COOKIE_SECURE === "true",
      sameSite: "strict",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    const accessToken = generateAccessToken({ id: user._id });

    return sendRes(res, 200, "Access Token refreshed", {
      accessToken,
    });
  } catch (error) {
    sendRes(res, 401, "Invalid refresh token");
  }
}

export default refereshToken;
