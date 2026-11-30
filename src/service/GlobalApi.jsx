import axios from "axios";

const BASE_URL = "https://places.googleapis.com/v1/places:searchText";

export const PHOTO_REF_URL =
  "https://places.googleapis.com/v1/{NAME}/media?maxHeightPx=600&maxWidthPx=600&key=" +
  import.meta.env.VITE_GOOGLE_MAP_API_KEY;

const config = {
  headers: {
    "Content-Type": "application/json",
    "X-Goog-Api-Key": import.meta.env.VITE_GOOGLE_MAP_API_KEY,
    "X-Goog-FieldMask": ["places.photos", "places.displayName", "places.id"],
  },
};

// Caches the request itself (not just the response), so concurrent callers share one call.
const photoCache = new Map();

export const GetPlaceDetails = (data) => {
  const key = data.textQuery;
  if (photoCache.has(key)) return photoCache.get(key);
  const request = axios.post(BASE_URL, data, config).catch((error) => {
    photoCache.delete(key);
    throw error;
  });
  photoCache.set(key, request);
  return request;
};
