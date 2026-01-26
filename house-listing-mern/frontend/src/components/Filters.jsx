export default function Filters({ filters, setFilters, onSearch }) {
  return (
    <div className="bg-white p-4 rounded shadow mb-6 grid grid-cols-1 md:grid-cols-5 gap-4">
      <input
        placeholder="City"
        className="input"
        value={filters.city || ""}
        onChange={(e) =>
          setFilters({ ...filters, city: e.target.value })
        }
      />

      <input
        placeholder="Min Price"
        className="input"
        type="number"
        onChange={(e) =>
          setFilters({ ...filters, minPrice: e.target.value })
        }
      />

      <input
        placeholder="Max Price"
        className="input"
        type="number"
        onChange={(e) =>
          setFilters({ ...filters, maxPrice: e.target.value })
        }
      />

      <select
        className="input"
        onChange={(e) =>
          setFilters({ ...filters, bhk: e.target.value })
        }
      >
        <option value="">BHK</option>
        <option value="1">1 BHK</option>
        <option value="2">2 BHK</option>
        <option value="3">3 BHK</option>
      </select>

      <button
        onClick={onSearch}
        className="bg-red-600 text-white rounded px-4"
      >
        Search
      </button>
    </div>
  );
}
