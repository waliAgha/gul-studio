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
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center">
          <p className="uppercase tracking-[0.35em] text-sm text-stone-500">
            Discover
          </p>

          <h2 className="text-5xl font-serif mt-3"> Featured Collections</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/shop?category=${category.slug}`}
              className="relative group overflow-hidden rounded-2xl"
            >
              <img
                src={getImageUrl(category.image, "categories")}
                alt={category.name}
                className="w-full h-[520px] object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition group-hover:from-black/80" />

              <div className="absolute bottom-10 left-10 text-white">
                <h3 className="text-4xl font-serif mb-2">{category.name}</h3>

                <p className="uppercase tracking-[0.3em] text-sm">Shop Now →</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LuxuryCollections;
