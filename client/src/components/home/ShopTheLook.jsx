import { Link } from "react-router-dom";

const looks = [
  {
    id: 1,
    image: "/look1.jpg",
    title: "Evening Elegance",
    subtitle: "Luxury Pret Collection",
  },
  {
    id: 2,
    image: "/look2.jpg",
    title: "Minimal Grace",
    subtitle: "Ready To Wear",
  },
];

function ShopTheLook() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.4em] text-sm text-[#B08D57]">
            Inspiration
          </p>

          <h2 className="text-5xl font-light mt-4">Shop The Look</h2>

          <p className="mt-5 text-gray-500 max-w-2xl mx-auto">
            Curated outfits styled to perfection. Discover complete looks
            inspired by effortless elegance.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {looks.map((look) => (
            <div
              key={look.id}
              className="group relative overflow-hidden rounded-xl"
            >
              <img
                src={look.image}
                alt={look.title}
                className="h-[650px] w-full object-cover duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              <div className="absolute bottom-10 left-10 text-white">
                <p className="uppercase tracking-[0.3em] text-sm">
                  {look.subtitle}
                </p>

                <h3 className="text-4xl font-light mt-3">{look.title}</h3>

                <Link
                  to="/shop"
                  className="inline-block mt-8 border border-white px-8 py-3 uppercase tracking-[0.2em] text-sm hover:bg-white hover:text-black transition"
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
