import { useState } from "react";
import { loginUser } from "../api/auth";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const res = await loginUser(form);

    if (res.token) {
      localStorage.setItem("token", res.token);
      alert("Login successful");
      navigate("/");
    } else {
      alert(res.message);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50">
      <form onSubmit={submit} className="bg-white p-8 rounded shadow w-96">
        <h2 className="text-2xl font-bold mb-4">Login</h2>

        <input
          className="border w-full mb-3 px-4 py-2"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          className="border w-full mb-3 px-4 py-2"
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="bg-red-600 text-white w-full py-2 rounded mb-3">
          Login
        </button>

        <p className="text-sm mt-4">
          New user?{" "}
          <a href="/register" className="text-red-600 font-medium">
            Register here
          </a>
        </p>

      </form>
    </div>
  );
}
