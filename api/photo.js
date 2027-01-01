import { isCrossSite, json } from "../server/http.js";
import { hasSession } from "../server/session.js";

const PLACES_URL = "https://places.googleapis.com/v1";
const MAX_QUERY_LENGTH = 200;

// First Google Places photo for a text search. Returns a Google image URL that carries no key.
const findPhoto = async (textQuery) => {
  const headers = { "X-Goog-Api-Key": process.env.GOOGLE_MAPS_API_KEY };

  const search = await fetch(`${PLACES_URL}/places:searchText`, {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json", "X-Goog-FieldMask": "places.photos" },
    body: JSON.stringify({ textQuery }),
  });
  if (!search.ok) throw new Error(`Places search failed: ${search.status}`);
  const name = (await search.json()).places?.[0]?.photos?.[0]?.name;
  if (!name) return null;

  const media = await fetch(
    `${PLACES_URL}/${name}/media?maxHeightPx=600&maxWidthPx=600&skipHttpRedirect=true`,
    { headers }
  );
  if (!media.ok) throw new Error(`Place photo failed: ${media.status}`);
  return (await media.json()).photoUri ?? null;
};

export async function GET(request) {
  if (isCrossSite(request)) return json({ error: "Forbidden" }, 403);
  if (!hasSession(request)) return json({ error: "Sign in required" }, 401);

  const query = new URL(request.url).searchParams.get("q")?.trim();
  if (!query || query.length > MAX_QUERY_LENGTH) return json({ error: "Invalid query" }, 400);

  try {
    const photoUri = await findPhoto(query);
    // Private browser cache: a reload within the hour costs no Google quota.
    return json({ photoUri }, 200, { "Cache-Control": "private, max-age=3600" });
  } catch (error) {
    console.error(error);
    return json({ error: "Photo unavailable" }, 502);
  }
}
