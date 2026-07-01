import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/slices/cartSlice";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

function Cart() {
  const dispatch = useDispatch();

  const items = useSelector((state) => state.cart.items);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <>
      <Navbar />

      <div className="container mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold mb-10">Shopping Cart</h1>

        {items.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b py-6"
              >
                <div className="flex gap-6 items-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-28 h-36 object-cover"
                  />

                  <div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>

                    <p className="mt-2">Rs. {item.price}</p>

                    <div className="flex items-center gap-4 mt-4">
                      <button
                        onClick={() => dispatch(decreaseQuantity(item.id))}
                        className="border px-3 py-1"
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => dispatch(increaseQuantity(item.id))}
                        className="border px-3 py-1"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-semibold mb-4">
                    Rs. {item.price * item.quantity}
                  </p>

                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="border px-4 py-2"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="flex justify-end mt-10">
              <div className="w-80 border p-6">
                <h2 className="text-2xl font-bold mb-6">Cart Summary</h2>

                <div className="flex justify-between mb-3">
                  <span>Total</span>

                  <span>Rs. {total}</span>
                </div>

                <Link
                  to="/checkout"
                  className="block w-full mt-6 bg-black text-white py-3 text-center"
                >
                  Proceed To Checkout
                </Link>
              </div>
            </div>
          </>
        )}
      </div>

      <Footer />
    </>
  );
}

export default Cart;
