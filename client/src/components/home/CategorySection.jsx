import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import { getCategories } from "../../services/categoryService";
import { getImageUrl } from "../../utils/getImageUrl";

function CategorySection() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();

        setCategories(data.filter((category) => category.featured));
      } catch (error) {
        console.error(error);
      }
    };

    fetchCategories();
  }, []);

  return (
    <section className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.35em] text-sm text-stone-500 mb-3">
            Collections
          </p>

          <h2 className="text-5xl font-serif">Shop By Category</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/shop?category=${category.slug}`}
              className="group overflow-hidden bg-white"
            >
              <div className="relative h-[480px] overflow-hidden">
                <img
                  src={getImageUrl(category.image, "categories")}
                  alt={category.name}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition"></div>

                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3 className="text-3xl font-serif mb-2">{category.name}</h3>

                  <span className="tracking-[0.2em] uppercase text-sm">
                    Explore →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategorySection;
