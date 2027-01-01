// Signed, HttpOnly session cookie, so only signed-in visitors can spend API quota.
import { createHmac, timingSafeEqual } from "node:crypto";

const COOKIE = "wa_session";
const MAX_AGE_SECONDS = 30 * 24 * 60 * 60;

const sign = (payload) => {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("SESSION_SECRET must be at least 32 characters");
  return createHmac("sha256", secret).update(payload).digest("base64url");
};

const cookie = (request, value, maxAge) => {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${COOKIE}=${value}; Path=/api; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
};

export const createSession = (request, userId) => {
  const expiresAt = Date.now() + MAX_AGE_SECONDS * 1000;
  const payload = `${Buffer.from(userId).toString("base64url")}.${expiresAt}`;
  return {
    expiresAt,
    cookie: cookie(request, `${payload}.${sign(payload)}`, MAX_AGE_SECONDS),
  };
};

export const clearSession = (request) => cookie(request, "", 0);

export const hasSession = (request) => {
  const value = request.headers
    .get("cookie")
    ?.split(/;\s*/)
    .find((part) => part.startsWith(`${COOKIE}=`))
    ?.slice(COOKIE.length + 1);
  const [user, expiresAt, signature] = value?.split(".") ?? [];
  if (!signature || !(Number(expiresAt) > Date.now())) return false;

  const expected = Buffer.from(sign(`${user}.${expiresAt}`));
  const actual = Buffer.from(signature);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
};
