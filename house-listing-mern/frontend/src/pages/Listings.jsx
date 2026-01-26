import { useEffect, useState } from "react";
import { getProperties } from "../api/propertyApi";
import PropertyCard from "../components/PropertyCard";
import Filters from "../components/Filters";
import Pagination from "../components/Pagination";

export default function Listings() {
  const [filters, setFilters] = useState({ page: 1 });
  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const res = await getProperties(filters);

        // SAFETY CHECK
        setProperties(res?.data || []);
        setPagination(res?.pagination || {});
      } catch (err) {
        console.error("Failed to load properties", err);
        setProperties([]);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [filters]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-semibold mb-4">Property Listings</h2>
    <div
        className="h-48 bg-cover bg-center flex items-center px-6"
        style={{ backgroundImage: "url('/images/house (11).jpeg')" }}
    >
    </div>

      <Filters
        filters={filters}
        setFilters={setFilters}
        onSearch={() => setFilters({ ...filters, page: 1 })}
      />

      {loading ? (
        <p>Loading...</p>
      ) : properties.length === 0 ? (
        <p className="text-gray-500">No properties found</p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {properties.map((p) => (
              <PropertyCard key={p._id} property={p} />
            ))}
          </div>

          <Pagination
            page={pagination.page}
            pages={pagination.pages}
            onPageChange={(p) => setFilters({ ...filters, page: p })}
          />
        </>
      )}
    </div>
  );
}
