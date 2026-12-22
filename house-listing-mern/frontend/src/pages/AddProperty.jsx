
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { addProperty } from "../api/propertyApi";

import {
  Building2,
  MapPin,
  IndianRupee,
  BedDouble,
  ImagePlus,
  ArrowLeft,
  ArrowRight,
  Loader2,
  AlertCircle,
  ShieldCheck,
  House,
  CheckCircle2,
} from "lucide-react";

export default function AddProperty() {
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    city: "",
    price: "",
    bhk: "",
    purpose: "Buy",
    image: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "image") {
      setImageError(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading || success) return;

    setError("");

    if (!token) {
      setError("Please sign in before posting a property.");
      return;
    }

    if (
      !form.title.trim() ||
      !form.city.trim() ||
      !form.price ||
      !form.bhk
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (
      !Number.isFinite(Number(form.price)) ||
      Number(form.price) <= 0
    ) {
      setError("Please enter a valid property price.");
      return;
    }

    if (
      !Number.isInteger(Number(form.bhk)) ||
      Number(form.bhk) <= 0
    ) {
      setError("Please select a valid BHK configuration.");
      return;
    }

    if (form.image.trim()) {
      try {
        const url = new URL(form.image.trim());

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error("Invalid image URL");
        }
      } catch {
        setError("Please enter a valid HTTP or HTTPS image URL.");
        return;
      }
    }

    try {
      setLoading(true);

      const propertyData = {
        title: form.title.trim(),
        city: form.city.trim(),
        price: Number(form.price),
        bhk: Number(form.bhk),
        purpose: form.purpose,
        image: form.image.trim() || null,
      };

      await addProperty(propertyData, token);

      setSuccess(true);

      navigate("/dashboard", { replace: true });

    } catch (err) {
      setError(
        err.response?.status === 401
          ? "Your session has expired. Please sign in again."
          : err.response?.data?.message ||
            "Failed to post property. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full border border-slate-200 rounded-xl px-4 py-3.5 bg-white text-slate-800 outline-none focus:ring-2 focus:ring-teal-600/20 focus:border-teal-600 transition";

  const labelClass =
    "block text-sm font-semibold text-[#0B3536] mb-2";

  return (
    <main className="min-h-screen bg-[#F5F8F7] py-8 sm:py-12 px-4 sm:px-6">

      <div className="max-w-6xl mx-auto">

        {/* Back button */}

        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-medium text-teal-700 hover:text-teal-900 mb-6"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        {/* Page banner */}

        <section className="relative overflow-hidden bg-gradient-to-br from-[#0B3536] to-[#176B68] rounded-3xl p-8 sm:p-10 text-white mb-8">

          <Building2
            size={200}
            className="absolute -bottom-12 -right-8 text-white/5 pointer-events-none"
          />

          <div className="relative">

            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 text-xs text-[#D4AF77] mb-5">
              <House size={15} />
              HOUSECONNECT LISTINGS
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold">
              Post a Property
            </h1>

            <p className="text-teal-100/80 mt-3 max-w-xl">
              Showcase your property and connect with potential
              buyers and tenants through HouseConnect.
            </p>

          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Property form */}

          <section className="lg:col-span-2 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm">

            <div className="flex items-center gap-4 mb-8">

              <div className="bg-teal-50 p-3 rounded-xl">
                <Building2
                  size={26}
                  className="text-teal-700"
                />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#0B3536]">
                  Property Details
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Enter the information about your property.
                </p>
              </div>

            </div>

            {error && (
              <div
                role="alert"
                className="flex items-center gap-3 bg-red-50 border border-red-100 text-red-700 rounded-xl p-4 mb-6"
              >
                <AlertCircle size={21} className="shrink-0" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            {success && (
              <div
                role="status"
                className="flex items-center gap-3 bg-green-50 text-green-700 rounded-xl p-4 mb-6"
              >
                <CheckCircle2 size={21} />
                Property posted successfully!
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              {/* Property title */}

              <div>
                <label htmlFor="title" className={labelClass}>
                  Property Title *
                </label>

                <input
                  id="title"
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Luxury 3 BHK Apartment"
                  className={inputClass}
                  required
                />
              </div>

              {/* City */}

              <div>
                <label htmlFor="city" className={labelClass}>
                  <span className="flex items-center gap-2">
                    <MapPin size={17} />
                    City / Location *
                  </span>
                </label>

                <input
                  id="city"
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="e.g. Kolkata"
                  className={inputClass}
                  required
                />
              </div>

              {/* Price and BHK */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div>
                  <label htmlFor="price" className={labelClass}>
                    <span className="flex items-center gap-2">
                      <IndianRupee size={17} />
                      Property Price (INR) *
                    </span>
                  </label>

                  <input
                    id="price"
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="7500000"
                    min="1"
                    step="1"
                    className={inputClass}
                    required
                  />

                  {Number(form.price) > 0 && (
                    <p className="text-xs text-teal-700 mt-2">
                      {new Intl.NumberFormat("en-IN", {
                        style: "currency",
                        currency: "INR",
                        maximumFractionDigits: 0,
                      }).format(Number(form.price))}
                    </p>
                  )}

                </div>

                <div>
                  <label htmlFor="bhk" className={labelClass}>
                    <span className="flex items-center gap-2">
                      <BedDouble size={17} />
                      BHK Configuration *
                    </span>
                  </label>

                  <select
                    id="bhk"
                    name="bhk"
                    value={form.bhk}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  >
                    <option value="">Select BHK</option>
                    <option value="1">1 BHK</option>
                    <option value="2">2 BHK</option>
                    <option value="3">3 BHK</option>
                    <option value="4">4 BHK</option>
                    <option value="5">5 BHK</option>
                    <option value="6">6 BHK</option>
                  </select>
                </div>

              </div>

              {/* Listing purpose */}

              <fieldset>

                <legend className={labelClass}>
                  Listing Purpose *
                </legend>

                <div className="grid grid-cols-2 gap-4">

                  {["Buy", "Rent"].map((purpose) => (
                    <label
                      key={purpose}
                      className={`
                        cursor-pointer rounded-xl border p-4
                        flex items-center gap-3 transition
                        ${
                          form.purpose === purpose
                            ? "border-teal-700 bg-teal-50 text-teal-800"
                            : "border-slate-200 text-slate-600 hover:border-teal-400"
                        }
                      `}
                    >
                      <input
                        type="radio"
                        name="purpose"
                        value={purpose}
                        checked={form.purpose === purpose}
                        onChange={handleChange}
                        className="accent-teal-700"
                      />

                      <span className="font-semibold">
                        {purpose === "Buy"
                          ? "For Sale"
                          : "For Rent"}
                      </span>

                    </label>
                  ))}

                </div>
              </fieldset>

              {/* Property image */}

              <div>
                <label htmlFor="image" className={labelClass}>
                  <span className="flex items-center gap-2">
                    <ImagePlus size={18} />
                    Property Image URL
                  </span>
                </label>

                <input
                  id="image"
                  type="url"
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://example.com/property.jpg"
                  className={inputClass}
                />

                <p className="text-xs text-slate-400 mt-2">
                  Optional. Enter a direct link to a property image.
                </p>
              </div>

              {/* Form buttons */}

              <div className="flex flex-col sm:flex-row gap-3 border-t border-slate-100 pt-6">

                <Link
                  to="/dashboard"
                  className="text-center border border-slate-200 text-slate-600 font-medium rounded-xl px-6 py-3.5 hover:bg-slate-50 transition"
                >
                  Cancel
                </Link>

                <button
                  type="submit"
                  disabled={loading || success}
                  className="flex-1 flex items-center justify-center gap-3 bg-[#0B3536] text-white font-semibold rounded-xl px-6 py-3.5 hover:bg-teal-800 disabled:opacity-60 transition"
                >

                  {loading ? (
                    <>
                      <Loader2
                        size={20}
                        className="animate-spin"
                      />
                      Publishing Property...
                    </>
                  ) : (
                    <>
                      Publish Property
                      <ArrowRight size={20} />
                    </>
                  )}

                </button>

              </div>

            </form>
          </section>

          {/* Right sidebar */}

          <aside className="space-y-6">

            {/* Live property preview */}

            <section className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm">

              <h2 className="font-bold text-[#0B3536] mb-4">
                Live Listing Preview
              </h2>

              <div className="relative h-48 bg-slate-100 rounded-2xl overflow-hidden">

                {form.image && !imageError ? (
                  <img
                    src={form.image}
                    alt="Property preview"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400">
                    <ImagePlus size={35} />

                    <p className="text-xs mt-3">
                      {imageError
                        ? "Image could not be loaded"
                        : "Property image preview"}
                    </p>
                  </div>
                )}

                <span className="absolute top-3 left-3 bg-[#0B3536] text-white text-xs px-3 py-1.5 rounded-lg">
                  {form.purpose === "Buy"
                    ? "For Sale"
                    : "For Rent"}
                </span>

              </div>

              <h3 className="font-bold text-lg text-[#0B3536] mt-5 break-words">
                {form.title || "Your Property Title"}
              </h3>

              <p className="flex items-center gap-2 text-slate-500 text-sm mt-2">
                <MapPin size={16} />
                {form.city || "Property Location"}
              </p>

              <p className="text-2xl font-bold text-teal-700 mt-4">
                {Number(form.price) > 0
                  ? new Intl.NumberFormat("en-IN", {
                      style: "currency",
                      currency: "INR",
                      maximumFractionDigits: 0,
                    }).format(Number(form.price))
                  : "₹0"}
              </p>

              <div className="border-t mt-4 pt-4 flex items-center gap-2 text-sm text-slate-500">
                <BedDouble size={19} />
                {form.bhk || "—"} BHK
              </div>

            </section>

            {/* Owner information */}

            <section className="bg-[#0B3536] text-white rounded-3xl p-6">

              <ShieldCheck
                size={30}
                className="text-[#D4AF77] mb-4"
              />

              <h3 className="font-bold text-lg">
                Secure Property Listing
              </h3>

              <p className="text-sm text-teal-100/80 mt-3">
                This property will be linked to your
                authenticated HouseConnect account.
              </p>

              <div className="border-t border-white/10 mt-5 pt-5">
                <p className="text-xs text-slate-400">
                  Listing Owner
                </p>

                <p className="font-semibold mt-2">
                  {user?.name || "Member"}
                </p>
              </div>

            </section>

            {/* Listing tips */}

            <section className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">

              <h3 className="font-bold text-[#0B3536] mb-4">
                Tips for a Better Listing
              </h3>

              <div className="space-y-4">

                {[
                  "Use a clear and descriptive title.",
                  "Enter the correct property location.",
                  "Set a realistic property price.",
                  "Use a high-quality property image.",
                ].map((tip) => (
                  <div
                    key={tip}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={17}
                      className="text-teal-600 shrink-0 mt-0.5"
                    />

                    <p className="text-sm text-slate-600">
                      {tip}
                    </p>
                  </div>
                ))}

              </div>
            </section>

          </aside>

        </div>
      </div>
    </main>
  );
}
