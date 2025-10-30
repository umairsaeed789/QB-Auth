// import nodemailer from "nodemailer";
import OTP from "../schemas/otpSchema.js";
import randomOtpGen from "./randomOtpGen.js";
import sendRes from "./responseHandler.js";
import sendEmail from "./sendEmail.js";

async function genOTP(newUser, type = "signUp") {
  try {
    const otp = randomOtpGen();
    const otpData = {
      otp,
      user_id: newUser.userId,
      firstName: newUser.firstName,
      type,
      isUsed: false,
    };
    console.log("ssss", otpData.otp);

    await OTP.create(otpData);

    await sendEmail(newUser.email, type, otpData.firstName, otpData.otp);

    return true;
  } catch (err) {
    console.error("Error saving OTP to DB:", err.message);
    return false;
  }
}

export default genOTP;
