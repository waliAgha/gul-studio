import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { getCategories } from "../../services/categoryService";

import { uploadImage } from "../../services/uploadService";

import { updateProduct } from "../../services/updateProductService";

import AdminLayout from "../../components/admin/AdminLayout";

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

  const [image, setImage] = useState("");

  const [preview, setPreview] = useState("");

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchProduct();
    fetchCategories();
  }, []);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/products/${id}`);

      const product = await response.json();

      setTitle(product.title);

      setSlug(product.slug);

      setDescription(product.description);

      setPrice(product.price);

      setStock(product.stock);

      setFeatured(product.featured);

      setImage(product.image);

      setPreview(product.image);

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
    const file = e.target.files[0];

    if (!file) return;

    try {
      const result = await uploadImage(file);

      setImage(result.imageUrl);

      setPreview(result.imageUrl);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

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
          image,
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
      <div className="p-10">
        <h1 className="text-4xl font-bold mb-10">Edit Product</h1>

        <form onSubmit={handleSubmit} className="max-w-2xl">
          <input
            type="text"
            value={title}
            onChange={handleTitleChange}
            className="border w-full p-3 mb-4"
          />

          <input
            type="text"
            value={slug}
            readOnly
            className="border w-full p-3 mb-4 bg-gray-100"
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border w-full p-3 mb-4"
          />

          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border w-full p-3 mb-4"
          />

          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="border w-full p-3 mb-4"
          />

          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="border w-full p-3 mb-4"
          >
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

            <span className="ml-2">Featured</span>
          </label>

          <input type="file" onChange={handleImageUpload} className="mb-4" />

          {preview && <img src={preview} alt="" className="w-40 mb-4" />}

          <button className="bg-black text-white px-6 py-3">
            Update Product
          </button>
        </form>
      </div>
    </AdminLayout>
  );
}

export default EditProduct;
