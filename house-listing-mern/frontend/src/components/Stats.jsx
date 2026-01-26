export default function Stats() {
  const stats = [
    { label: "Properties", value: "25,000+" },
    { label: "Cities", value: "120+" },
    { label: "Agents", value: "5,000+" },
    { label: "Happy Buyers", value: "1L+" },
  ];

  return (
    <section className="bg-white py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <h3 className="text-3xl font-bold text-blue-600">
              {s.value}
            </h3>
            <p className="mt-1 text-gray-600">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
