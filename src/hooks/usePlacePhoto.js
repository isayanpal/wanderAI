import { apiFetch } from "@/lib/api";
import { useEffect, useState } from "react";

// Caches the request itself (not just the response), so concurrent callers share one call.
const cache = new Map();

const fetchPhoto = (textQuery) => {
  if (cache.has(textQuery)) return cache.get(textQuery);
  const request = apiFetch(`/api/photo?${new URLSearchParams({ q: textQuery })}`).catch((error) => {
    cache.delete(textQuery);
    throw error;
  });
  cache.set(textQuery, request);
  return request;
};

// First Google Places photo for a text search. `photoUrl` stays empty when there is none,
// so callers can show their placeholder.
export function usePlacePhoto(textQuery) {
  const [result, setResult] = useState({});

  useEffect(() => {
    if (!textQuery) return;
    let active = true;
    fetchPhoto(textQuery)
      .then((data) => data.photoUri)
      .catch((error) => {
        console.error("Error fetching place photo:", error);
        return null;
      })
      .then((url) => {
        if (active) setResult({ textQuery, url });
      });
    return () => {
      active = false;
    };
  }, [textQuery]);

  const settled = result.textQuery === textQuery;
  return {
    photoUrl: settled ? result.url : null,
    isLoading: Boolean(textQuery) && !settled,
  };
}
