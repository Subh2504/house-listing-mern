
import {
  Search,
  Building2,
  LayoutDashboard,
  Sparkles,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: Search,
    title: "Smart Property Discovery",
    description:
      "Discover properties that complement your lifestyle. Explore homes using location, budget and configuration filters.",
  },
  {
    number: "02",
    icon: Building2,
    title: "Buy or Rent with Ease",
    description:
      "From contemporary apartments to exceptional independent homes, explore properties for your next chapter.",
  },
  {
    number: "03",
    icon: LayoutDashboard,
    title: "Seamless Property Management",
    description:
      "Publish your properties and access your personal listings through an intuitive, dedicated dashboard.",
  },
];

export default function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-[#F5F8F7] py-20 lg:py-28">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-teal-100/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D4AF77]/40 bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#96743C]">
            <Sparkles size={15} />
            The HouseConnect Advantage
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#0B3536] md:text-5xl">

            More than a property.

            <span className="mt-2 block text-[#B08D57]">
              A better way to find home.
            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-500 md:text-lg">
            Discover a simpler, smarter and more refined
            real estate experience, designed around you.
          </p>

        </div>

        {/* Feature Cards */}
        <div className="grid gap-6 md:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.number}
                className="group relative overflow-hidden rounded-3xl border border-[#E4EBE8] bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF77] hover:shadow-xl"
              >

                {/* Top Accent */}
                <div className="absolute left-0 top-0 h-1 w-0 bg-[#D4AF77] transition-all duration-500 group-hover:w-full" />

                <div className="mb-8 flex items-center justify-between">

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF4F1] text-[#0B3536] transition-all duration-300 group-hover:bg-[#0B3536] group-hover:text-[#D4AF77]">

                    <Icon size={30} strokeWidth={1.6} />

                  </div>

                  <span className="text-3xl font-light text-[#D4AF77]/60">
                    {feature.number}
                  </span>

                </div>

                <h3 className="mb-4 text-xl font-bold tracking-tight text-[#0B3536]">
                  {feature.title}
                </h3>

                <p className="text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>

              </article>
            );
          })}

        </div>

      </div>

    </section>
  );
}
