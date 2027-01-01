import { isCrossSite, json, readJson } from "../server/http.js";
import { clearSession, createSession } from "../server/session.js";

const TOKEN_INFO_URL = "https://oauth2.googleapis.com/tokeninfo";

// Exchanges a Google access token, issued to this app, for a session cookie.
export async function POST(request) {
  if (isCrossSite(request)) return json({ error: "Forbidden" }, 403);

  const { accessToken } = await readJson(request);
  if (typeof accessToken !== "string" || !accessToken) {
    return json({ error: "Missing access token" }, 400);
  }

  const response = await fetch(`${TOKEN_INFO_URL}?${new URLSearchParams({ access_token: accessToken })}`);
  const token = response.ok ? await response.json() : null;
  // The audience check stops tokens that other apps obtained from being replayed here.
  if (!token?.sub || token.aud !== process.env.VITE_GOOGLE_AUTH_CLIENT_ID) {
    return json({ error: "Invalid sign-in" }, 401);
  }

  const session = createSession(request, token.sub);
  return json({ expiresAt: session.expiresAt }, 200, { "Set-Cookie": session.cookie });
}

export function DELETE(request) {
  if (isCrossSite(request)) return json({ error: "Forbidden" }, 403);
  return json({}, 200, { "Set-Cookie": clearSession(request) });
}
