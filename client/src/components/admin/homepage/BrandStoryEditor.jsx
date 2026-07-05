import { useEffect, useState } from "react";

function BrandStoryEditor({ goBack }) {
  const [saving, setSaving] = useState(false);

  const [brand, setBrand] = useState({
    title: "",
    description: "",
    buttonText: "",
    buttonLink: "",
    image: "",
  });

  useEffect(() => {
    loadBrand();
  }, []);

  const loadBrand = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/homepage/brand");

      const data = await res.json();

      if (data.data) {
        setBrand(data.data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    setBrand({
      ...brand,
      [e.target.name]: e.target.value,
    });
  };

  const uploadImage = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();

    formData.append("image", file);

    try {
      const res = await fetch(
        "http://localhost:5000/api/upload?folder=homepage",
        {
          method: "POST",
          body: formData,
        },
      );

      const data = await res.json();

      setBrand({
        ...brand,
        image: data.image,
      });

      alert("Image uploaded");
    } catch (error) {
      console.error(error);

      alert("Image upload failed");
    }
  };

  const saveBrand = async () => {
    try {
      setSaving(true);

      await fetch("http://localhost:5000/api/homepage/brand", {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          data: brand,
        }),
      });

      alert("Brand Story Updated");
    } catch (error) {
      console.error(error);

      alert("Update Failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6 sm:mb-10">
        <div>
          <button
            onClick={goBack}
            className="text-sm sm:text-base text-gray-500 hover:text-black mb-3"
          >
            ← Homepage CMS
          </button>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">
            Brand Story
          </h1>

          <p className="text-sm sm:text-base text-gray-500 mt-1 sm:mt-2">
            Manage your homepage Brand Story section.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-12 items-start">
        {/* Left Side */}

        <div className="bg-white rounded-xl border p-4 sm:p-8 space-y-4 sm:space-y-5">
          <div>
            <label className="block font-medium mb-2 text-sm sm:text-base">
              Title
            </label>

            <input
              className="border rounded-lg p-2.5 sm:p-3 w-full text-sm sm:text-base"
              name="title"
              value={brand.title}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block font-medium mb-2 text-sm sm:text-base">
              Description
            </label>

            <textarea
              rows="6"
              className="border rounded-lg p-2.5 sm:p-3 w-full text-sm sm:text-base"
              name="description"
              value={brand.description}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block font-medium mb-2 text-sm sm:text-base">
              Button Text
            </label>

            <input
              className="border rounded-lg p-2.5 sm:p-3 w-full text-sm sm:text-base"
              name="buttonText"
              value={brand.buttonText}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block font-medium mb-2 text-sm sm:text-base">
              Button Link
            </label>

            <input
              className="border rounded-lg p-2.5 sm:p-3 w-full text-sm sm:text-base"
              name="buttonLink"
              value={brand.buttonLink}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block font-medium mb-2 text-sm sm:text-base">
              Brand Image
            </label>

            <input type="file" accept="image/*" onChange={uploadImage} />
          </div>

          <button
            onClick={saveBrand}
            className="w-full py-3 sm:py-4 rounded-xl bg-black text-white font-medium hover:bg-neutral-800 transition text-sm sm:text-base"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        {/* Right Side */}

        <div className="lg:sticky lg:top-8">
          <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-5">
            Live Preview
          </h3>

          <div className="rounded-2xl overflow-hidden shadow-xl border bg-white">
            <img
              src={
                brand.image
                  ? `http://localhost:5000${brand.image}`
                  : "/placeholder.jpg"
              }
              alt="Brand Preview"
              className="w-full h-48 sm:h-80 object-cover"
            />

            <div className="p-5 sm:p-10">
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-light">
                {brand.title || "Crafted with Passion"}
              </h2>

              <p className="mt-3 sm:mt-6 text-sm sm:text-base text-gray-600 leading-6 sm:leading-8">
                {brand.description ||
                  "Every Gul Studio piece is thoughtfully designed to celebrate elegance, confidence, and timeless fashion."}
              </p>

              <button className="mt-4 sm:mt-8 bg-black text-white px-5 py-2.5 sm:px-8 sm:py-4 rounded-lg text-sm sm:text-base">
                {brand.buttonText || "Discover More"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BrandStoryEditor;
