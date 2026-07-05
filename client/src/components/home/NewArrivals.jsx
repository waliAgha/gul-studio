import { useEffect, useState } from "react";

import ProductCard from "../products/ProductCard";

import { getProducts } from "../../services/productService";

function NewArrivals() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();

        setProducts([...data].reverse().slice(0, 4));
      } catch (err) {
        console.error(err);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-18 lg:py-24">
      <div className="text-center mb-8 sm:mb-16">
        <p className="uppercase tracking-[0.3em] sm:tracking-[0.4em] text-xs sm:text-sm text-[#B08D57]">
          Just Dropped
        </p>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light mt-2 sm:mt-3">
          New Arrivals
        </h2>

        <p className="text-sm sm:text-base text-gray-500 mt-3 sm:mt-5 max-w-2xl mx-auto">
          Discover our latest collection crafted for effortless elegance.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default NewArrivals;
