import { useMemo } from "react";
import { Search } from "lucide-react";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import AdminLayout from "../../components/admin/AdminLayout";
import { deleteProduct } from "../../services/deleteProductService";
import { getAllProducts } from "../../services/adminProductService";

import { getImageUrl } from "../../utils/getImageUrl";

function Products() {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [categoryFilter, setCategoryFilter] = useState("");

  const [featuredFilter, setFeaturedFilter] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts();

        setProducts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        !categoryFilter || product.category?.name === categoryFilter;

      const matchesFeatured =
        featuredFilter === ""
          ? true
          : featuredFilter === "featured"
            ? product.featured
            : !product.featured;

      return matchesSearch && matchesCategory && matchesFeatured;
    });
  }, [products, search, categoryFilter, featuredFilter]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this product?");

    if (!confirmed) return;

    try {
      const token = localStorage.getItem("token");

      await deleteProduct(id, token);

      setProducts(products.filter((product) => product.id !== id));

      alert("Product Deleted");
    } catch (error) {
      console.error(error);

      alert("Delete Failed");
    }
  };

  if (loading) {
    return <h1>Loading...</h1>;
  }

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-10">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-6 sm:mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
              Products
            </h1>

            <p className="text-sm sm:text-base text-gray-500 mt-1">
              Manage all products
            </p>
          </div>

          <Link
            to="/admin/products/create"
            className="bg-black text-white! px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg hover:bg-neutral-800 transition text-sm sm:text-base text-center"
          >
            + Add Product
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-4 sm:p-5 mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-2.5 sm:top-3 text-gray-400"
              />

              <input
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border rounded-lg pl-10 py-2 text-sm sm:text-base"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="border rounded-lg px-4 py-2 text-sm sm:text-base"
            >
              <option value="">All Categories</option>

              {[...new Set(products.map((p) => p.category?.name))].map(
                (cat) => (
                  <option key={cat}>{cat}</option>
                ),
              )}
            </select>

            <select
              value={featuredFilter}
              onChange={(e) => setFeaturedFilter(e.target.value)}
              className="border rounded-lg px-4 py-2 text-sm sm:text-base"
            >
              <option value="">All Products</option>

              <option value="featured">Featured</option>

              <option value="normal">Normal</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border min-w-[800px]">
            <thead>
              <tr className="border-b">
                <th className="p-3 sm:p-4 text-left text-sm sm:text-base">
                  Image
                </th>

                <th className="p-3 sm:p-4 text-left text-sm sm:text-base">
                  Title
                </th>

                <th className="p-3 sm:p-4 text-left text-sm sm:text-base">
                  Category
                </th>

                <th className="p-3 sm:p-4 text-left text-sm sm:text-base">
                  Price
                </th>

                <th className="p-3 sm:p-4 text-left text-sm sm:text-base">
                  Stock
                </th>

                <th className="p-3 sm:p-4 text-left text-sm sm:text-base">
                  Featured
                </th>

                <th className="p-3 sm:p-4 text-left text-sm sm:text-base">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b">
                  <td className="p-3 sm:p-4">
                    <img
                      src={getImageUrl(product.image)}
                      alt={product.title}
                      className="w-12 h-12 sm:w-16 sm:h-16 object-cover"
                    />
                  </td>

                  <td className="p-3 sm:p-4">
                    <div>
                      <h3 className="font-semibold text-sm sm:text-base">
                        {product.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-gray-500">
                        {product.slug}
                      </p>
                    </div>
                  </td>

                  <td className="p-3 sm:p-4 text-sm sm:text-base whitespace-nowrap">
                    {product.category?.name}
                  </td>

                  <td className="p-3 sm:p-4 text-sm sm:text-base whitespace-nowrap">
                    Rs. {product.price}
                  </td>

                  <td className="p-3 sm:p-4">
                    <span
                      className={`px-2.5 py-1 sm:px-3 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap ${
                        product.stock > 0
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {product.stock > 0
                        ? `${product.stock} In Stock`
                        : "Out of Stock"}
                    </span>
                  </td>

                  <td className="p-3 sm:p-4">
                    <span
                      className={`px-2.5 py-1 sm:px-3 rounded-full text-xs sm:text-sm whitespace-nowrap ${
                        product.featured
                          ? "bg-amber-100 text-amber-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {product.featured ? "★ Featured" : "Normal"}
                    </span>
                  </td>

                  <td className="p-3 sm:p-4">
                    <div className="flex gap-2">
                      <Link
                        to={`/admin/products/edit/${product.id}`}
                        className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg border hover:bg-blue-50 text-xs sm:text-sm whitespace-nowrap"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => handleDelete(product.id)}
                        className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg border border-red-500 text-red-500 hover:bg-red-500 hover:text-white text-xs sm:text-sm whitespace-nowrap"
                      >
                        Delete
                      </button>
                    </div>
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

export default Products;
