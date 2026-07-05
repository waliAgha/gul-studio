import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getProducts } from "../../services/productService";
import { getImageUrl } from "../../utils/getImageUrl";

function EditorialLookbook() {
  const [looks, setLooks] = useState([]);

  useEffect(() => {
    const fetchLooks = async () => {
      try {
        const data = await getProducts();

        // Take up to 6 products; if fewer exist, use whatever is available
        setLooks(data.slice(0, 6));
      } catch (err) {
        console.error(err);
      }
    };

    fetchLooks();
  }, []);

  // Don't render an empty/broken section if there are no products yet
  if (looks.length === 0) {
    return null;
  }

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-16">
          <p className="uppercase tracking-[0.3em] sm:tracking-[0.45em] text-xs sm:text-sm text-[#B08D57]">
            The Gul Studio Journal
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light mt-3 sm:mt-4">
            Elegance in Every Detail
          </h2>

          <p className="mt-4 sm:mt-6 max-w-2xl mx-auto text-sm sm:text-base text-gray-600 leading-6 sm:leading-8">
            Explore our latest editorial featuring timeless silhouettes,
            luxurious fabrics, and effortless sophistication.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-5 sm:mt-8 uppercase tracking-[0.2em] sm:tracking-[0.25em] text-xs sm:text-sm border-b border-black pb-1 hover:tracking-[0.35em] transition-all duration-500"
          >
            Explore Collection →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
          {looks.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.slug}`}
              className="overflow-hidden rounded-xl sm:rounded-2xl group cursor-pointer block"
            >
              <img
                src={getImageUrl(product.image)}
                alt={product.title}
                className="w-full h-[180px] sm:h-[300px] lg:h-[420px] object-cover transition duration-700 group-hover:scale-110"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default EditorialLookbook;
