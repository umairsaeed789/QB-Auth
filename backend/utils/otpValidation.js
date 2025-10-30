import { body, validationResult } from "express-validator";
import sendRes from "./responseHandler.js";

const otpValidation = [
  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format"),

  body("otp")
    .isString()
    // .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("OTP must be 6 digits"),
  body("type")
    .optional()
    .isIn(["signUp", "reset", "resend"])
    .withMessage("Invalid type"),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendRes(res, 400, "Express Validation failed", errorMessages);
    }
    next();
  },
];

export default otpValidation;
