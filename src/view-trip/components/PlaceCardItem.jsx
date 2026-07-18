import { GetPlaceDetails, PHOTO_REF_URL } from "@/service/GlobalApi";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function PlaceCardItem({ place }) {
  const [photoUrl, setPhotoUrl] = useState();

  useEffect(() => {
    if (place) {
      GetPlacePhoto();
    }
  }, [place]);

  const GetPlacePhoto = async () => {
    const data = {
      textQuery: place?.placeName,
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
    }
  };

  return (
    <Link
      to={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        place?.placeName
      )}`}
      target="_blank"
      className="group grid grid-cols-[130px_1fr_auto] gap-5 items-center py-3.5"
    >
      <div className="w-[130px] h-[84px] rounded-[3px] overflow-hidden">
        <img
          src={photoUrl || "/demoTrip.webp"}
          alt={place?.placeName}
          className="w-full h-full object-cover"
        />
      </div>

      <div>
        <div className="font-bold text-base mb-1 text-wa-ink">
          {place?.placeName}
        </div>
        <p className="text-[13px] text-wa-muted leading-relaxed line-clamp-2">
          {place?.placeDetails}
        </p>
      </div>

      <span className="text-xl text-wa-muted-2 group-hover:text-wa-accent transition-colors">
        &rarr;
      </span>
    </Link>
  );
}
