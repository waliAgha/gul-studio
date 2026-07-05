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
      <div className="flex justify-between items-center mb-10">
        <div>
          <button
            onClick={goBack}
            className="text-gray-500 hover:text-black mb-3"
          >
            ← Homepage CMS
          </button>

          <h1 className="text-4xl font-semibold">Brand Story</h1>

          <p className="text-gray-500 mt-2">
            Manage your homepage Brand Story section.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Left Side */}

        <div className="bg-white rounded-xl border p-8 space-y-5">
          <div>
            <label className="block font-medium mb-2">Title</label>

            <input
              className="border rounded-lg p-3 w-full"
              name="title"
              value={brand.title}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Description</label>

            <textarea
              rows="6"
              className="border rounded-lg p-3 w-full"
              name="description"
              value={brand.description}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Button Text</label>

            <input
              className="border rounded-lg p-3 w-full"
              name="buttonText"
              value={brand.buttonText}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Button Link</label>

            <input
              className="border rounded-lg p-3 w-full"
              name="buttonLink"
              value={brand.buttonLink}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Brand Image</label>

            <input type="file" accept="image/*" onChange={uploadImage} />
          </div>

          <button
            onClick={saveBrand}
            className="w-full py-4 rounded-xl bg-black text-white font-medium hover:bg-neutral-800 transition"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        {/* Right Side */}

        <div className="sticky top-8">
          <h3 className="text-xl font-semibold mb-5">Live Preview</h3>

          <div className="rounded-2xl overflow-hidden shadow-xl border bg-white">
            <img
              src={
                brand.image
                  ? `http://localhost:5000${brand.image}`
                  : "/placeholder.jpg"
              }
              alt="Brand Preview"
              className="w-full h-80 object-cover"
            />

            <div className="p-10">
              <h2 className="text-4xl font-light">
                {brand.title || "Crafted with Passion"}
              </h2>

              <p className="mt-6 text-gray-600 leading-8">
                {brand.description ||
                  "Every Gul Studio piece is thoughtfully designed to celebrate elegance, confidence, and timeless fashion."}
              </p>

              <button className="mt-8 bg-black text-white px-8 py-4 rounded-lg">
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
