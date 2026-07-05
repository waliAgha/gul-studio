import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../../config";

function Hero() {
  const [hero, setHero] = useState({
    title: "Timeless Elegance",
    subtitle: "Luxury Ready-To-Wear",
    description:
      "Designed for the modern Pakistani woman. Sophisticated silhouettes, premium fabrics, and effortless elegance for every occasion.",
    buttonText: "Explore Collection",
    buttonLink: "/shop",
    image: "/hero.jpg",
  });

  useEffect(() => {
    loadHero();
  }, []);

  const loadHero = async () => {
    try {
      const res = await fetch(`${API_URL}/api/homepage/hero`);

      const result = await res.json();

      if (result.data) {
        setHero(result.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const imageUrl = hero.image.startsWith("http")
    ? hero.image
    : `${API_URL}${hero.image}`;

  return (
    <section className="relative h-[70vh] sm:h-[80vh] lg:h-[90vh] overflow-hidden">
      {/* Background Image */}

      <img
        src={imageUrl}
        alt={hero.title}
        className="absolute inset-0 h-full w-full object-cover hero-image"
      />

      {/* Overlay */}

      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}

      <div className="relative z-10 flex h-full items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <div className="max-w-xl text-white">
            <p className="uppercase tracking-[0.3em] sm:tracking-[0.45em] text-xs sm:text-sm text-[#E8DCC5]">
              {hero.subtitle}
            </p>

            <h1 className="text-4xl sm:text-6xl lg:text-8xl leading-tight sm:leading-none whitespace-pre-line mt-2">
              {hero.title}
            </h1>

            <p className="mt-4 sm:mt-8 text-sm sm:text-lg leading-6 sm:leading-8 text-gray-200 max-w-xl">
              {hero.description}
            </p>

            <Link
              to={hero.buttonLink}
              className="group relative inline-flex items-center gap-2 sm:gap-3 mt-6 sm:mt-10 px-6 py-3 sm:px-10 sm:py-4 overflow-hidden border border-white uppercase tracking-[0.15em] sm:tracking-[0.25em] text-xs sm:text-sm text-white transition-all duration-500"
            >
              <span className="absolute inset-0 bg-white scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"></span>

              <span className="relative z-10 transition-colors duration-500 group-hover:text-black">
                {hero.buttonText}
              </span>

              <span className="relative z-10 transition-all duration-500 group-hover:text-black group-hover:translate-x-2">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
