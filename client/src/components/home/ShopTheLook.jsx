import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../../config";
import { getImageUrl } from "../../utils/getImageUrl";

function ShopTheLook() {
  const [shop, setShop] = useState({
    title: "Shop The Look",
    description:
      "Curated outfits styled to perfection. Discover complete looks inspired by effortless elegance.",
    products: [],
  });

  useEffect(() => {
    loadShop();
  }, []);

  const loadShop = async () => {
    try {
      const res = await fetch(`${API_URL}/api/homepage/shop`);

      const result = await res.json();

      if (result.data) {
        setShop(result.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-16">
          <p className="uppercase tracking-[0.3em] sm:tracking-[0.4em] text-xs sm:text-sm text-[#B08D57]">
            Inspiration
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light mt-3">
            {shop.title || "Shop The Look"}
          </h2>

          <p className="mt-3 sm:mt-5 text-sm sm:text-base text-gray-500 max-w-2xl mx-auto">
            {shop.description}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-10">
          {shop.products?.map((product) => (
            <div
              key={product.id}
              className="group relative overflow-hidden rounded-xl"
            >
              <img
                src={getImageUrl(product.image)}
                alt={product.title}
                className="h-[380px] sm:h-[500px] lg:h-[650px] w-full object-cover duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              <div className="absolute bottom-5 left-5 sm:bottom-10 sm:left-10 text-white">
                <p className="uppercase tracking-[0.2em] sm:tracking-[0.3em] text-xs sm:text-sm">
                  {product.category?.name}
                </p>

                <h3 className="text-xl sm:text-3xl lg:text-4xl font-light mt-2 sm:mt-3">
                  {product.title}
                </h3>

                <p className="mt-1 sm:mt-3 text-base sm:text-xl font-medium">
                  Rs. {Number(product.price).toLocaleString()}
                </p>

                <Link
                  to={`/product/${product.slug}`}
                  className="inline-block mt-4 sm:mt-8 border border-white px-5 py-2 sm:px-8 sm:py-3 uppercase tracking-[0.15em] sm:tracking-[0.2em] text-xs sm:text-sm hover:bg-white hover:text-black transition"
                >
                  Shop Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ShopTheLook;
