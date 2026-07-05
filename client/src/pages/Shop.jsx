import { useEffect, useMemo, useState } from "react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import ProductCard from "../components/products/ProductCard";

import { getProducts } from "../services/productService";
import { getCategories } from "../services/categoryService";

function Shop() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState("all");

  const [sortBy, setSortBy] = useState("latest");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([
          getProducts(),
          getCategories(),
        ]);

        setProducts(productsData);

        setCategories(categoriesData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (product) => product.category?.id === Number(selectedCategory),
      );
    }

    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;

      case "name":
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;

      default:
        filtered.sort((a, b) => b.id - a.id);
    }

    return filtered;
  }, [products, selectedCategory, sortBy]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="py-40 text-center text-2xl">Loading...</div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 lg:py-20">
        <div className="mb-8 sm:mb-16">
          <p className="uppercase tracking-[0.25em] sm:tracking-[0.35em] text-xs sm:text-sm text-stone-500">
            Gul Studio
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif mt-2 sm:mt-3">
            Shop
          </h1>
        </div>

        {/* Mobile: horizontal scrollable category chips */}

        <div className="lg:hidden -mx-4 px-4 mb-8 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`shrink-0 px-5 py-2 rounded-full border text-sm transition ${
              selectedCategory === "all"
                ? "bg-black text-white border-black"
                : "border-gray-300 text-gray-600"
            }`}
          >
            All
          </button>

          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id.toString())}
              className={`shrink-0 px-5 py-2 rounded-full border text-sm transition ${
                selectedCategory === category.id.toString()
                  ? "bg-black text-white border-black"
                  : "border-gray-300 text-gray-600"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-[260px_1fr] gap-8 lg:gap-14">
          {/* Sidebar — desktop only */}

          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <h3 className="text-xl font-semibold mb-6">Categories</h3>

              <button
                onClick={() => setSelectedCategory("all")}
                className={`block w-full text-left py-2 transition ${
                  selectedCategory === "all"
                    ? "text-black font-semibold"
                    : "text-gray-500 hover:text-black"
                }`}
              >
                All Products
              </button>

              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id.toString())}
                  className={`block w-full text-left py-2 transition ${
                    selectedCategory === category.id.toString()
                      ? "text-black font-semibold"
                      : "text-gray-500 hover:text-black"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </aside>

          {/* Products */}

          <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-10 gap-3 sm:gap-6">
              <p className="text-sm sm:text-base text-gray-500">
                Showing {filteredProducts.length} Products
              </p>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border px-4 py-2.5 sm:px-5 sm:py-3 text-sm sm:text-base w-full sm:w-auto"
              >
                <option value="latest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 sm:py-32">
                <h2 className="text-2xl sm:text-3xl font-serif">
                  No Products Found
                </h2>
              </div>
            ) : (
              <div className="grid grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-10">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Shop;
