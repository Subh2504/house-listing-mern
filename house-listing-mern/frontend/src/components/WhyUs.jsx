export default function WhyUs() {
  const items = [
    {
      title: "Verified Listings",
      desc: "Every property is checked for accuracy and trust."
    },
    {
      title: "Best Price Guarantee",
      desc: "Direct deals with owners and builders."
    },
    {
      title: "Easy Shortlisting",
      desc: "Save, compare, and contact instantly."
    },
  ];

  return (
    <section className="bg-gray-100 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-10 text-center text-3xl font-bold text-gray-800">
          Why Choose HouseConnect?
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {items.map((i) => (
            <div
              key={i.title}
              className="rounded-xl bg-white p-8 shadow hover:shadow-lg"
            >
              <h3 className="text-xl font-semibold text-blue-600">
                {i.title}
              </h3>
              <p className="mt-3 text-gray-600">
                {i.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
