import { useEffect, useState } from "react";

import ProductCard from "../products/ProductCard";
import { getProducts } from "../../services/productService";

function FeaturedProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();

        setProducts(data.filter((product) => product.featured));
      } catch (error) {
        console.error(error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.35em] text-sm text-stone-500">
              New Arrivals
            </p>

            <h2 className="text-6xl font-light font-serif mt-3">
              Featured Products
            </h2>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedProducts;
