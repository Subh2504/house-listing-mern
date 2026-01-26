export default function PropertyCard({ property }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow hover:shadow-xl transition duration-300 group">
      {/* Image */}
      <div className="relative">
        <img
          src={property.image || "/images/house.jpg"}
          alt={property.title}
          className="h-52 w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Price Badge */}
        <span className="absolute bottom-3 left-3 bg-red-600 text-white px-3 py-1 rounded text-sm font-semibold">
          ₹ {property.price.toLocaleString()}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">
          {property.title}
        </h3>

        <p className="text-gray-500 text-sm mb-3">
          {property.city}
        </p>

        <button className="text-red-600 font-medium hover:underline">
          View Details →
        </button>
      </div>
    </div>
  );
}
