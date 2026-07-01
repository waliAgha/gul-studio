import { Link } from "react-router-dom";

function BrandStory() {
  return (
    <section className="bg-[#faf7f2] py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left */}

          <div>
            <p className="uppercase tracking-[0.45em] text-sm text-[#B08D57] mb-5">
              Our Philosophy
            </p>

            <h2 className="text-5xl leading-tight font-light mb-8">
              Designed for
              <br />
              Modern Elegance
            </h2>

            <p className="text-gray-600 leading-8 text-lg mb-10">
              Gul Studio celebrates timeless Pakistani fashion with carefully
              crafted silhouettes, luxurious fabrics, and effortless
              sophistication. Every collection is designed to make women feel
              confident, graceful and unforgettable.
            </p>

            <Link
              to="/shop"
              className="inline-block bg-black text-white! px-10 py-4 uppercase tracking-[0.25em] text-sm hover:bg-[#B08D57] transition"
            >
              Discover More
            </Link>
          </div>

          {/* Right */}

          <div>
            <img
              src="/brand-story.jpg"
              alt="Brand Story"
              className="rounded-lg object-cover h-[600px] w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrandStory;
