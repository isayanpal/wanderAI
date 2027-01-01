import { usePlacePhoto } from "@/hooks/usePlacePhoto";

export default function PlaceCardItem({ place, index, active, onHover }) {
  const { photoUrl } = usePlacePhoto(place?.placeName);

  return (
    <div
      className="grid grid-cols-[28px_130px_1fr] gap-5 items-center py-3.5"
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
    >
      <span
        className={`font-serif italic text-2xl transition-colors ${
          active ? "text-wa-accent" : "text-wa-muted-2"
        }`}
      >
        {index + 1}
      </span>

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
    </div>
  );
}
