import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import { registerUser } from "../services/authService";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      await registerUser({
        name,
        email,
        password,
      });

      alert("Registration Successful");

      navigate("/login");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className="min-h-[80vh] flex items-center justify-center px-4 sm:px-6 py-12 sm:py-20">
        <div className="w-full max-w-md border rounded-xl p-6 sm:p-10 shadow-sm">
          <h1 className="text-2xl sm:text-4xl font-serif text-center mb-6 sm:mb-8">
            Create Account
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <input
              type="text"
              placeholder="Full Name"
              className="border w-full p-3 sm:p-4 rounded outline-none text-sm sm:text-base"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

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

            <input
              type="password"
              placeholder="Confirm Password"
              className="border w-full p-3 sm:p-4 rounded outline-none text-sm sm:text-base"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <button
              disabled={loading}
              className="w-full bg-black text-white py-3 sm:py-4 uppercase tracking-[0.2em] text-sm hover:bg-stone-800 transition"
            >
              {loading ? "Creating Account..." : "Register"}
            </button>
          </form>

          <p className="mt-6 sm:mt-8 text-center text-sm sm:text-base text-gray-500">
            Already have an account?
            <Link to="/login" className="ml-2 text-black font-medium">
              Login
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Register;
