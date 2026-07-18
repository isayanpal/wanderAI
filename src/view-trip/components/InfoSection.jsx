import { GetPlaceDetails } from "@/service/GlobalApi";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const PHOTO_REF_URL =
  "https://places.googleapis.com/v1/{NAME}/media?maxHeightPx=600&maxWidthPx=600&key=" +
  import.meta.env.VITE_GOOGLE_MAP_API_KEY;

export default function InfoSection({ trip }) {
  const [photoUrl, setPhotoUrl] = useState();

  useEffect(() => {
    if (trip) {
      GetPlacePhoto();
    }
  }, [trip]);

  const GetPlacePhoto = async () => {
    const data = {
      textQuery: trip?.userSelection?.location?.label,
    };
    try {
      const res = await GetPlaceDetails(data);
      const PhotoUrl = PHOTO_REF_URL.replace(
        "{NAME}",
        res.data.places[0].photos[1].name
      );
      setPhotoUrl(PhotoUrl);
    } catch (error) {
      console.error("Error fetching place photo:", error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="w-full h-[380px] rounded overflow-hidden mb-[22px]">
        <img
          src={photoUrl || "/demoTrip.webp"}
          alt={trip?.userSelection?.location?.label}
          className="w-full h-full object-cover block"
        />
      </div>

      <div className="flex justify-between items-end flex-wrap gap-4">
        <div>
          <h1 className="font-serif text-4xl md:text-[42px] font-semibold mb-2.5">
            {trip?.userSelection?.location?.label}
          </h1>
          <div className="text-[13px] text-wa-muted uppercase tracking-[0.08em]">
            {trip?.userSelection?.noOfDays} Days &middot;{" "}
            {trip?.userSelection?.budget} Budget &middot;{" "}
            {trip?.userSelection?.traveler} Travelers
          </div>
        </div>

        <Link
          to={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            trip?.userSelection?.location?.label
          )}`}
          target="_blank"
          className="text-sm font-semibold text-wa-ink border-b border-wa-accent pb-0.5"
        >
          View map &rarr;
        </Link>
      </div>
    </motion.div>
  );
}
