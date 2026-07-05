import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import { getMyOrders } from "../services/myOrdersService";

function MyOrders() {
  const user = useSelector((state) => state.auth.user);

  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getMyOrders();

        setOrders(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-[70vh] flex items-center justify-center">
          Loading...
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-20">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif mb-8 sm:mb-12">
          My Orders
        </h1>

        {orders.length === 0 ? (
          <div className="border rounded-xl p-8 sm:p-12 text-center">
            <h2 className="text-xl sm:text-3xl mb-3 sm:mb-4">No Orders Yet</h2>

            <p className="text-sm sm:text-base text-gray-500">
              Once you place an order, it will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="border rounded-xl p-4 sm:p-6 hover:shadow-md transition"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                  <div>
                    <h2 className="text-lg sm:text-2xl font-semibold">
                      Order #{order.id}
                    </h2>

                    <p className="text-sm sm:text-base text-gray-500 mt-1 sm:mt-2">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-lg sm:text-xl font-semibold">
                      Rs. {Number(order.totalPrice).toLocaleString()}
                    </p>

                    <span className="inline-block mt-1 sm:mt-2 px-4 py-1 rounded-full bg-stone-100 text-sm">
                      {order.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}

export default MyOrders;
