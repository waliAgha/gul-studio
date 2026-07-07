import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/slices/cartSlice";

import { getImageUrl } from "../utils/getImageUrl";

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

      <div className="container mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-10">
          Shopping Cart
        </h1>

        {items.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b py-5 sm:py-6 gap-4"
              >
                <div className="flex gap-4 sm:gap-6 items-center">
                  <img
                    src={getImageUrl(item.image)}
                    alt={item.title}
                    className="w-20 h-28 sm:w-28 sm:h-36 object-cover shrink-0"
                  />

                  <div>
                    <h3 className="text-base sm:text-xl font-semibold">
                      {item.title}
                    </h3>

                    <p className="mt-1 sm:mt-2 text-sm sm:text-base">
                      Rs. {item.price}
                    </p>

                    <div className="flex items-center gap-3 sm:gap-4 mt-3 sm:mt-4">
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

                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start sm:text-right pl-24 sm:pl-0">
                  <p className="font-semibold sm:mb-4 text-sm sm:text-base">
                    Rs. {item.price * item.quantity}
                  </p>

                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="border px-4 py-2 text-sm sm:text-base"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="flex justify-center sm:justify-end mt-8 sm:mt-10">
              <div className="w-full sm:w-80 border p-5 sm:p-6">
                <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
                  Cart Summary
                </h2>

                <div className="flex justify-between mb-3 text-sm sm:text-base">
                  <span>Total</span>

                  <span>Rs. {total}</span>
                </div>

                <Link
                  to="/checkout"
                  className="block w-full mt-6 bg-black text-white! py-3 text-center"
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
