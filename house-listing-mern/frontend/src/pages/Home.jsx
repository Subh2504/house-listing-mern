import HeroSearch from "../components/HeroSearch";
import PropertyCard from "../components/PropertyCard";
import { properties } from "../data/properties";
import WhyUs from "../components/WhyUs";
import Stats from "../components/Stats";

export default function Home() {
  return (
    <>
      <HeroSearch />

      <WhyUs />
      <Stats />


      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-6">Featured Properties</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {properties.map((p, i) => (
            <PropertyCard key={i} property={p} />
          ))}
        </div>
      </section>
    </>
  );
}
