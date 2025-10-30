import { Router } from "express";
import signUp from "./mainRoutesFunc/signUp.js";
import signIn from "./mainRoutesFunc/signIn.js";
import signUpValidation from "../utils/signUpValidation.js";
import signInValidation from "../utils/signInValidation.js";
import signOut from "./mainRoutesFunc/signOut.js";
import getUserPagination from "./paginationFunc/getUserPagination.js";

const router = Router();

router.post("/signUp", signUpValidation, signUp);
router.post("/signIn", signInValidation, signIn);
router.post("/signOut", signOut);
router.get("/getUserPagination", getUserPagination);

export default router;
