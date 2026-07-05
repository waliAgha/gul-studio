import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import { useDispatch } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import { getProductBySlug } from "../services/productDetailsService";
import { getImageUrl } from "../utils/getImageUrl";

function ProductDetails() {
  const { slug } = useParams();

  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductBySlug(slug);

        setProduct(data);
        setActiveImage(0);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        ...product,
        quantity,
      }),
    );

    alert("Added to Cart");
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="py-40 text-center text-2xl">Loading...</div>
        <Footer />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="py-40 text-center text-2xl">Product Not Found</div>
        <Footer />
      </>
    );
  }

  const gallery =
    product.images && product.images.length > 0
      ? product.images
      : [product.image];

  return (
    <>
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-16">
        {/* Breadcrumb */}

        <div className="text-xs sm:text-sm text-gray-500 mb-6 sm:mb-10 overflow-x-auto whitespace-nowrap">
          <Link to="/" className="hover:text-black">
            Home
          </Link>

          {" / "}

          <Link to="/shop" className="hover:text-black">
            Shop
          </Link>

          {" / "}

          <span>{product.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20">
          {/* Image Gallery */}

          <div className="flex flex-col lg:flex-row gap-3 sm:gap-4">
            {/* Main Image */}

            <div className="flex-1 overflow-hidden rounded-xl bg-stone-100 order-1 lg:order-2">
              <img
                src={getImageUrl(gallery[activeImage])}
                alt={product.title}
                className="
                  w-full
                  h-[380px]
                  sm:h-[500px]
                  lg:h-[720px]
                  object-cover
                  transition-transform
                  duration-700
                  lg:hover:scale-110
                "
              />
            </div>

            {/* Thumbnails — horizontal scroll on mobile, vertical column on desktop */}

            {gallery.length > 1 && (
              <div className="flex lg:flex-col gap-3 sm:gap-4 overflow-x-auto lg:overflow-visible lg:w-24 shrink-0 order-2 lg:order-1 no-scrollbar">
                {gallery.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(index)}
                    className={`shrink-0 overflow-hidden rounded-lg bg-stone-100 border-2 transition ${
                      activeImage === index
                        ? "border-black"
                        : "border-transparent hover:border-stone-300"
                    }`}
                  >
                    <img
                      src={getImageUrl(img)}
                      alt={`${product.title} thumbnail ${index + 1}`}
                      className="w-16 h-16 sm:w-20 sm:h-20 lg:w-full lg:h-24 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}

          <div className="flex flex-col justify-center">
            {product.category && (
              <p className="uppercase tracking-[0.25em] sm:tracking-[0.35em] text-xs sm:text-sm text-stone-500">
                {product.category.name}
              </p>
            )}

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif mt-2 sm:mt-4">
              {product.title}
            </h1>

            <p className="text-2xl sm:text-3xl lg:text-4xl font-semibold mt-4 sm:mt-8">
              Rs. {Number(product.price).toLocaleString()}
            </p>

            <p className="mt-5 sm:mt-10 leading-7 sm:leading-8 text-gray-600 text-sm sm:text-lg">
              {product.description}
            </p>

            <div className="mt-6 sm:mt-10">
              <p className="text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.25em] text-stone-500 mb-3 sm:mb-4">
                Quantity
              </p>

              <div className="flex w-fit border">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-5 py-2.5 sm:px-6 sm:py-3 hover:bg-gray-100"
                >
                  −
                </button>

                <div className="px-6 py-2.5 sm:px-8 sm:py-3 border-x">
                  {quantity}
                </div>

                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-5 py-2.5 sm:px-6 sm:py-3 hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className="
                mt-8
                sm:mt-12
                bg-black
                text-white
                py-4
                sm:py-5
                uppercase
                tracking-[0.2em]
                sm:tracking-[0.25em]
                text-sm
                sm:text-base
                transition
                hover:bg-stone-800
              "
            >
              Add To Cart
            </button>

            <div className="mt-8 sm:mt-12 border-t pt-6 sm:pt-8 space-y-3 sm:space-y-4 text-gray-600 text-sm sm:text-base">
              <div className="flex justify-between">
                <span>Category</span>

                <span>{product.category?.name}</span>
              </div>

              <div className="flex justify-between">
                <span>Stock</span>

                <span>
                  {product.stock > 0
                    ? `${product.stock} Available`
                    : "Out of Stock"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default ProductDetails;
