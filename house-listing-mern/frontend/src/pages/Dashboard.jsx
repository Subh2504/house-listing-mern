
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getMyProperties } from "../api/propertyApi";

import {
  LayoutDashboard,
  PlusCircle,
  Building2,
  UserRound,
  LogOut,
  MapPin,
  BedDouble,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Menu,
  X,
  House,
  RefreshCw,
  ImageOff,
  AlertCircle,
} from "lucide-react";

export default function Dashboard() {
  const { user, token, signOut } = useAuth();
  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);
  const [total, setTotal] = useState(null);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const limit = 6;

  useEffect(() => {
    let active = true;

    const fetchProperties = async () => {
      if (!token) {
        setError("Please sign in to view your properties.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await getMyProperties(
          token,
          page,
          limit
        );

        if (!active) return;

        setProperties(response.data || []);
        setTotal(response.pagination?.total ?? 0);
        setPages(
          Math.max(1, response.pagination?.pages || 1)
        );
      } catch (err) {
        if (!active) return;

        setError(
          err.response?.status === 401
            ? "Your session has expired. Please sign in again."
            : err.response?.data?.message ||
              "Unable to load your properties."
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchProperties();

    return () => {
      active = false;
    };
  }, [token, page, refreshKey]);

  const handleLogout = () => {
    signOut();
    navigate("/login");
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(price));
  };

  const initials = (user?.name || "Member")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const navigation = [
    {
      label: "Overview",
      icon: LayoutDashboard,
      href: "#overview",
    },
    {
      label: "My Properties",
      icon: Building2,
      href: "#my-properties",
    },
    {
      label: "Post a Property",
      icon: PlusCircle,
      to: "/add-property",
    },
    {
      label: "Explore Properties",
      icon: House,
      to: "/listings",
    },
    {
      label: "My Account",
      icon: UserRound,
      href: "#my-account",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F5F8F7]">

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="max-w-[1600px] mx-auto flex">

        {/* Sidebar */}
        <aside
          className={`
            fixed lg:sticky top-0 left-0 z-50
            w-64 h-screen shrink-0
            bg-[#0B3536] text-white
            flex flex-col
            transition-transform duration-300
            ${sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full"}
            lg:translate-x-0
          `}
        >

          {/* Sidebar branding */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center justify-between">

              <div className="flex items-center gap-3">
                <div className="bg-[#D4AF77] p-2 rounded-xl">
                  <House
                    size={23}
                    className="text-[#0B3536]"
                  />
                </div>

                <div>
                  <h2 className="font-bold text-lg">
                    HouseConnect
                  </h2>

                  <p className="text-xs text-slate-400">
                    Member Workspace
                  </p>
                </div>
              </div>

              <button
                aria-label="Close menu"
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden"
              >
                <X size={22} />
              </button>

            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">

            <p className="text-xs tracking-widest text-slate-400 px-3 py-3">
              WORKSPACE
            </p>

            {navigation.map((item) => {
              const Icon = item.icon;

              const classes =
                "flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm hover:bg-white/10 hover:text-[#D4AF77] transition";

              const content = (
                <>
                  <Icon size={20} />
                  <span>{item.label}</span>
                </>
              );

              return item.to ? (
                <Link
                  key={item.label}
                  to={item.to}
                  className={classes}
                  onClick={() => setSidebarOpen(false)}
                >
                  {content}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className={classes}
                  onClick={() => setSidebarOpen(false)}
                >
                  {content}
                </a>
              );
            })}

          </nav>

          {/* Sidebar account */}
          <div className="p-4 border-t border-white/10">

            <div className="flex items-center gap-3 mb-4">

              <div className="w-11 h-11 shrink-0 rounded-full bg-[#D4AF77] text-[#0B3536] flex items-center justify-center font-bold">
                {initials}
              </div>

              <div className="min-w-0">
                <p className="font-semibold truncate">
                  {user?.name || "Member"}
                </p>

                <p className="text-xs text-slate-400 truncate">
                  {user?.email}
                </p>
              </div>

            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-300 hover:bg-red-500/10 transition"
            >
              <LogOut size={19} />
              Sign Out
            </button>

          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0 p-4 sm:p-6 xl:p-8">

          {/* Dashboard header */}
          <header className="flex flex-wrap items-center justify-between gap-4 mb-8">

            <div className="flex items-center gap-3">

              <button
                aria-label="Open menu"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden bg-white border rounded-xl p-3"
              >
                <Menu size={22} />
              </button>

              <div>
                <h1 className="text-2xl font-bold text-[#0B3536]">
                  Dashboard
                </h1>

                <p className="text-sm text-slate-500">
                  Manage your real estate workspace
                </p>
              </div>

            </div>

            <Link
              to="/add-property"
              className="flex items-center gap-2 bg-[#0B3536] text-white px-5 py-3 rounded-xl hover:bg-teal-800 transition text-sm font-medium"
            >
              <PlusCircle size={19} />
              Add Property
            </Link>

          </header>

          {/* Welcome banner */}
          <section
            id="overview"
            className="relative overflow-hidden bg-gradient-to-br from-[#0B3536] to-[#176B68] rounded-3xl p-7 sm:p-10 text-white mb-8"
          >

            <Building2
              size={210}
              className="absolute -right-8 -bottom-12 text-white/5 pointer-events-none"
            />

            <div className="relative">

              <p className="text-[#D4AF77] text-xs font-semibold tracking-widest mb-4">
                YOUR REAL ESTATE WORKSPACE
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold">
                Welcome back, {user?.name || "Member"}!
              </h2>

              <p className="text-teal-100/80 mt-3 max-w-xl">
                Manage your listings, discover new opportunities
                and grow your property portfolio with HouseConnect.
              </p>

              <Link
                to="/add-property"
                className="inline-flex items-center gap-2 bg-[#D4AF77] text-[#0B3536] font-semibold px-5 py-3 rounded-xl mt-6 hover:bg-[#E5C590] transition"
              >
                Post a Property
                <ArrowUpRight size={18} />
              </Link>

            </div>
          </section>

          {/* Overview cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">

            {/* Real property count */}
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">

              <div className="flex justify-between items-start">
                <div className="bg-teal-50 text-teal-700 p-3 rounded-xl">
                  <Building2 size={24} />
                </div>
              </div>

              <p className="text-sm text-slate-500 mt-5">
                Total Properties
              </p>

              <h3 className="text-4xl font-bold text-[#0B3536] mt-2">
                {loading ? "..." : error ? "—" : total ?? "—"}
              </h3>

              <p className="text-xs text-slate-400 mt-3">
                Properties posted by you
              </p>

            </div>

            {/* Post property */}
            <Link
              to="/add-property"
              className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
            >

              <div className="flex justify-between">
                <div className="bg-amber-50 text-amber-700 p-3 rounded-xl">
                  <PlusCircle size={24} />
                </div>

                <ArrowUpRight
                  size={20}
                  className="text-slate-400"
                />
              </div>

              <h3 className="text-xl font-bold text-[#0B3536] mt-5">
                Post a Property
              </h3>

              <p className="text-sm text-slate-500 mt-3">
                Expand your property portfolio.
              </p>

            </Link>

            {/* Explore properties */}
            <Link
              to="/listings"
              className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
            >

              <div className="flex justify-between">

                <div className="bg-blue-50 text-blue-700 p-3 rounded-xl">
                  <House size={24} />
                </div>

                <ArrowUpRight
                  size={20}
                  className="text-slate-400"
                />

              </div>

              <h3 className="text-xl font-bold text-[#0B3536] mt-5">
                Explore Properties
              </h3>

              <p className="text-sm text-slate-500 mt-3">
                Discover properties across HouseConnect.
              </p>

            </Link>

          </section>

          {/* My Properties */}
          <section
            id="my-properties"
            className="bg-white border border-slate-100 rounded-3xl p-5 sm:p-7 shadow-sm mb-8 scroll-mt-6"
          >

            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

              <div>
                <h2 className="text-xl font-bold text-[#0B3536]">
                  My Properties
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  View and manage your personal listings.
                </p>
              </div>

              <button
                onClick={() => setRefreshKey((prev) => prev + 1)}
                disabled={loading}
                className="flex items-center gap-2 border border-slate-200 rounded-xl px-4 py-2.5 text-sm hover:bg-slate-50 disabled:opacity-50"
              >
                <RefreshCw
                  size={17}
                  className={loading ? "animate-spin" : ""}
                />
                Refresh
              </button>

            </div>

            {/* Loading state */}
            {loading ? (
              <div className="flex flex-col items-center py-20 text-slate-500">
                <Loader2
                  size={34}
                  className="animate-spin text-teal-700 mb-4"
                />
                Loading your properties...
              </div>

            ) : error ? (

              /* Error state */
              <div className="bg-red-50 border border-red-100 rounded-2xl p-6 text-red-700 flex items-center gap-3">
                <AlertCircle size={22} className="shrink-0" />
                <p>{error}</p>
              </div>

            ) : properties.length === 0 ? (

              /* Empty state */
              <div className="text-center py-16 px-4">

                <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-5">
                  <Building2
                    size={35}
                    className="text-teal-700"
                  />
                </div>

                <h3 className="text-xl font-bold text-[#0B3536]">
                  No properties yet
                </h3>

                <p className="text-slate-500 text-sm mt-3">
                  Add your first property and start building
                  your real estate portfolio.
                </p>

                <Link
                  to="/add-property"
                  className="inline-flex items-center gap-2 bg-[#0B3536] text-white px-5 py-3 rounded-xl mt-6"
                >
                  <PlusCircle size={18} />
                  Add Your First Property
                </Link>

              </div>

            ) : (

              /* Property cards */
              <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-5">

                {properties.map((property) => (

                  <article
                    key={property._id}
                    className="border border-slate-200 rounded-2xl overflow-hidden hover:shadow-md transition"
                  >

                    <div className="relative h-48 bg-slate-100">

                      {property.image ? (
                        <img
                          src={property.image}
                          alt={property.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400">
                          <ImageOff size={32} />
                          <p className="text-xs mt-2">
                            No image available
                          </p>
                        </div>
                      )}

                      <span className="absolute top-3 left-3 bg-[#0B3536] text-white text-xs font-medium px-3 py-1.5 rounded-lg">
                        {property.purpose}
                      </span>

                    </div>

                    <div className="p-5">

                      <h3 className="font-bold text-lg text-[#0B3536] truncate">
                        {property.title}
                      </h3>

                      <p className="flex items-center gap-2 text-slate-500 text-sm mt-2">
                        <MapPin size={16} />
                        {property.city}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-2 mt-5">

                        <p className="text-xl font-bold text-teal-700">
                          {formatPrice(property.price)}
                        </p>

                        <p className="flex items-center gap-2 text-sm text-slate-500">
                          <BedDouble size={18} />
                          {property.bhk} BHK
                        </p>

                      </div>

                    </div>
                  </article>

                ))}

              </div>

            )}

            {/* Pagination */}
            {!loading && !error && pages > 1 && (

              <div className="flex items-center justify-between gap-3 border-t mt-7 pt-5">

                <button
                  disabled={page <= 1}
                  onClick={() => setPage((prev) => prev - 1)}
                  className="flex items-center gap-1 border rounded-lg px-3 py-2 text-sm disabled:opacity-40"
                >
                  <ChevronLeft size={17} />
                  Previous
                </button>

                <span className="text-sm text-slate-500">
                  Page {page} of {pages}
                </span>

                <button
                  disabled={page >= pages}
                  onClick={() => setPage((prev) => prev + 1)}
                  className="flex items-center gap-1 border rounded-lg px-3 py-2 text-sm disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={17} />
                </button>

              </div>

            )}

          </section>

          {/* Account information */}
          <section
            id="my-account"
            className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm scroll-mt-6"
          >

            <h2 className="text-xl font-bold text-[#0B3536] mb-6">
              My Account
            </h2>

            <div className="flex items-center gap-4">

              <div className="w-16 h-16 shrink-0 rounded-full bg-[#0B3536] text-[#D4AF77] font-bold text-xl flex items-center justify-center">
                {initials}
              </div>

              <div className="min-w-0">
                <p className="font-bold text-[#0B3536]">
                  {user?.name || "Member"}
                </p>

                <p className="text-sm text-slate-500 break-all">
                  {user?.email}
                </p>
              </div>

            </div>

          </section>

          <footer className="text-center text-xs text-slate-400 py-8">
            © {new Date().getFullYear()} HouseConnect.
            All rights reserved.
          </footer>

        </div>
      </div>
    </main>
  );
}
