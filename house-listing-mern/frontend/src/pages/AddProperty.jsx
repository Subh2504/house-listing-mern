export default function AddProperty() {
  return (
    <div className="max-w-xl mx-auto p-8">
      <h2 className="text-2xl font-bold mb-6">Post Property</h2>

      <input className="border w-full mb-3 px-4 py-2" placeholder="Title" />
      <input className="border w-full mb-3 px-4 py-2" placeholder="City" />
      <input className="border w-full mb-3 px-4 py-2" placeholder="Price" />
      <input className="border w-full mb-3 px-4 py-2" placeholder="BHK" />

      <button className="bg-red-600 text-white w-full py-2 rounded hover:bg-red-700">
        Submit
      </button>
    </div>
  );
}
