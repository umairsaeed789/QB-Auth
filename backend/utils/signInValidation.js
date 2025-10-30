import { body, validationResult } from "express-validator";
import sendRes from "./responseHandler.js";

const signInValidation = [

  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format"),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters long"),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const errorMessages = errors.array().map((err) => err.msg);
      return sendRes(res, 400, "Express Validation failed", errorMessages);
    }
    next();
  },
];

export default signInValidation;
