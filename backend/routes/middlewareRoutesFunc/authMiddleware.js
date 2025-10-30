import sendRes from "../../utils/responseHandler.js";
import { verifyAccessToken } from "../../utils/tokens.js";

export default function authMiddleware(req, res, next) {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith("Bearer ")) {
      return sendRes(res, 401, "Missing token");
    }

    const token = auth.split(" ")[1];
    try {
      const payload = verifyAccessToken(token);
      req.user = { id: payload.id, email: payload.email };
      return next();
    } catch (err) {
      return sendRes(res, 401, "Invalid or expired access token");
    }
  } catch (err) {
    console.error("authMiddleware error:", err);
    return sendRes(res, 500, "Internal server error");
  }
}
