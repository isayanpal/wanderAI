export const json = (data, status = 200, headers = {}) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store", ...headers } });

// Browsers send Sec-Fetch-Site, so this keeps other websites from calling our API through a visitor.
export const isCrossSite = (request) => {
  const site = request.headers.get("sec-fetch-site");
  return Boolean(site) && site !== "same-origin";
};

export const readJson = async (request) => {
  try {
    return (await request.json()) ?? {};
  } catch {
    return {};
  }
};
