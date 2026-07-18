import { motion } from "motion/react";
import PlaceCardItem from "./PlaceCardItem";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

export default function PlacesToVisit({ trip }) {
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
      <div>
        {trip?.tripData?.itinerary &&
          Object.keys(trip.tripData.itinerary)
            .sort()
            .map((dayKey, index) => {
              const dayData = trip.tripData.itinerary[dayKey];

              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  transition={{ delay: index * 0.1 }}
                  className="grid grid-cols-[60px_1fr] md:grid-cols-[90px_1fr] gap-6 py-8 border-b border-wa-hairline"
                >
                  <div className="font-serif italic text-3xl md:text-4xl text-wa-hairline">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div>
                    {Array.isArray(dayData.places) &&
                      dayData.places.map((place, placeIndex) => (
                        <PlaceCardItem key={placeIndex} place={place} />
                      ))}
                  </div>
                </motion.div>
              );
            })}
      </div>
    </motion.div>
  );
}
