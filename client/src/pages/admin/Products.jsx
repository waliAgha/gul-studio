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
      <div className="p-10">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold">Products</h1>

            <p className="text-gray-500 mt-1">Manage all products</p>
          </div>

          <Link
            to="/admin/products/create"
            className="bg-black text-white! px-6 py-3 rounded-lg hover:bg-neutral-800 transition"
          >
            + Add Product
          </Link>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-5 mb-8">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-3 text-gray-400"
              />

              <input
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border rounded-lg pl-10 py-2"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="border rounded-lg px-4"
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
              className="border rounded-lg px-4"
            >
              <option value="">All Products</option>

              <option value="featured">Featured</option>

              <option value="normal">Normal</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border">
            <thead>
              <tr className="border-b">
                <th className="p-4 text-left">Image</th>

                <th className="p-4 text-left">Title</th>

                <th className="p-4 text-left">Category</th>

                <th className="p-4 text-left">Price</th>

                <th className="p-4 text-left">Stock</th>

                <th className="p-4 text-left">Featured</th>

                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b">
                  <td className="p-4">
                    <img
                      src={getImageUrl(product.image)}
                      alt={product.title}
                      className="w-16 h-16 object-cover"
                    />
                  </td>

                  <td className="p-4">
                    <div>
                      <h3 className="font-semibold">{product.title}</h3>

                      <p className="text-sm text-gray-500">{product.slug}</p>
                    </div>
                  </td>

                  <td className="p-4">{product.category?.name}</td>

                  <td className="p-4">Rs. {product.price}</td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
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

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        product.featured
                          ? "bg-amber-100 text-amber-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {product.featured ? "★ Featured" : "Normal"}
                    </span>
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">
                      <Link
                        to={`/admin/products/edit/${product.id}`}
                        className="px-4 py-2 rounded-lg border hover:bg-blue-50"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => handleDelete(product.id)}
                        className="px-4 py-2 rounded-lg border border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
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
