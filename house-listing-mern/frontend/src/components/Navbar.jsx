import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white shadow">
      <h1 className="text-xl font-bold text-red-600">HouseConnect</h1>

      <div className="flex gap-6 items-center">
        <Link to="/">Home</Link>
        <Link to="/listings">Buy</Link>

        {token ? (
          <>
            <Link
              to="/add-property"
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              Post Property
            </Link>
            <button onClick={logout} className="text-gray-600">
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}
