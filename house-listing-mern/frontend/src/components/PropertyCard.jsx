
import { useState } from "react";
import {
  MapPin,
  BedDouble,
  House,
  ImageOff,
} from "lucide-react";

export default function PropertyCard({ property }) {
  const [failedImage, setFailedImage] = useState(null);

  const price = Number(property.price);

  const hasPrice =
    property.price !== null &&
    property.price !== undefined &&
    property.price !== "" &&
    Number.isFinite(price) &&
    price >= 0;

  const formattedPrice = hasPrice
    ? new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(price)
    : "Price on request";

  const purpose =
    property.purpose === "Buy"
      ? "For Sale"
      : property.purpose === "Rent"
      ? "For Rent"
      : null;

  const hasImage =
    property.image && failedImage !== property.image;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E4EBE8] bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">

      {/* Property Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#EEF3F1]">

        {hasImage ? (
          <>
            <img
              src={property.image}
              alt={property.title || "Property"}
              loading="lazy"
              onError={() => setFailedImage(property.image)}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-slate-400">

            <div className="rounded-full bg-white/80 p-5">
              <ImageOff size={32} strokeWidth={1.5} />
            </div>

            <span className="text-sm font-medium">
              Image unavailable
            </span>

          </div>
        )}

        {/* Listing Status */}
        {purpose && (
          <span
            className={`absolute left-4 top-4 rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider shadow-sm ${
              property.purpose === "Rent"
                ? "bg-[#D4AF77] text-[#0B3536]"
                : "bg-[#0B3536] text-white"
            }`}
          >
            {purpose}
          </span>
        )}

      </div>

      {/* Property Details */}
      <div className="flex flex-1 flex-col p-6">

        {/* Category */}
        <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#96743C]">

          <House size={14} strokeWidth={1.8} />

          Property Listing

        </div>

        {/* Property Title */}
        <h3 className="mb-3 line-clamp-2 text-xl font-bold leading-snug tracking-tight text-[#0B3536] transition-colors group-hover:text-teal-700">

          {property.title || "Property listing"}

        </h3>

        {/* Location */}
        <div className="mb-6 flex items-start gap-2 text-sm text-slate-500">

          <MapPin
            size={18}
            strokeWidth={1.8}
            className="mt-0.5 shrink-0 text-teal-600"
          />

          <span>
            {property.city || "Location not specified"}
          </span>

        </div>

        {/* Price and Configuration */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#E4EBE8] pt-5">

          <div>

            <p className="mb-1 text-xs font-medium text-slate-400">
              {property.purpose === "Rent"
                ? "Rental price"
                : "Asking price"}
            </p>

            <p className="text-xl font-bold tracking-tight text-[#0B3536] sm:text-2xl">
              {formattedPrice}
            </p>

          </div>

          {property.bhk != null && property.bhk !== "" && (
            <div className="flex items-center gap-2 rounded-xl bg-[#F0F7F5] px-3 py-3">

              <BedDouble
                size={20}
                strokeWidth={1.7}
                className="text-teal-700"
              />

              <span className="whitespace-nowrap text-sm font-semibold text-[#0B3536]">
                {property.bhk} BHK
              </span>

            </div>
          )}

        </div>

      </div>

    </article>
  );
}
