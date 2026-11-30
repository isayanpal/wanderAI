// "1" -> "1 traveler", "2" -> "2 travelers", "3 to 5 people" stays as saved.
export const formatTravelers = (value) => {
  const text = String(value ?? "").trim();
  if (!text) return "-";
  if (/^\d+$/.test(text)) return `${text} ${text === "1" ? "traveler" : "travelers"}`;
  return text;
};
