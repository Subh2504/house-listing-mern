
import {
  MapPin,
  IndianRupee,
  BedDouble,
  Search,
  RotateCcw,
} from "lucide-react";

export default function Filters({ filters, setFilters, onSearch }) {
  const updateFilter = (field, value) => {
    setFilters((previous) => ({
      ...previous,
      [field]: value,
      page: 1,
    }));
  };

  const resetFilters = () => {
    setFilters({ page: 1 });
  };

  const inputStyle =
    "w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400";

  const fieldStyle =
    "flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-100";

  const labelStyle =
    "mb-1 block text-xs font-semibold text-[#0B3536]";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
      className="space-y-5"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {/* Location */}
        <div className={fieldStyle}>
          <MapPin
            size={23}
            className="shrink-0 text-teal-600"
            strokeWidth={1.8}
          />

          <div className="min-w-0 flex-1">
            <label htmlFor="filter-city" className={labelStyle}>
              Location
            </label>

            <input
              id="filter-city"
              type="text"
              placeholder="Enter city"
              className={inputStyle}
              value={filters.city ?? ""}
              onChange={(e) =>
                updateFilter("city", e.target.value)
              }
            />
          </div>
        </div>

        {/* Minimum Price */}
        <div className={fieldStyle}>
          <IndianRupee
            size={23}
            className="shrink-0 text-teal-600"
            strokeWidth={1.8}
          />

          <div className="min-w-0 flex-1">
            <label htmlFor="filter-min" className={labelStyle}>
              Minimum price
            </label>

            <input
              id="filter-min"
              type="number"
              min="0"
              placeholder="No minimum"
              className={inputStyle}
              value={filters.minPrice ?? ""}
              onChange={(e) =>
                updateFilter("minPrice", e.target.value)
              }
            />
          </div>
        </div>

        {/* Maximum Price */}
        <div className={fieldStyle}>
          <IndianRupee
            size={23}
            className="shrink-0 text-teal-600"
            strokeWidth={1.8}
          />

          <div className="min-w-0 flex-1">
            <label htmlFor="filter-max" className={labelStyle}>
              Maximum price
            </label>

            <input
              id="filter-max"
              type="number"
              min="0"
              placeholder="No maximum"
              className={inputStyle}
              value={filters.maxPrice ?? ""}
              onChange={(e) =>
                updateFilter("maxPrice", e.target.value)
              }
            />
          </div>
        </div>

        {/* Bedrooms */}
        <div className={fieldStyle}>
          <BedDouble
            size={23}
            className="shrink-0 text-teal-600"
            strokeWidth={1.8}
          />

          <div className="min-w-0 flex-1">
            <label htmlFor="filter-bhk" className={labelStyle}>
              Bedrooms
            </label>

            <select
              id="filter-bhk"
              className={inputStyle}
              value={filters.bhk ?? ""}
              onChange={(e) =>
                updateFilter("bhk", e.target.value)
              }
            >
              <option value="">Any BHK</option>
              <option value="1">1 BHK</option>
              <option value="2">2 BHK</option>
              <option value="3">3 BHK</option>
              <option value="4">4 BHK</option>
              <option value="5">5 BHK</option>
            </select>
          </div>
        </div>

      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-end gap-3">

        <button
          type="button"
          onClick={resetFilters}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 transition hover:border-teal-600 hover:text-teal-700"
        >
          <RotateCcw size={17} />
          Reset Filters
        </button>

        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#0B3536] px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 hover:shadow-lg"
        >
          <Search size={18} />
          Search Properties
        </button>

      </div>
    </form>
  );
}
