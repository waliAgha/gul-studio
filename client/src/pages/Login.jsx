import { reloadCart, mergeGuestCart } from "../redux/slices/cartSlice";

import {
  reloadWishlist,
  mergeGuestWishlist,
} from "../redux/slices/wishlistSlice";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useDispatch } from "react-redux";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import { loginUser } from "../services/authService";
import { loginSuccess } from "../redux/slices/authSlice";

function Login() {
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const data = await loginUser({
        email,
        password,
      });

      dispatch(loginSuccess(data));

      // Load this user's saved cart & wishlist
      dispatch(reloadCart());
      dispatch(reloadWishlist());

      // Merge guest data into this account
      dispatch(mergeGuestCart());
      dispatch(mergeGuestWishlist());

      alert("Login Successful");

      if (data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Login.jsx — only the JSX return changed, rest of the file stays identical
  return (
    <>
      <Navbar />

      <section className="min-h-[80vh] flex items-center justify-center px-4 sm:px-6 py-12 sm:py-20">
        <div className="w-full max-w-md border rounded-xl p-6 sm:p-10 shadow-sm">
          <h1 className="text-2xl sm:text-4xl font-serif text-center mb-6 sm:mb-8">
            Welcome Back
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <input
              type="email"
              placeholder="Email Address"
              className="border w-full p-3 sm:p-4 rounded outline-none text-sm sm:text-base"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              className="border w-full p-3 sm:p-4 rounded outline-none text-sm sm:text-base"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              disabled={loading}
              className="w-full bg-black text-white py-3 sm:py-4 uppercase tracking-[0.2em] text-sm hover:bg-stone-800 transition"
            >
              {loading ? "Signing In..." : "Login"}
            </button>
          </form>

          <p className="mt-6 sm:mt-8 text-center text-sm sm:text-base text-gray-500">
            Don't have an account?
            <Link to="/register" className="ml-2 text-black font-medium">
              Register
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Login;
