
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, IndianRupee, Search } from "lucide-react";

export default function HeroSearch() {
  const [city, setCity] = useState("");
  const [budget, setBudget] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (city.trim()) {
      params.set("city", city.trim());
    }

    if (budget !== "") {
      params.set("maxPrice", budget);
    }

    const query = params.toString();

    navigate(query ? `/listings?${query}` : "/listings");
  };

  return (
    <section
      className="relative flex min-h-[620px] items-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/hero.jpeg')",
      }}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#071E22]/95 via-[#071E22]/65 to-black/20" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:px-8">

        <div className="max-w-3xl">

          <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
            Discover a home
            <span className="block text-[#D4AF77]">
              worth living in.
            </span>
          </h1>

          <p className="mb-10 max-w-xl text-base leading-relaxed text-slate-200 md:text-lg">
            Explore exceptional properties and discover the
            perfect place to call home.
          </p>

          {/* Property search */}
          <form
            onSubmit={handleSearch}
            className="rounded-2xl bg-white p-4 shadow-2xl md:p-5"
          >
            <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-[1fr_1fr_auto]">

              {/* Location */}
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 transition focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-100">

                <MapPin
                  size={24}
                  strokeWidth={1.8}
                  className="shrink-0 text-teal-600"
                />

                <div className="min-w-0 flex-1">
                  <label
                    htmlFor="hero-city"
                    className="mb-1 block text-xs font-semibold text-[#0B3536]"
                  >
                    Location
                  </label>

                  <input
                    id="hero-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Enter your city"
                    className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                  />
                </div>

              </div>

              {/* Budget */}
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 transition focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-100">

                <IndianRupee
                  size={24}
                  strokeWidth={1.8}
                  className="shrink-0 text-teal-600"
                />

                <div className="min-w-0 flex-1">
                  <label
                    htmlFor="hero-budget"
                    className="mb-1 block text-xs font-semibold text-[#0B3536]"
                  >
                    Maximum budget
                  </label>

                  <input
                    id="hero-budget"
                    type="number"
                    min="0"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                  />
                </div>

              </div>

              {/* Search button */}
              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#0B3536] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-teal-700 hover:shadow-lg"
              >
                <Search size={20} strokeWidth={2} />
                Search Properties
              </button>

            </div>
          </form>

        </div>
      </div>
    </section>
  );
}
