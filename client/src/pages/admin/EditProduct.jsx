import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { getCategories } from "../../services/categoryService";

import { uploadImage } from "../../services/uploadService";

import { updateProduct } from "../../services/updateProductService";

import AdminLayout from "../../components/admin/AdminLayout";

import { API_URL } from "../../config";

import { getImageUrl } from "../../utils/getImageUrl";

function EditProduct() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [title, setTitle] = useState("");

  const [slug, setSlug] = useState("");

  const [description, setDescription] = useState("");

  const [price, setPrice] = useState("");

  const [stock, setStock] = useState("");

  const [categoryId, setCategoryId] = useState("");

  const [featured, setFeatured] = useState(false);

  const [images, setImages] = useState([]); // array of image URLs/filenames

  const [categories, setCategories] = useState([]);

  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchProduct();
    fetchCategories();
  }, []);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`${API_URL}/api/products/${id}`);

      const product = await response.json();

      setTitle(product.title);

      setSlug(product.slug);

      setDescription(product.description);

      setPrice(product.price);

      setStock(product.stock);

      setFeatured(product.featured);

      // Fallback: older products may only have `image`, not `images`
      const existingImages =
        product.images && product.images.length > 0
          ? product.images
          : product.image
            ? [product.image]
            : [];

      setImages(existingImages);

      setCategoryId(product.category.id);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchCategories = async () => {
    try {
      const data = await getCategories();

      setCategories(data);
    } catch (error) {
      console.error(error);
    }
  };

  const generateSlug = (value) =>
    value.toLowerCase().trim().replace(/\s+/g, "-");

  const handleTitleChange = (e) => {
    const value = e.target.value;

    setTitle(value);

    setSlug(generateSlug(value));
  };

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);

    if (files.length === 0) return;

    try {
      setUploading(true);

      const uploaded = [];

      for (const file of files) {
        const result = await uploadImage(file, "products");

        uploaded.push(result.filename);
      }

      setImages((prev) => [...prev, ...uploaded]);
    } catch (error) {
      console.error(error);
      alert("Some images failed to upload");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleRemoveImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (images.length === 0) {
      alert("Please keep at least one image");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await updateProduct(
        id,
        {
          title,
          slug,
          description,
          price,
          stock,
          image: images[0], // main/thumbnail image stays as the first one
          images,
          featured,
          categoryId: Number(categoryId),
        },
        token,
      );

      alert("Product Updated");

      navigate("/admin/products");
    } catch (error) {
      console.error(error);

      alert("Update Failed");
    }
  };

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-10">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-10">
          Edit Product
        </h1>

        <form onSubmit={handleSubmit} className="max-w-2xl">
          <input
            type="text"
            value={title}
            onChange={handleTitleChange}
            className="border w-full p-2.5 sm:p-3 mb-4 text-sm sm:text-base"
          />

          <input
            type="text"
            value={slug}
            readOnly
            className="border w-full p-2.5 sm:p-3 mb-4 bg-gray-100 text-sm sm:text-base"
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border w-full p-2.5 sm:p-3 mb-4 text-sm sm:text-base"
          />

          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border w-full p-2.5 sm:p-3 mb-4 text-sm sm:text-base"
          />

          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="border w-full p-2.5 sm:p-3 mb-4 text-sm sm:text-base"
          />

          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="border w-full p-2.5 sm:p-3 mb-4 text-sm sm:text-base"
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          <label className="block mb-4 text-sm sm:text-base">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />

            <span className="ml-2">Featured</span>
          </label>

          <label className="block text-xs sm:text-sm text-gray-500 mb-2">
            Product Images (first image is the main thumbnail)
          </label>

          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageUpload}
            className="mb-4 text-sm"
          />

          {uploading && <p className="text-sm">Uploading...</p>}

          {images.length > 0 && (
            <div className="flex flex-wrap gap-3 sm:gap-4 mb-6">
              {images.map((img, index) => (
                <div key={index} className="relative">
                  <img
                    src={getImageUrl(img)}
                    alt={`Product ${index + 1}`}
                    className={`w-24 h-24 sm:w-32 sm:h-32 object-cover rounded border-2 ${
                      index === 0 ? "border-black" : "border-transparent"
                    }`}
                  />

                  {index === 0 && (
                    <span className="absolute bottom-1 left-1 bg-black text-white text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded">
                      Main
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full text-sm leading-none"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          <button
            className="bg-black text-white px-6 py-2.5 sm:py-3 text-sm sm:text-base w-full sm:w-auto"
            disabled={uploading}
          >
            Update Product
          </button>
        </form>
      </div>
    </AdminLayout>
  );
}

export default EditProduct;
