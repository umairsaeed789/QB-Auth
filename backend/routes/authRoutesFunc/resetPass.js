import bcrypt from "bcryptjs";
import User from "../../schemas/userSchema.js";
import sendRes from "../../utils/responseHandler.js";
import { hashPassword } from "../../utils/encryptUtils.js";

async function resetPass(req, res) {
  try {
    const { email, password, confirm } = req.body;

    console.log("req.body", req.body);

    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return sendRes(res, 404, "User not found");
    }

    if (password !== confirm) {
      sendRes(res, 404, "Password do not match.");
    }

    const hashedPassword = await hashPassword(password);

    await User.findOneAndUpdate(
      { email },
      { password: hashedPassword }
      // { new: true }
    );

    sendRes(res, 200, "Password updated successfully.");
  } catch (error) {
    console.error("Error updating password:", error);
    sendRes(res, 500, "Internal server error");
  }
}

export default resetPass;
