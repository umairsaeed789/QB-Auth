import jwt from "jsonwebtoken";
import crypto from "crypto";

const ACCESS_EXPIRES = process.env.ACCESS_TOKEN_EXPIRES;
const REFRESH_EXPIRES = process.env.REFRESH_TOKEN_EXPIRES;

export function generateAccessToken(payload) {
  return jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
    expiresIn: ACCESS_EXPIRES,
  });
}

export function generateRefreshToken(payload) {
  return jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
    expiresIn: REFRESH_EXPIRES,
  });
}

// Hash refresh token for storing in DB
export function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

// Verify access token (throws if invalid)
export function verifyAccessToken(token) {
  return jwt.verify(token, process.env.JWT_ACCESS_SECRET);
}

// Verify refresh token (throws if invalid)
export function verifyRefreshToken(token) {
  return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
}
