import User from "../../schemas/userSchema.js";
import sendRes from "../../utils/responseHandler.js";

async function signOut(req, res) {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) return sendRes(res, 400, "No refresh token");

    const user = await User.findOne({ refereshTokenHash: { $ne: null } });
    if (!user) return sendRes(res, 404, "User not found");

    user.refereshTokenHash = null;
    await user.save();

    res.clearCookie("refreshToken", {
      httpOnly: true,
      sameSite: "strict",
      secure: false,
    });
    return sendRes(res, 200, "Logged out successfully", { success: true });
  } catch (err) {
    console.error("logout error:", err);
    return sendRes(res, 500, "Internal server error");
  }
}

export default signOut;
