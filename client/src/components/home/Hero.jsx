import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="relative h-[90vh] overflow-hidden">
      {/* Background Image */}

      <img
        src="/hero.jpg"
        alt="Hero"
        className="absolute inset-0 h-full w-full object-cover hero-image"
      />

      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}

      <div className="relative z-10 flex h-full items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-xl text-white ml-4 lg:ml-0">
            <p className="uppercase tracking-[0.45em] text-sm text-[#E8DCC5]">
              Luxury Ready-To-Wear
            </p>

            <h1 className="text-7xl lg:text-8xl leading-none">
              Timeless
              <br />
              Elegance
            </h1>

            <p className="mt-8 text-lg leading-8 text-gray-200 max-w-xl">
              Designed for the modern Pakistani woman. Sophisticated
              silhouettes, premium fabrics, and effortless elegance for every
              occasion.
            </p>

            <Link
              to="/shop"
              className="inline-block mt-10 border border-white px-10 py-4 uppercase tracking-[0.2em] text-sm transition-all duration-300 hover:bg-white hover:text-black!"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
