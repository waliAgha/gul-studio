import { Link } from "react-router-dom";
import { FiHeart, FiShoppingBag } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";

import { toggleWishlist } from "../../redux/slices/wishlistSlice";
import { addToCart } from "../../redux/slices/cartSlice";

import { getImageUrl } from "../../utils/getImageUrl";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const wishlistItems = useSelector((state) => state.wishlist.items);

  const isWishlisted = wishlistItems.some((item) => item.id === product.id);

  const handleWishlist = () => {
    dispatch(toggleWishlist(product));
  };

  const handleCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className="group cursor-pointer">
      {/* Image */}

      <div className="relative overflow-hidden rounded-2xl bg-[#f8f8f8] shadow-sm transition-all duration-500 md:group-hover:-translate-y-2 md:group-hover:shadow-2xl">
        <Link to={`/product/${product.slug}`}>
          <img
            src={getImageUrl(product.image)}
            alt={product.title}
            className="h-[260px] sm:h-[340px] md:h-[430px] w-full object-cover transition-all duration-700 ease-out md:group-hover:scale-110"
          />
        </Link>

        {/* Dark overlay */}

        <div className="pointer-events-none absolute inset-0 bg-black/0 md:group-hover:bg-black/10 transition duration-500" />

        {/* Featured */}

        {product.featured && (
          <span className="absolute left-3 top-3 sm:left-5 sm:top-5 bg-black text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em]">
            Featured
          </span>
        )}

        {/* Stock */}

        {product.stock <= 5 && product.stock > 0 && (
          <span className="absolute left-3 bottom-16 sm:left-5 sm:bottom-24 bg-red-500 text-white px-2.5 py-1 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs">
            Only {product.stock} Left
          </span>
        )}

        {product.stock === 0 && (
          <span className="absolute left-3 bottom-16 sm:left-5 sm:bottom-24 bg-gray-700 text-white px-2.5 py-1 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs">
            Out of Stock
          </span>
        )}

        {/* Wishlist */}

        <button
          onClick={handleWishlist}
          className="absolute right-3 top-3 sm:right-5 sm:top-5 h-9 w-9 sm:h-12 sm:w-12 rounded-full bg-white shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
        >
          <FiHeart
            size={16}
            className={`sm:hidden ${
              isWishlisted ? "text-red-500 fill-red-500" : "text-gray-700"
            }`}
          />
          <FiHeart
            size={20}
            className={`hidden sm:block ${
              isWishlisted ? "text-red-500 fill-red-500" : "text-gray-700"
            }`}
          />
        </button>

        {/* Add To Cart — always visible on mobile, hover-reveal on desktop */}

        <button
          onClick={handleCart}
          disabled={product.stock === 0}
          className={`absolute bottom-0 left-0 w-full py-3 sm:py-4 uppercase tracking-[0.15em] sm:tracking-[0.22em] text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-300
            ${
              product.stock === 0
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-black text-white translate-y-0 md:translate-y-full md:group-hover:translate-y-0 hover:bg-[#B08D57]"
            }`}
        >
          <FiShoppingBag />
          {product.stock === 0 ? "Out of Stock" : "Add To Cart"}
        </button>
      </div>

      {/* Product Info */}

      <div className="mt-4 sm:mt-6">
        <p className="uppercase tracking-[0.15em] sm:tracking-[0.2em] text-[10px] sm:text-xs text-[#B08D57]">
          {product.category?.name}
        </p>

        <Link
          to={`/product/${product.slug}`}
          className="block mt-1 sm:mt-2 text-base sm:text-lg md:text-xl font-medium hover:text-[#B08D57] transition line-clamp-1"
        >
          {product.title}
        </Link>

        <div className="mt-2 sm:mt-3 flex items-center justify-between">
          <p className="text-lg sm:text-xl md:text-2xl font-semibold">
            Rs. {Number(product.price).toLocaleString()}
          </p>

          <span className="text-xs sm:text-sm text-gray-500">
            {product.stock} in stock
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
