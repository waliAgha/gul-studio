import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-3xl sm:text-5xl font-bold mb-4 sm:mb-6">
          Thank You!
        </h1>

        <p className="mb-6 sm:mb-8 text-sm sm:text-base">
          Your order has been placed successfully.
        </p>

        <Link
          to="/shop"
          className="inline-block bg-black text-white! px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default OrderSuccess;
