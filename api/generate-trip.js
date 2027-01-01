import { SelectBudgetOptions, SelectTravelsList } from "../src/constants/options.js";
import { isCrossSite, json, readJson } from "../server/http.js";
import { hasSession } from "../server/session.js";
import { generateTrip } from "../server/tripModel.js";

// The server builds the prompt from checked fields, so this is not an open Gemini proxy.
export async function POST(request) {
  if (isCrossSite(request)) return json({ error: "Forbidden" }, 403);
  if (!hasSession(request)) return json({ error: "Sign in required" }, 401);

  const { location, noOfDays, traveler, budget } = await readJson(request);
  const valid =
    typeof location === "string" &&
    location.trim() !== "" &&
    location.length <= 200 &&
    Number.isInteger(noOfDays) &&
    noOfDays >= 1 &&
    noOfDays <= 30 &&
    SelectTravelsList.some((option) => option.people === traveler) &&
    SelectBudgetOptions.some((option) => option.title === budget);
  if (!valid) return json({ error: "Invalid trip details" }, 400);

  try {
    const trip = await generateTrip({
      location: location.replace(/\s+/g, " ").trim(),
      noOfDays,
      traveler,
      budget,
    });
    return json({ trip });
  } catch (error) {
    console.error("Error generating trip:", error);
    return json({ error: "Failed to generate plan" }, 502);
  }
}
