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

      <div className="relative overflow-hidden rounded-2xl bg-[#f8f8f8] shadow-sm transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl">
        <Link to={`/product/${product.slug}`}>
          <img
            src={getImageUrl(product.image)}
            alt={product.title}
            className="h-[430px] w-full object-cover transition-all duration-700 ease-out group-hover:scale-110"
          />
        </Link>

        {/* Dark overlay */}

        <div className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/10 transition duration-500" />

        {/* Featured */}

        {product.featured && (
          <span className="absolute left-5 top-5 bg-black text-white px-4 py-2 rounded-full text-xs uppercase tracking-[0.25em]">
            Featured
          </span>
        )}

        {/* Stock */}

        {product.stock <= 5 && product.stock > 0 && (
          <span className="absolute left-5 bottom-24 bg-red-500 text-white px-3 py-1 rounded-full text-xs">
            Only {product.stock} Left
          </span>
        )}

        {product.stock === 0 && (
          <span className="absolute left-5 bottom-24 bg-gray-700 text-white px-3 py-1 rounded-full text-xs">
            Out of Stock
          </span>
        )}

        {/* Wishlist */}

        <button
          onClick={handleWishlist}
          className="absolute right-5 top-5 h-12 w-12 rounded-full bg-white shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
        >
          <FiHeart
            size={20}
            className={
              isWishlisted ? "text-red-500 fill-red-500" : "text-gray-700"
            }
          />
        </button>

        {/* Add To Cart */}

        <button
          onClick={handleCart}
          disabled={product.stock === 0}
          className={`absolute bottom-0 left-0 w-full py-4 uppercase tracking-[0.22em] text-sm flex items-center justify-center gap-2 transition-all duration-300
            ${
              product.stock === 0
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-black text-white translate-y-full group-hover:translate-y-0 hover:bg-[#B08D57]"
            }`}
        >
          <FiShoppingBag />
          {product.stock === 0 ? "Out of Stock" : "Add To Cart"}
        </button>
      </div>

      {/* Product Info */}

      <div className="mt-6">
        <p className="uppercase tracking-[0.2em] text-xs text-[#B08D57]">
          {product.category?.name}
        </p>

        <Link
          to={`/product/${product.slug}`}
          className="block mt-2 text-xl font-medium hover:text-[#B08D57] transition"
        >
          {product.title}
        </Link>

        <div className="mt-3 flex items-center justify-between">
          <p className="text-2xl font-semibold">
            Rs. {Number(product.price).toLocaleString()}
          </p>

          <span className="text-sm text-gray-500">
            {product.stock} in stock
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
