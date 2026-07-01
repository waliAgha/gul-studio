import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import AdminLayout from "../../components/admin/AdminLayout";

import { getAllCategories } from "../../services/categoryAdminService";
import { deleteCategory } from "../../services/deleteCategoryService";

import { getImageUrl } from "../../utils/getImageUrl";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getAllCategories();
        setCategories(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this category?");

    if (!confirmed) return;

    try {
      const token = localStorage.getItem("token");

      await deleteCategory(id, token);

      setCategories((prev) => prev.filter((category) => category.id !== id));

      alert("Category deleted.");
    } catch (error) {
      console.error(error);

      alert("Delete failed.");
    }
  };

  if (loading) {
    return <h1>Loading...</h1>;
  }

  return (
    <AdminLayout>
      <div className="p-10">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Categories</h1>

          <Link
            to="/admin/categories/create"
            className="bg-black text-white px-6 py-3"
          >
            Add Category
          </Link>
        </div>

        <table className="w-full border">
          <thead>
            <tr className="border-b">
              <th className="p-4 text-left">Image</th>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Slug</th>
              <th className="p-4 text-left">Featured</th>
              <th className="p-4 text-left">Order</th>
              <th className="p-4 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((category) => (
              <tr key={category.id} className="border-b">
                <td className="p-4">
                  {category.image ? (
                    <img
                      src={getImageUrl(category.image, "categories")}
                      alt={category.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                  ) : (
                    <span>No Image</span>
                  )}
                </td>

                <td className="p-4">{category.name}</td>

                <td className="p-4">{category.slug}</td>

                <td className="p-4">{category.featured ? "Yes" : "No"}</td>

                <td className="p-4">{category.displayOrder}</td>

                <td className="p-4">
                  <Link
                    to={`/admin/categories/edit/${category.id}`}
                    className="mr-4 text-blue-600"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(category.id)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export default Categories;
