import { GetPlaceDetails, PHOTO_REF_URL } from "@/service/GlobalApi";
import { formatTravelers } from "@/lib/trip";
import { ArrowUpRight, Users, Wallet } from "lucide-react";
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
      const photoName = res.data.places?.[0]?.photos?.[0]?.name;
      if (photoName) {
        setPhotoUrl(PHOTO_REF_URL.replace("{NAME}", photoName));
      }
    } catch (error) {
      console.error("Error fetching place photo:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const selection = trip?.userSelection;
  const label = selection?.location?.label;
  const days = selection?.noOfDays;

  return (
    <Link
      to={"/view-trip/" + trip?.id}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-wa-hairline bg-wa-bg transition-all duration-300 hover:-translate-y-1 hover:border-wa-muted-2 hover:shadow-[0_24px_48px_-28px_rgba(15,47,58,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wa-accent"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-wa-surface">
        {isLoading ? (
          <div className="h-full w-full animate-pulse bg-wa-surface" />
        ) : (
          <img
            src={photoUrl || "/demoTrip.webp"}
            alt={label}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        )}
        <span className="absolute left-3.5 top-3.5 rounded-full bg-wa-bg/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-wa-ink backdrop-blur">
          {days} {days == 1 ? "day" : "days"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-3 line-clamp-2 font-serif text-[22px] font-semibold leading-tight text-wa-ink">
          {label}
        </h3>

        <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-wa-muted">
          <span className="inline-flex items-center gap-1.5">
            <Wallet className="size-3.5 text-wa-muted-2" aria-hidden="true" />
            {selection?.budget}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="size-3.5 text-wa-muted-2" aria-hidden="true" />
            {formatTravelers(selection?.traveler)}
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-wa-hairline pt-4">
          <span className="text-sm font-semibold text-wa-ink">View itinerary</span>
          <span className="grid h-8 w-8 place-items-center rounded-full border border-wa-hairline text-wa-ink transition-colors duration-300 group-hover:border-wa-accent group-hover:bg-wa-accent group-hover:text-wa-bg">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
