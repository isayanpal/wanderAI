import { motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import DayRouteMap from "./DayRouteMap";
import PlaceCardItem from "./PlaceCardItem";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const naturalSort = (a, b) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

export default function PlacesToVisit({ trip }) {
  const itinerary = trip?.tripData?.itinerary;
  const dayKeys = useMemo(
    () => (itinerary ? Object.keys(itinerary).sort(naturalSort) : []),
    [itinerary]
  );

  const [activeDay, setActiveDay] = useState(0);
  const [activePlace, setActivePlace] = useState(null);
  // Days stay mounted once opened, so switching back never re-requests photos.
  const [visited, setVisited] = useState(() => new Set([0]));

  useEffect(() => {
    setActiveDay(0);
    setVisited(new Set([0]));
  }, [trip]);

  if (dayKeys.length === 0) return null;

  const dayIndex = Math.min(activeDay, dayKeys.length - 1);

  const selectDay = (i) => {
    setActiveDay(i);
    setActivePlace(null);
    setVisited((prev) => new Set(prev).add(i));
  };

  return (
    <motion.div
      className="space-y-6"
      initial="initial"
      animate="animate"
      variants={fadeInUp}
    >
      <h2 className="font-serif italic text-2xl font-semibold mb-7 border-b border-wa-hairline pb-4">
        Places to visit
      </h2>

      <div role="tablist" aria-label="Itinerary days" className="flex flex-wrap gap-x-7 gap-y-2">
        {dayKeys.map((key, i) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={i === dayIndex}
            onClick={() => selectDay(i)}
            className={`pb-1 text-sm font-semibold border-b-2 transition-colors ${
              i === dayIndex
                ? "text-wa-ink border-wa-accent"
                : "text-wa-muted border-transparent hover:text-wa-ink"
            }`}
          >
            Day {i + 1}
          </button>
        ))}
      </div>

      {dayKeys.map((key, i) => {
        if (!visited.has(i)) return null;
        const dayData = itinerary[key];
        const places = Array.isArray(dayData?.places) ? dayData.places : [];
        const dayLabel = `Day ${i + 1}`;
        return (
          <div
            key={key}
            role="tabpanel"
            className={`${
              i === dayIndex ? "grid" : "hidden"
            } grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-x-12 gap-y-8 pt-2`}
          >
            <div className="order-2 lg:order-1">
              {dayData?.theme && (
                <p className="font-serif italic text-lg text-wa-muted mb-2">
                  {dayData.theme}
                </p>
              )}
              {places.map((place, j) => (
                <PlaceCardItem
                  key={j}
                  place={place}
                  index={j}
                  active={i === dayIndex && activePlace === j}
                  onHover={setActivePlace}
                />
              ))}
            </div>

            <div className="order-1 lg:order-2">
              <div className="lg:sticky lg:top-8">
                <DayRouteMap
                  places={places}
                  dayLabel={dayLabel}
                  fallbackLabel={trip?.userSelection?.location?.label}
                  activeIndex={i === dayIndex ? activePlace : null}
                  onActiveChange={setActivePlace}
                />
              </div>
            </div>
          </div>
        );
      })}
    </motion.div>
  );
}
