import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

function Profile() {
  const user = useSelector((state) => state.auth.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <Navbar />

      <section className="max-w-5xl mx-auto px-6 py-20">
        <h1 className="text-5xl font-serif mb-10">My Account</h1>

        <div className="bg-white border rounded-xl p-8 shadow-sm">
          <div className="space-y-6">
            <div>
              <p className="text-gray-500">Full Name</p>

              <h2 className="text-2xl font-semibold">{user.name}</h2>
            </div>

            <div>
              <p className="text-gray-500">Email</p>

              <h2 className="text-xl">{user.email}</h2>
            </div>

            <div>
              <p className="text-gray-500">Account Type</p>

              <h2 className="capitalize text-xl">{user.role}</h2>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Profile;
