import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";

import { addToCart } from "../../redux/slices/cartSlice";
import { toggleWishlist } from "../../redux/slices/wishlistSlice";

import { getImageUrl } from "../../utils/getImageUrl";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const wishlistItems = useSelector((state) => state.wishlist.items);

  const isWishlisted = wishlistItems.some(
    (item) => item.id === product.id,
  );

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    dispatch(toggleWishlist(product));
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    dispatch(
      addToCart({
        ...product,
        quantity: 1,
      }),
    );
  };

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group block"
    >
      <div className="overflow-hidden rounded-xl bg-stone-100">

        <div className="relative overflow-hidden">

          <img
            src={getImageUrl(product.image)}
            alt={product.title}
            className="w-full h-[420px] object-cover transition duration-700 group-hover:scale-110"
          />

          {/* Wishlist */}

          <button
            onClick={handleWishlist}
            className="absolute top-4 right-4 bg-white rounded-full p-3 shadow-lg transition hover:scale-110"
          >
            {isWishlisted ? (
              <FaHeart className="text-red-500 text-lg" />
            ) : (
              <FiHeart className="text-lg" />
            )}
          </button>

          {/* Featured */}

          {product.featured && (
            <span className="absolute top-4 left-4 bg-white px-3 py-1 text-xs uppercase tracking-[0.2em] shadow">
              Featured
            </span>
          )}

          {/* Add To Cart */}

          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition duration-500">

            <button
              onClick={handleAddToCart}
              className="w-full bg-black text-white py-4 uppercase tracking-[0.2em]"
            >
              Add To Cart
            </button>

          </div>

        </div>

      </div>

      <div className="mt-5">

        <h3 className="text-2xl font-serif group-hover:text-stone-700 transition">
          {product.title}
        </h3>

        <p className="mt-2 text-lg font-semibold">
          Rs. {Number(product.price).toLocaleString()}
        </p>

      </div>

    </Link>
  );
}

export default ProductCard;