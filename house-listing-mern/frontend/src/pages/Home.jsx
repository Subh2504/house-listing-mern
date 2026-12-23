
import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles } from "lucide-react";

import HeroSearch from "../components/HeroSearch";
import PropertyCard from "../components/PropertyCard";
import { properties } from "../data/properties";
import WhyUs from "../components/WhyUs";
import Stats from "../components/Stats";

export default function Home() {
  return (
    <main className="bg-white">

      {/* Hero Section */}
      <HeroSearch />

      {/* Featured Properties */}
      <section className="bg-[#F5F8F7] py-16 sm:py-24">

        <div className="max-w-7xl mx-auto px-5 sm:px-8">

          {/* Section Header */}
          <div className="flex flex-col lg:flex-row
                          lg:items-end lg:justify-between
                          gap-6 mb-12">

            <div className="max-w-2xl">

              <div className="flex items-center gap-2 mb-4">

                <Sparkles
                  size={18}
                  className="text-[#B08A50]"
                />

                <span className="text-xs font-semibold
                                 tracking-[0.2em]
                                 uppercase text-[#92703E]">
                  The HouseConnect Collection
                </span>

              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl
                             font-bold tracking-tight
                             text-[#0B3536] leading-tight">

                Exceptional homes.
                <span className="block text-[#B08A50]">
                  Exceptional living.
                </span>

              </h2>

              <p className="text-slate-500 mt-5
                            text-base sm:text-lg leading-relaxed">

                Explore our featured properties and discover
                a place that perfectly complements your lifestyle.

              </p>

            </div>

            {/* Explore Button */}
            <Link
              to="/listings"
              className="inline-flex items-center justify-center
                         gap-3 border border-[#0B3536]
                         text-[#0B3536] px-6 py-3.5
                         rounded-xl font-semibold
                         hover:bg-[#0B3536] hover:text-white
                         transition-all duration-300
                         self-start lg:self-auto"
            >

              View All Properties

              <ArrowUpRight size={19} />

            </Link>

          </div>

          {/* Property Grid */}
          <div className="grid grid-cols-1
                          sm:grid-cols-2 lg:grid-cols-3
                          gap-6 lg:gap-8">

            {properties.map((property, index) => (
              <PropertyCard
                key={property._id || property.id || index}
                property={property}
              />
            ))}

          </div>

          {/* Section Footer */}
          <div className="flex items-center justify-center
                          gap-4 mt-12">

            <div className="h-px w-12 bg-[#D4AF77]" />

            <span className="text-xs uppercase
                             tracking-[0.2em] text-slate-500">

              Find your next address

            </span>

            <div className="h-px w-12 bg-[#D4AF77]" />

          </div>

        </div>

      </section>

      {/* Why Choose HouseConnect */}
      <WhyUs />

      {/* Platform Statistics */}
      <Stats />

    </main>
  );
}
