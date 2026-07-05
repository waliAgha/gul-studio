import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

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
      const res = await fetch("http://localhost:5000/api/homepage/brand");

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
    : `http://localhost:5000${brand.image}`;

  return (
    <section className="bg-[#faf7f2] py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left */}

          <div>
            <p className="uppercase tracking-[0.45em] text-sm text-[#B08D57] mb-5">
              {brand.subtitle}
            </p>

            <h2 className="text-5xl leading-tight font-light mb-8 whitespace-pre-line">
              {brand.title}
            </h2>

            <p className="text-gray-600 leading-8 text-lg mb-10">
              {brand.description}
            </p>

            <Link
              to={brand.buttonLink}
              className="inline-block bg-black text-white! px-10 py-4 uppercase tracking-[0.25em] text-sm hover:bg-[#B08D57] transition"
            >
              {brand.buttonText}
            </Link>
          </div>

          {/* Right */}

          <div>
            <img
              src={imageUrl}
              alt={brand.title}
              className="rounded-lg object-cover h-[600px] w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrandStory;
