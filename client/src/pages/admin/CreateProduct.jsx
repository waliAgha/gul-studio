import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import AdminLayout from "../../components/admin/AdminLayout";
import { getCategories } from "../../services/categoryService";
import { uploadImage } from "../../services/uploadService";
import { createProduct } from "../../services/createProductService";

function CreateProduct() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");

  const [description, setDescription] = useState("");

  const [price, setPrice] = useState("");

  const [stock, setStock] = useState("");

  const [featured, setFeatured] = useState(false);

  const [categoryId, setCategoryId] = useState("");

  const [categories, setCategories] = useState([]);

  const [image, setImage] = useState("");

  const [preview, setPreview] = useState("");

  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();

        setCategories(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchCategories();
  }, []);

  const generateSlug = (value) => {
    return value.toLowerCase().trim().replace(/\s+/g, "-");
  };

  const handleTitleChange = (e) => {
    const value = e.target.value;

    setTitle(value);

    setSlug(generateSlug(value));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    try {
      setUploading(true);

      const result = await uploadImage(file, "products");

      setImage(result.filename);

      setPreview(result.imageUrl);
    } catch (error) {
      console.error(error);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await createProduct(
        {
          title,
          slug,
          description,
          price,
          image,
          stock,
          featured,
          categoryId: Number(categoryId),
        },
        token,
      );

      alert("Product Created Successfully");

      navigate("/admin/products");
    } catch (error) {
      console.error(error);

      alert("Failed To Create Product");
    }
  };

  return (
    <AdminLayout>
      <div className="p-10">
        <h1 className="text-4xl font-bold mb-10">Create Product</h1>

        <form onSubmit={handleSubmit} className="max-w-2xl">
          <input
            type="text"
            placeholder="Title"
            className="border w-full p-3 mb-4"
            value={title}
            onChange={handleTitleChange}
          />

          <input
            type="text"
            placeholder="Slug"
            className="border w-full p-3 mb-4 bg-gray-100"
            value={slug}
            readOnly
          />

          <textarea
            placeholder="Description"
            className="border w-full p-3 mb-4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="number"
            placeholder="Price"
            className="border w-full p-3 mb-4"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <input
            type="number"
            placeholder="Stock"
            className="border w-full p-3 mb-4"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />

          <select
            className="border w-full p-3 mb-4"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            <option value="">Select Category</option>

            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          <label className="block mb-4">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />

            <span className="ml-2">Featured Product</span>
          </label>

          <input type="file" onChange={handleImageUpload} className="mb-4" />

          {uploading && <p>Uploading...</p>}

          {preview && <img src={preview} alt="Preview" className="w-40 mb-4" />}

          <button
            className="bg-black text-white px-6 py-3"
            disabled={uploading}
          >
            Save Product
          </button>
        </form>
      </div>
    </AdminLayout>
  );
}

export default CreateProduct;
