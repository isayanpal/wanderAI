import { GetPlaceDetails, PHOTO_REF_URL } from "@/service/GlobalApi";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function UserTripCard({ trip }) {
  const [photoUrl, setPhotoUrl] = useState();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (trip) {
      GetPlacePhoto();
    }
  }, [trip]);

  const GetPlacePhoto = async () => {
    setIsLoading(true);
    const data = {
      textQuery: trip?.userSelection?.location?.label,
    };
    try {
      const res = await GetPlaceDetails(data);
      const PhotoUrl = PHOTO_REF_URL.replace(
        "{NAME}",
        res.data.places[0]?.photos?.[0]?.name
      );
      setPhotoUrl(PhotoUrl);
    } catch (error) {
      console.error("Error fetching place photo:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Link to={"/view-trip/" + trip?.id} className="block w-full h-full group">
      <div className="w-full aspect-[4/3.1] rounded-[3px] overflow-hidden mb-4">
        {isLoading ? (
          <div className="w-full h-full bg-wa-surface animate-pulse" />
        ) : (
          <motion.img
            src={photoUrl || "/demoTrip.webp"}
            alt={trip?.userSelection?.location?.label}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        )}
      </div>

      <div className="text-[11px] tracking-[0.1em] uppercase text-wa-accent font-bold mb-2">
        {trip?.userSelection?.noOfDays} Days &middot;{" "}
        {trip?.userSelection?.budget}
      </div>
      <h3 className="text-[19px] font-bold leading-tight mb-1.5 text-wa-ink">
        {trip?.userSelection?.location?.label}
      </h3>
      <div className="text-[13px] text-wa-muted">
        {trip?.userSelection?.traveler}
      </div>
    </Link>
  );
}
