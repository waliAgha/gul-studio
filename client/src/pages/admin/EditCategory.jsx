import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import AdminLayout from "../../components/admin/AdminLayout";

import { uploadImage } from "../../services/uploadService";
import { getCategoryById } from "../../services/categoryAdminService";
import { updateCategory } from "../../services/updateCategoryService";

function EditCategory() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [image, setImage] = useState("");
  const [preview, setPreview] = useState("");
  const [featured, setFeatured] = useState(true);
  const [displayOrder, setDisplayOrder] = useState(0);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const data = await getCategoryById(id);

        setName(data.name);
        setSlug(data.slug);
        setImage(data.image);
        setFeatured(data.featured);
        setDisplayOrder(data.displayOrder);

        if (data.image) {
          if (data.image.startsWith("http")) {
            setPreview(data.image);
          } else {
            setPreview(
              `http://localhost:5000/uploads/categories/${data.image}`,
            );
          }
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategory();
  }, [id]);

  const generateSlug = (value) => {
    return value.toLowerCase().trim().replace(/\s+/g, "-");
  };

  const handleNameChange = (e) => {
    const value = e.target.value;

    setName(value);
    setSlug(generateSlug(value));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    try {
      setUploading(true);

      const result = await uploadImage(file, "categories");

      setImage(result.filename);
      setPreview(result.imageUrl);
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await updateCategory(
        id,
        {
          name,
          slug,
          image,
          featured,
          displayOrder: Number(displayOrder),
        },
        token,
      );

      alert("Category updated successfully");

      navigate("/admin/categories");
    } catch (error) {
      console.error(error);
      alert("Failed to update category");
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="p-10">
          <h1>Loading...</h1>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-3xl mx-auto p-10">
        <h1 className="text-4xl font-bold mb-8">Edit Category</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block mb-2 font-medium">Category Name</label>

            <input
              className="border w-full p-3 rounded"
              value={name}
              onChange={handleNameChange}
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Slug</label>

            <input
              className="border w-full p-3 rounded bg-gray-100"
              value={slug}
              readOnly
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Category Image</label>

            <input type="file" onChange={handleImageUpload} />

            {uploading && <p className="mt-2">Uploading...</p>}

            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-4 w-48 rounded border"
              />
            )}
          </div>

          <div>
            <label className="block mb-2 font-medium">Display Order</label>

            <input
              type="number"
              className="border w-full p-3 rounded"
              value={displayOrder}
              onChange={(e) => setDisplayOrder(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />

            <label>Featured Category</label>
          </div>

          <button
            disabled={uploading}
            className="bg-black text-white px-8 py-3 rounded hover:bg-stone-800 transition"
          >
            Update Category
          </button>
        </form>
      </div>
    </AdminLayout>
  );
}

export default EditCategory;
