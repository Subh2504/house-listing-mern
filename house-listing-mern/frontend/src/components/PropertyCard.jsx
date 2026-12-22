
import { useState } from "react";
import { MapPin, BedDouble, House } from "lucide-react";

export default function PropertyCard({ property }) {
  const [failedImage, setFailedImage] = useState(null);

  const price = Number(property.price);

  const formattedPrice =
    property.price !== null &&
    property.price !== undefined &&
    property.price !== "" &&
    Number.isFinite(price)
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
    <article className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Property Image */}
      <div className="relative h-64 overflow-hidden bg-slate-100">

        {hasImage ? (
          <img
            src={property.image}
            alt={property.title || "Property"}
            loading="lazy"
            onError={() => setFailedImage(property.image)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-slate-400">
            <House size={40} strokeWidth={1.5} />
            <span className="text-sm">Image unavailable</span>
          </div>
        )}

        {/* Property Status */}
        {purpose && (
          <span className="absolute left-4 top-4 rounded-full bg-[#0B3536] px-4 py-2 text-xs font-semibold text-white shadow-sm">
            {purpose}
          </span>
        )}

      </div>

      {/* Property Information */}
      <div className="p-6">

        {/* Price */}
        <div className="mb-3 text-2xl font-bold tracking-tight text-[#0B3536]">
          {formattedPrice}
        </div>

        {/* Property Title */}
        <h3 className="mb-3 text-lg font-semibold leading-snug text-slate-800">
          {property.title || "Property listing"}
        </h3>

        {/* Location */}
        <div className="mb-5 flex items-center gap-2 text-sm text-slate-500">
          <MapPin
            size={18}
            strokeWidth={1.8}
            className="shrink-0 text-teal-600"
          />

          <span>
            {property.city || "Location not specified"}
          </span>
        </div>

        {/* Property Features */}
        {property.bhk != null && property.bhk !== "" && (
          <div className="border-t border-slate-100 pt-4">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <BedDouble
                size={20}
                strokeWidth={1.8}
                className="text-teal-600"
              />

              <span>{property.bhk} BHK</span>
            </div>
          </div>
        )}

      </div>

    </article>
  );
}
