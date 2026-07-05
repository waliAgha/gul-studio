import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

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
      const res = await fetch("http://localhost:5000/api/homepage/hero");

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
    : `http://localhost:5000${hero.image}`;

  return (
    <section className="relative h-[90vh] overflow-hidden">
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
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-xl text-white ml-4 lg:ml-0">
            <p className="uppercase tracking-[0.45em] text-sm text-[#E8DCC5]">
              {hero.subtitle}
            </p>

            <h1 className="text-7xl lg:text-8xl leading-none whitespace-pre-line">
              {hero.title}
            </h1>

            <p className="mt-8 text-lg leading-8 text-gray-200 max-w-xl">
              {hero.description}
            </p>

            <Link
              to={hero.buttonLink}
              className="group relative inline-flex items-center gap-3 mt-10 px-10 py-4 overflow-hidden border border-white uppercase tracking-[0.25em] text-sm text-white transition-all duration-500"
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
