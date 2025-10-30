import { Router } from "express";
// import cookieParser from "cookie-parser";
import verifyOTP from "./authRoutesFunc/verifyOTP.js";
import resendOTP from "./authRoutesFunc/resendOTP.js";
import forgetPass from "./authRoutesFunc/forgetPass.js";
import resetPass from "./authRoutesFunc/resetPass.js";
// import rememberMe from "../functions/rememberMe.js";
import refereshToken from "../functions/refereshToken.js";
// import logout from "../functions/logout.js";
import authMiddleware from "./middlewareRoutesFunc/authMiddleware.js";
// import otpValidation from "../utils/otpValidation.js";

const router = Router();

router.post("/verifyOTP", verifyOTP);
router.post("/resendOTP", resendOTP);
router.post("/forgetPass", forgetPass);
router.post("/resetPass", resetPass);

// router.post("/rememberMe", rememberMe);
router.post("/refereshToken", refereshToken);
// router.post("/logout", authMiddleware, logout);

router.get("/protected", authMiddleware, (req, res) => {
  res.json({ message: `Welcome ${req.user?.email || req.user?.id}` });
});

export default router;
