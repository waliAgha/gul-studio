import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import { getCategories } from "../../services/categoryService";
import { getImageUrl } from "../../utils/getImageUrl";

function LuxuryCollections() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();

        setCategories(data.filter((category) => category.featured));
      } catch (err) {
        console.error(err);
      }
    };

    fetchCategories();
  }, []);

  return (
    <section className="py-12 sm:py-18 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8 sm:mb-16 text-center">
          <p className="uppercase tracking-[0.25em] sm:tracking-[0.35em] text-xs sm:text-sm text-stone-500">
            Discover
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif mt-2 sm:mt-3">
            Featured Collections
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/shop?category=${category.slug}`}
              className="relative group overflow-hidden rounded-2xl"
            >
              <img
                src={getImageUrl(category.image, "categories")}
                alt={category.name}
                className="w-full h-[280px] sm:h-[400px] lg:h-[520px] object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition group-hover:from-black/80" />

              <div className="absolute bottom-5 left-5 sm:bottom-10 sm:left-10 text-white">
                <h3 className="text-xl sm:text-3xl lg:text-4xl font-serif mb-1 sm:mb-2">
                  {category.name}
                </h3>

                <p className="uppercase tracking-[0.2em] sm:tracking-[0.3em] text-xs sm:text-sm">
                  Shop Now →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LuxuryCollections;
