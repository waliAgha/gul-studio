import { useState, useEffect } from "react";

function HeroEditor({ goBack }) {
  const [hero, setHero] = useState({
    title: "",
    subtitle: "",
    description: "",
    buttonText: "",
    buttonLink: "",
    image: "",
  });
  useEffect(() => {
    loadHero();
  }, []);
  const loadHero = async () => {
    const res = await fetch("http://localhost:5000/api/homepage/hero");

    const data = await res.json();

    if (data.data) {
      setHero(data.data);
    }
  };
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setHero({
      ...hero,
      [e.target.name]: e.target.value,
    });
  };

  const uploadImage = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();

    formData.append("image", file);

    const res = await fetch(
      "http://localhost:5000/api/upload?folder=homepage",
      {
        method: "POST",
        body: formData,
      },
    );

    const data = await res.json();

    setHero({
      ...hero,
      image: data.image,
    });
  };

  const saveHero = async () => {
    setSaving(true);

    await fetch("http://localhost:5000/api/homepage/hero", {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        data: hero,
      }),
    });

    setSaving(false);

    alert("Hero Updated");
  };

  return (
    <div className="bg-white rounded-xl border p-4 sm:p-8">
      <div className="flex justify-between items-center mb-6 sm:mb-10">
        <div>
          <button
            onClick={goBack}
            className="text-sm sm:text-base text-gray-500 hover:text-black mb-3"
          >
            ← Homepage CMS
          </button>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">
            Hero Banner
          </h1>

          <p className="text-sm sm:text-base text-gray-500 mt-1 sm:mt-2">
            This section is the first thing visitors see.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-12 items-start">
        <div>
          {hero.image && (
            <img
              src={`http://localhost:5000${hero.image}`}
              className="rounded-xl w-full h-48 sm:h-72 object-cover border mb-4 sm:mb-5"
            />
          )}

          <input type="file" accept="image/*" onChange={uploadImage} />
        </div>

        <div className="space-y-3 sm:space-y-4">
          <input
            className="border rounded-lg p-2.5 sm:p-3 w-full text-sm sm:text-base"
            name="subtitle"
            placeholder="Subtitle"
            value={hero.subtitle}
            onChange={handleChange}
          />

          <input
            className="border rounded-lg p-2.5 sm:p-3 w-full text-sm sm:text-base"
            name="title"
            placeholder="Title"
            value={hero.title}
            onChange={handleChange}
          />

          <textarea
            rows="5"
            className="border rounded-lg p-2.5 sm:p-3 w-full text-sm sm:text-base"
            name="description"
            placeholder="Description"
            value={hero.description}
            onChange={handleChange}
          />

          <input
            className="border rounded-lg p-2.5 sm:p-3 w-full text-sm sm:text-base"
            name="buttonText"
            placeholder="Button Text"
            value={hero.buttonText}
            onChange={handleChange}
          />

          <input
            className="border rounded-lg p-2.5 sm:p-3 w-full text-sm sm:text-base"
            name="buttonLink"
            placeholder="Button Link"
            value={hero.buttonLink}
            onChange={handleChange}
          />

          <button
            onClick={saveHero}
            className="w-full py-3 sm:py-4 rounded-xl bg-black text-white font-medium hover:bg-neutral-800 transition text-sm sm:text-base"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        <div className="lg:sticky lg:top-8">
          <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-5">
            Live Preview
          </h3>

          <div className="relative rounded-2xl overflow-hidden shadow-xl border h-[320px] sm:h-[450px] lg:h-[650px]">
            <img
              src={
                hero.image ? `http://localhost:5000${hero.image}` : "/hero.jpg"
              }
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/45"></div>

            <div className="relative z-10 flex flex-col justify-center h-full p-6 sm:p-8 lg:p-12 text-white">
              <p className="uppercase tracking-[0.3em] sm:tracking-[0.4em] text-xs sm:text-sm text-[#E8DCC5]">
                {hero.subtitle || "Luxury Ready-To-Wear"}
              </p>

              <h1 className="text-2xl sm:text-4xl lg:text-6xl font-light leading-tight lg:leading-none mt-3 sm:mt-5">
                {hero.title || "Timeless Elegance"}
              </h1>

              <p className="mt-4 sm:mt-8 text-sm sm:text-lg leading-6 sm:leading-8 max-w-md text-gray-200">
                {hero.description || "Designed for the modern Pakistani woman."}
              </p>

              <button className="mt-5 sm:mt-10 border border-white px-5 py-2.5 sm:px-8 sm:py-4 w-fit uppercase tracking-[0.2em] sm:tracking-[0.25em] text-xs sm:text-sm">
                {hero.buttonText || "Explore Collection"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroEditor;
