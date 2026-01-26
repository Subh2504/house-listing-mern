import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div
      className="min-h-screen bg-fixed bg-cover"
      style={{ backgroundImage: "url('/images/house (10).jpeg')" }}
    >
      <div className="bg-white/95 min-h-screen">
        <Navbar />
        {children}
      </div>
    </div>
  );
}
