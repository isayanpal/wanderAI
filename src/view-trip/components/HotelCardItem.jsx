import { GetPlaceDetails, PHOTO_REF_URL } from "@/service/GlobalApi";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function HotelCardItem({ hotel }) {
  const [photoUrl, setPhotoUrl] = useState();

  useEffect(() => {
    if (hotel) {
      GetPlacePhoto();
    }
  }, [hotel]);

  const GetPlacePhoto = async () => {
    const data = {
      textQuery: hotel?.hotelName,
    };
    try {
      const res = await GetPlaceDetails(data);
      const PhotoUrl = PHOTO_REF_URL.replace(
        "{NAME}",
        res.data.places[0]?.photos?.[0]?.name
      );
      setPhotoUrl(PhotoUrl);
    } catch (error) {
      console.error("Error fetching hotel photo:", error);
    }
  };

  return (
    <Link
      to={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        hotel?.hotelName + "," + hotel?.hotelAddress
      )}`}
      target="_blank"
      className="block h-full"
    >
      <div className="group h-full flex flex-col">
        <div className="relative aspect-[16/10] rounded-[3px] overflow-hidden mb-3.5">
          <motion.img
            src={photoUrl || "/demoTrip.webp"}
            alt={hotel?.hotelName}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
          {/* Rating Badge */}
          <div className="absolute top-2.5 right-2.5 bg-wa-bg/85 px-2 py-[3px] rounded-[3px] flex items-center gap-1">
            <span className="text-wa-accent-2 text-[10px]">★</span>
            <span className="text-wa-ink text-xs font-bold">
              {hotel?.rating}
            </span>
          </div>
        </div>

        <h3 className="font-bold text-[15px] mb-1 text-wa-ink">
          {hotel?.hotelName}
        </h3>
        <div className="text-[13px] text-wa-accent">{hotel?.price}</div>
      </div>
    </Link>
  );
}
