import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import { addToCart } from "../redux/slices/cartSlice";
import { removeFromWishlist } from "../redux/slices/wishlistSlice";

import { getImageUrl } from "../utils/getImageUrl";

function Wishlist() {
  const dispatch = useDispatch();

  const wishlist = useSelector((state) => state.wishlist.items);

  const handleMoveToCart = (product) => {
    dispatch(
      addToCart({
        ...product,
        quantity: 1,
      }),
    );

    dispatch(removeFromWishlist(product.id));
  };

  if (wishlist.length === 0) {
    return (
      <>
        <Navbar />

        <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light mb-4">
            Your Wishlist is Empty
          </h1>

          <p className="text-sm sm:text-base text-gray-500 mb-8">
            Save your favourite products to view them later.
          </p>

          <Link
            to="/shop"
            className="bg-black text-white! px-8 py-4 uppercase tracking-[0.2em] text-sm"
          >
            Continue Shopping
          </Link>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light mb-8 sm:mb-12">
          Wishlist
        </h1>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {wishlist.map((product) => (
            <div key={product.id} className="border rounded-xl overflow-hidden">
              <Link to={`/product/${product.slug}`}>
                <img
                  src={getImageUrl(product.image)}
                  alt={product.title}
                  className="w-full h-[200px] sm:h-[280px] lg:h-[360px] object-cover"
                />
              </Link>

              <div className="p-3 sm:p-5">
                <h3 className="text-sm sm:text-xl font-serif line-clamp-1">
                  {product.title}
                </h3>

                <p className="mt-1 sm:mt-2 text-sm sm:text-base font-semibold">
                  Rs. {Number(product.price).toLocaleString()}
                </p>

                <button
                  onClick={() => handleMoveToCart(product)}
                  className="mt-3 sm:mt-6 w-full bg-black text-white py-2 sm:py-3 uppercase tracking-[0.1em] sm:tracking-[0.15em] text-[10px] sm:text-sm"
                >
                  Move To Cart
                </button>

                <button
                  onClick={() => dispatch(removeFromWishlist(product.id))}
                  className="mt-2 sm:mt-3 w-full border py-2 sm:py-3 uppercase tracking-[0.1em] sm:tracking-[0.15em] text-[10px] sm:text-sm hover:bg-red-50"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Wishlist;
