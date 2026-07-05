import { FiInstagram } from "react-icons/fi";

const images = [
  "hero.jpg",
  "/brand-story.jpg",
  "look1.jpg",
  "look2.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI0m04hRNoeFsZ9J2ByfmCtIY5Pg__CkuWXi-GlocmZ1L2tqfGNzEoRCg&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb6C4QPX6k57_oYq26v2Ru-Ykdb3cGfqe7eDClx1I0oL5ExgviXbf-5gs&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1ZpaTyI1j_A4ugJ0bxT6djjcbtFtFBxL9SHKtK4YYaw&s=10g",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNW-3Ig2_w6jtcYN5UZ1V5dms4VXIJ8AJFNHm40Rz6uHAo4pXuTotZ5S2-&s=10",
];

function InstagramGallery() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[0.4em] text-[#B08D57] text-sm">
            Follow Us
          </p>

          <h2 className="text-5xl font-light mt-4">@GULSTUDIO</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {images.map((image, index) => (
            <a
              key={index}
              href="https://www.instagram.com/gul_studio__/"
              className="group relative overflow-hidden rounded-xl"
            >
              <img
                src={image}
                className="aspect-square w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition duration-500 flex items-center justify-center">
                <FiInstagram
                  size={35}
                  className="text-white opacity-0 group-hover:opacity-100 transition"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default InstagramGallery;
