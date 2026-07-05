import { Link } from "react-router-dom";

const looks = [
  "hero.jpg",
  "/brand-story.jpg",
  "look1.jpg",
  "look2.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI0m04hRNoeFsZ9J2ByfmCtIY5Pg__CkuWXi-GlocmZ1L2tqfGNzEoRCg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb6C4QPX6k57_oYq26v2Ru-Ykdb3cGfqe7eDClx1I0oL5ExgviXbf-5gs&s=10",
];

function EditorialLookbook() {
  return (
    <section className="py-28 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.45em] text-sm text-[#B08D57]">
            The Gul Studio Journal
          </p>

          <h2 className="text-5xl font-light mt-4">Elegance in Every Detail</h2>

          <p className="mt-6 max-w-2xl mx-auto text-gray-600 leading-8">
            Explore our latest editorial featuring timeless silhouettes,
            luxurious fabrics, and effortless sophistication.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-8 uppercase tracking-[0.25em] border-b border-black pb-1 hover:tracking-[0.35em] transition-all duration-500"
          >
            Explore Collection →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {looks.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl group cursor-pointer"
            >
              <img
                src={image}
                alt=""
                className="w-full h-[420px] object-cover transition duration-700 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default EditorialLookbook;
