export default function HeroSearch() {
  return (
    <section
      className="h-[60vh] bg-cover bg-center flex items-center"
      style={{
        backgroundImage: "url('/images/hero.jpeg')",
      }}
    >
      <div className="w-full bg-black/40">
        <div className="max-w-4xl mx-auto text-center py-16 px-6">
          <h2 className="text-4xl font-bold text-white mb-6">
            Find your perfect home
          </h2>

          <div className="bg-white/95 shadow-xl rounded-lg p-6 flex gap-4">
            <input
              className="border rounded px-4 py-2 w-full"
              placeholder="City (e.g. Bhubaneswar)"
            />
            <input
              className="border rounded px-4 py-2 w-full"
              placeholder="Budget"
            />
            <button className="bg-red-600 text-white px-6 rounded hover:bg-red-700">
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
