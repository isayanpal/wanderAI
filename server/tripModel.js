import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";

// Tried in order. Google often answers "high demand" for one model while another is free.
const MODELS = ["gemini-3.6-flash", "gemini-3.8-flash", "gemini-3.5-flash-lite"];
const BUSY = new Set([429, 503]);

const string = { type: SchemaType.STRING };
const number = { type: SchemaType.NUMBER };
const object = (properties) => ({
  type: SchemaType.OBJECT,
  properties,
  required: Object.keys(properties),
});
const array = (items) => ({ type: SchemaType.ARRAY, items });

const geoCoordinates = object({ latitude: number, longitude: number });

// The field names here are the ones the trip page reads. The schema makes the model use them.
const responseSchema = object({
  hotel_options: array(
    object({
      hotelName: string,
      hotelAddress: string,
      price: string,
      rating: number,
      description: string,
      geoCoordinates,
    })
  ),
  itinerary: array(
    object({
      theme: string,
      bestTimeToVisit: string,
      places: array(
        object({
          placeName: string,
          placeDetails: string,
          geoCoordinates,
          ticketPricing: string,
          timeToTravel: string,
        })
      ),
    })
  ),
});

const buildPrompt = ({ location, noOfDays, traveler, budget }) =>
  `Generate a travel plan for location: ${location}, for ${noOfDays} days, for ${traveler} traveller(s) with a ${budget} budget. ` +
  "Suggest 3 to 6 hotel options. " +
  `The itinerary must contain exactly ${noOfDays} entries, one per day, in order, and each day must list 3 to 4 places. ` +
  "Include nearby day trips rather than repeating places. " +
  "Give real places with accurate coordinates, and say the best time to visit each day. " +
  "Give each day a short theme without the day number.";

const generate = async (prompt) => {
  const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  for (const [attempt, model] of MODELS.entries()) {
    try {
      const result = await client
        .getGenerativeModel({
          model,
          generationConfig: {
            responseMimeType: "application/json",
            responseSchema,
            maxOutputTokens: 65536,
            // Planning needs little reasoning, and long trips must finish inside the function time limit.
            thinkingConfig: { thinkingLevel: "low" },
          },
        })
        .generateContent(prompt);
      return JSON.parse(result.response.text());
    } catch (error) {
      if (!BUSY.has(error.status) || attempt === MODELS.length - 1) throw error;
      console.warn(`${model} is busy, trying ${MODELS[attempt + 1]}`);
    }
  }
};

// The app stores days as { day1, day2, ... }; a schema can only describe them as a list.
export const generateTrip = async (details) => {
  const { hotel_options, itinerary } = await generate(buildPrompt(details));
  return {
    hotel_options,
    itinerary: Object.fromEntries(
      itinerary.slice(0, details.noOfDays).map((day, i) => [`day${i + 1}`, day])
    ),
  };
};
