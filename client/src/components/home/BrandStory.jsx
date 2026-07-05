import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../../config";

function BrandStory() {
  const [brand, setBrand] = useState({
    title: "Designed for\nModern Elegance",
    subtitle: "Our Philosophy",
    description:
      "Gul Studio celebrates timeless Pakistani fashion with carefully crafted silhouettes, luxurious fabrics, and effortless sophistication. Every collection is designed to make women feel confident, graceful and unforgettable.",
    buttonText: "Discover More",
    buttonLink: "/shop",
    image: "/brand-story.jpg",
  });

  useEffect(() => {
    loadBrandStory();
  }, []);

  const loadBrandStory = async () => {
    try {
      const res = await fetch(`${API_URL}/api/homepage/brand`);

      const result = await res.json();

      if (result.data) {
        setBrand(result.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const imageUrl = brand.image.startsWith("http")
    ? brand.image
    : `${API_URL}${brand.image}`;

  return (
    <section className="bg-[#faf7f2] py-14 sm:py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-20 items-center">
          {/* Left */}

          <div>
            <p className="uppercase tracking-[0.3em] sm:tracking-[0.45em] text-xs sm:text-sm text-[#B08D57] mb-3 sm:mb-5">
              {brand.subtitle}
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl leading-tight font-light mb-4 sm:mb-8 whitespace-pre-line">
              {brand.title}
            </h2>

            <p className="text-gray-600 leading-6 sm:leading-8 text-sm sm:text-lg mb-6 sm:mb-10">
              {brand.description}
            </p>

            <Link
              to={brand.buttonLink}
              className="inline-block bg-black text-white! px-7 py-3 sm:px-10 sm:py-4 uppercase tracking-[0.2em] sm:tracking-[0.25em] text-xs sm:text-sm hover:bg-[#B08D57] transition"
            >
              {brand.buttonText}
            </Link>
          </div>

          {/* Right */}

          <div>
            <img
              src={imageUrl}
              alt={brand.title}
              className="rounded-lg object-cover h-[300px] sm:h-[420px] lg:h-[600px] w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrandStory;
