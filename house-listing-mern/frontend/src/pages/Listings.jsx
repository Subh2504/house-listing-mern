
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import { getProperties } from "../api/propertyApi";
import PropertyCard from "../components/PropertyCard";
import Filters from "../components/Filters";
import Pagination from "../components/Pagination";

export default function Listings() {
  const { search } = useLocation();

  return <ListingsContent key={search} search={search} />;
}

function ListingsContent({ search }) {
  const [filters, setFilters] = useState(() => {
    const params = new URLSearchParams(search);

    return {
      page: 1,
      city: params.get("city") || "",
      maxPrice: params.get("maxPrice") || "",
    };
  });

  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const loadData = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await getProperties(filters);

        if (cancelled) return;

        setProperties(
          Array.isArray(res?.data) ? res.data : []
        );

        setPagination(res?.pagination || {});
      } catch (err) {
        if (cancelled) return;

        console.error("Failed to load properties", err);

        setProperties([]);
        setPagination({});
        setError(
          "Unable to load properties. Please try again."
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      cancelled = true;
    };
  }, [filters, retry]);

  return (
    <main className="min-h-screen bg-[#F8FAF9]">

      {/* Premium banner */}
      <section
        className="relative flex min-h-[300px] items-center bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/house (11).jpeg')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#071E22]/95 via-[#071E22]/65 to-black/20" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16">

          <h1 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
            Find your next
            <span className="block text-[#D4AF77]">
              exceptional property.
            </span>
          </h1>

          <p className="max-w-xl text-slate-200">
            Explore available properties and find a home
            that suits your lifestyle and budget.
          </p>

        </div>
      </section>

      {/* Listing content */}
      <section className="mx-auto max-w-7xl px-6 py-12">

        <div className="mb-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

          <h2 className="mb-5 text-xl font-semibold text-[#0B3536]">
            Refine your search
          </h2>

          <Filters
            filters={filters}
            setFilters={setFilters}
            onSearch={() =>
              setFilters((previous) => ({
                ...previous,
                page: 1,
              }))
            }
          />

        </div>

        {/* Results heading */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

          <h2 className="text-3xl font-bold text-[#0B3536]">
            Explore Properties
          </h2>

          {!loading && !error && (
            <p className="text-sm text-slate-500">
              {pagination.total ?? properties.length} properties found
            </p>
          )}

        </div>

        {/* Loading state */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-2xl border border-slate-100 bg-white"
              >
                <div className="h-56 bg-slate-200" />

                <div className="space-y-4 p-5">
                  <div className="h-5 w-3/4 rounded bg-slate-200" />
                  <div className="h-4 w-1/2 rounded bg-slate-200" />
                  <div className="h-4 w-1/3 rounded bg-slate-200" />
                </div>

              </div>
            ))}

          </div>

        ) : error ? (

          /* API error state */
          <div className="rounded-2xl border bg-white px-6 py-16 text-center">

            <h3 className="mb-2 text-xl font-semibold text-[#0B3536]">
              Something went wrong
            </h3>

            <p className="mb-6 text-slate-500">
              {error}
            </p>

            <button
              onClick={() => setRetry((previous) => previous + 1)}
              className="rounded-lg bg-[#0B3536] px-6 py-3 text-white hover:bg-teal-800"
            >
              Try again
            </button>

          </div>

        ) : properties.length === 0 ? (

          /* Empty state */
          <div className="rounded-2xl border bg-white px-6 py-16 text-center">

            <h3 className="mb-2 text-xl font-semibold text-[#0B3536]">
              No matching properties found
            </h3>

            <p className="mb-6 text-slate-500">
              Try changing your location or budget.
            </p>

            <button
              onClick={() => setFilters({ page: 1 })}
              className="rounded-lg bg-[#0B3536] px-6 py-3 text-white hover:bg-teal-800"
            >
              Clear filters
            </button>

          </div>

        ) : (

          <>
            {/* Properties */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">

              {properties.map((property) => (
                <PropertyCard
                  key={property._id}
                  property={property}
                />
              ))}

            </div>

            {/* Pagination */}
            <div className="mt-12">

              <Pagination
                page={pagination.page}
                pages={pagination.pages}
                onPageChange={(page) =>
                  setFilters((previous) => ({
                    ...previous,
                    page,
                  }))
                }
              />

            </div>
          </>

        )}

      </section>
    </main>
  );
}
