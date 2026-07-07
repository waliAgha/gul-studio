import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import { clearCart } from "../redux/slices/cartSlice";
import { createOrder } from "../services/orderService";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);

  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0,
  );

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    email: "",
    address: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    try {
      await createOrder({
        ...form,

        items: cartItems.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      });

      dispatch(clearCart());

      navigate("/order-success");
    } catch (error) {
      console.error(error);

      alert("Order Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-10">
          Checkout
        </h1>

        {/* Order summary shows FIRST on mobile so users see what they're paying for before filling a long form */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-10">
          <div className="border p-4 sm:p-6 order-1 md:order-2">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
              Order Summary
            </h2>

            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between mb-3 text-sm sm:text-base gap-3"
              >
                <span>
                  {item.title} × {item.quantity}
                </span>

                <span className="shrink-0">
                  Rs. {item.price * item.quantity}
                </span>
              </div>
            ))}

            <hr className="my-4 sm:my-6" />

            <div className="flex justify-between text-lg sm:text-xl font-bold">
              <span>Total</span>

              <span>Rs. {total}</span>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 order-2 md:order-1"
          >
            <input
              name="customerName"
              placeholder="Full Name"
              className="border w-full p-3 text-sm sm:text-base"
              onChange={handleChange}
              required
            />

            <input
              name="phone"
              placeholder="Phone"
              className="border w-full p-3 text-sm sm:text-base"
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              className="border w-full p-3 text-sm sm:text-base"
              onChange={handleChange}
              required
            />

            <textarea
              name="address"
              placeholder="Address"
              className="border w-full p-3 text-sm sm:text-base"
              rows="5"
              onChange={handleChange}
              required
            />

            <button className="bg-black text-white px-8 py-4 w-full text-sm sm:text-base">
              Place Order (Cash on Delivery)
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Checkout;
