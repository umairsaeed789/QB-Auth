import User from "../../schemas/userSchema.js";
import sendRes from "../../utils/responseHandler.js";
import genOTP from "../../utils/genOTP.js";
import { hashPassword } from "../../utils/encryptUtils.js";

async function signUp(req, res) {
  try {
    const { firstName, lastName, dateOfBirth, gender, email, password } =
      req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return sendRes(res, 200, "Email already exist.");
    }

    const hashedPassword = await hashPassword(password);

    try {
      const newUser = await User.create({
        firstName,
        lastName,
        dateOfBirth,
        gender,
        email,
        password: hashedPassword,
        isVerified: false,
      });

      const otpSent = await genOTP(newUser);

      if (otpSent) {
        return sendRes(res, 200, "OTP sent successfully. Please verify.");
      } else {
        return sendRes(res, 500, "Failed to send OTP email.");
      }
    } catch (err) {
      console.error("Error creating new user:", err.message);
    }
  } catch (error) {
    console.error("SignUp Error:", error);
    sendRes(res, 500, `Registration error:  ${error.message}`);
  }
}

export default signUp;
