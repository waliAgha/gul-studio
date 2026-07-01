import { useEffect, useState } from "react";

import ProductCard from "../products/ProductCard";

import { getProducts } from "../../services/productService";

function NewArrivals() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();

        // newest first
        setProducts([...data].reverse().slice(0, 4));
      } catch (err) {
        console.error(err);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center mb-16">
        <p className="uppercase tracking-[0.4em] text-sm text-[#B08D57]">
          Just Dropped
        </p>

        <h2 className="text-5xl font-light mt-3">New Arrivals</h2>

        <p className="text-gray-500 mt-5 max-w-2xl mx-auto">
          Discover our latest collection crafted for effortless elegance.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default NewArrivals;
