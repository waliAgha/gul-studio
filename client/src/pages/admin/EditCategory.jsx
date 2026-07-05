import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import AdminLayout from "../../components/admin/AdminLayout";
import { API_URL } from "../../config";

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
              `${API_URL}/uploads/categories/${data.image}`,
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
      <div className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-10">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8">
          Edit Category
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          <div>
            <label className="block mb-2 font-medium text-sm sm:text-base">
              Category Name
            </label>

            <input
              className="border w-full p-2.5 sm:p-3 rounded text-sm sm:text-base"
              value={name}
              onChange={handleNameChange}
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-sm sm:text-base">
              Slug
            </label>

            <input
              className="border w-full p-2.5 sm:p-3 rounded bg-gray-100 text-sm sm:text-base"
              value={slug}
              readOnly
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-sm sm:text-base">
              Category Image
            </label>

            <input
              type="file"
              onChange={handleImageUpload}
              className="text-sm"
            />

            {uploading && <p className="mt-2 text-sm">Uploading...</p>}

            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-4 w-32 sm:w-48 rounded border"
              />
            )}
          </div>

          <div>
            <label className="block mb-2 font-medium text-sm sm:text-base">
              Display Order
            </label>

            <input
              type="number"
              className="border w-full p-2.5 sm:p-3 rounded text-sm sm:text-base"
              value={displayOrder}
              onChange={(e) => setDisplayOrder(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-3 text-sm sm:text-base">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />

            <label>Featured Category</label>
          </div>

          <button
            disabled={uploading}
            className="bg-black text-white px-8 py-2.5 sm:py-3 rounded hover:bg-stone-800 transition w-full sm:w-auto text-sm sm:text-base"
          >
            Update Category
          </button>
        </form>
      </div>
    </AdminLayout>
  );
}

export default EditCategory;
