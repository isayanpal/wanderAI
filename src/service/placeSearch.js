// Destination search on Photon (OpenStreetMap data). No API key; the public server is fair-use only.
const PHOTON_URL = "https://photon.komoot.io/api/";
const MAX_RESULTS = 6;

const cache = new Map();

const toLabel = ({ name, state, country }) =>
  [...new Set([name, state, country].filter(Boolean))].join(", ");

const toOptions = ({ features }) => {
  const options = new Map();
  for (const { properties } of features) {
    // "house" slips through the place filter but is never a destination.
    // A comma in the name means a postal address was entered as a place.
    const { name, osm_value } = properties;
    if (!name || name.includes(",") || osm_value === "house") continue;
    const label = toLabel(properties);
    if (!options.has(label)) {
      options.set(label, { label, value: `${properties.osm_type}${properties.osm_id}` });
    }
  }
  return [...options.values()].slice(0, MAX_RESULTS);
};

export const searchDestinations = (input) => {
  const query = input.trim();
  const key = query.toLowerCase();
  if (cache.has(key)) return cache.get(key);

  // Only places and boundaries, so streets, shops and buildings stay out of the list.
  // Ask for more than we show, because duplicate labels collapse.
  const params = new URLSearchParams([
    ["q", query],
    ["lang", "en"],
    ["limit", "15"],
    ["osm_tag", "place"],
    ["osm_tag", "boundary"],
  ]);
  const request = fetch(`${PHOTON_URL}?${params}`, { signal: AbortSignal.timeout(10000) })
    .then((response) => {
      if (!response.ok) throw new Error(`Photon search failed: ${response.status}`);
      return response.json();
    })
    .then(toOptions)
    .catch((error) => {
      cache.delete(key);
      throw error;
    });
  cache.set(key, request);
  return request;
};
