import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-6">Thank You!</h1>

        <p className="mb-8">Your order has been placed successfully.</p>

        <Link to="/shop" className="bg-black text-white px-8 py-4">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default OrderSuccess;
