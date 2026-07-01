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

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductBySlug(slug);

        setProduct(data);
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

  return (
    <>
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-16">
        {/* Breadcrumb */}

        <div className="text-sm text-gray-500 mb-10">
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Image */}

          <div className="overflow-hidden rounded-xl bg-stone-100">
            <img
              src={getImageUrl(product.image)}
              alt={product.title}
              className="
                w-full
                h-[720px]
                object-cover
                transition-transform
                duration-700
                hover:scale-110
              "
            />
          </div>

          {/* Details */}

          <div className="flex flex-col justify-center">
            {product.category && (
              <p className="uppercase tracking-[0.35em] text-sm text-stone-500">
                {product.category.name}
              </p>
            )}

            <h1 className="text-6xl font-serif mt-4">{product.title}</h1>

            <p className="text-4xl font-semibold mt-8">
              Rs. {Number(product.price).toLocaleString()}
            </p>

            <p className="mt-10 leading-8 text-gray-600 text-lg">
              {product.description}
            </p>

            <div className="mt-10">
              <p className="text-sm uppercase tracking-[0.25em] text-stone-500 mb-4">
                Quantity
              </p>

              <div className="flex w-fit border">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-6 py-3 hover:bg-gray-100"
                >
                  −
                </button>

                <div className="px-8 py-3 border-x">{quantity}</div>

                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-6 py-3 hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className="
                mt-12
                bg-black
                text-white
                py-5
                uppercase
                tracking-[0.25em]
                transition
                hover:bg-stone-800
              "
            >
              Add To Cart
            </button>

            <div className="mt-12 border-t pt-8 space-y-4 text-gray-600">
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
