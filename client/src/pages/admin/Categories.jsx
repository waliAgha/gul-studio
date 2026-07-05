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
      <div className="p-4 sm:p-6 lg:p-10">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
            Categories
          </h1>

          <Link
            to="/admin/categories/create"
            className="bg-black text-white! px-5 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-base text-center rounded-lg"
          >
            Add Category
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border min-w-[700px]">
            <thead>
              <tr className="border-b">
                <th className="p-3 sm:p-4 text-left text-sm sm:text-base">
                  Image
                </th>
                <th className="p-3 sm:p-4 text-left text-sm sm:text-base">
                  Name
                </th>
                <th className="p-3 sm:p-4 text-left text-sm sm:text-base">
                  Slug
                </th>
                <th className="p-3 sm:p-4 text-left text-sm sm:text-base">
                  Featured
                </th>
                <th className="p-3 sm:p-4 text-left text-sm sm:text-base">
                  Order
                </th>
                <th className="p-3 sm:p-4 text-left text-sm sm:text-base">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {categories.map((category) => (
                <tr key={category.id} className="border-b">
                  <td className="p-3 sm:p-4">
                    {category.image ? (
                      <img
                        src={getImageUrl(category.image, "categories")}
                        alt={category.name}
                        className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded"
                      />
                    ) : (
                      <span className="text-sm">No Image</span>
                    )}
                  </td>

                  <td className="p-3 sm:p-4 text-sm sm:text-base">
                    {category.name}
                  </td>

                  <td className="p-3 sm:p-4 text-sm sm:text-base">
                    {category.slug}
                  </td>

                  <td className="p-3 sm:p-4 text-sm sm:text-base">
                    {category.featured ? "Yes" : "No"}
                  </td>

                  <td className="p-3 sm:p-4 text-sm sm:text-base">
                    {category.displayOrder}
                  </td>

                  <td className="p-3 sm:p-4 text-sm sm:text-base whitespace-nowrap">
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
      </div>
    </AdminLayout>
  );
}

export default Categories;
