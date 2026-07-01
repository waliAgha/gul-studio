import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import AdminLayout from "../../components/admin/AdminLayout";
import { deleteProduct } from "../../services/deleteProductService";
import { getAllProducts } from "../../services/adminProductService";

import { getImageUrl } from "../../utils/getImageUrl";

function Products() {
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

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
          <h1 className="text-4xl font-bold">Products</h1>

          <Link
            to="/admin/products/create"
            className="bg-black text-white px-6 py-3"
          >
            Add Product
          </Link>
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
              {products.map((product) => (
                <tr key={product.id} className="border-b">
                  <td className="p-4">
                    <img
                      src={getImageUrl(product.image)}
                      alt={product.title}
                      className="w-16 h-16 object-cover"
                    />
                  </td>

                  <td className="p-4">{product.title}</td>

                  <td className="p-4">{product.category?.name}</td>

                  <td className="p-4">Rs. {product.price}</td>

                  <td className="p-4">{product.stock}</td>

                  <td className="p-4">{product.featured ? "Yes" : "No"}</td>

                  <td className="p-4">
                    <Link
                      to={`/admin/products/edit/${product.id}`}
                      className="mr-3 text-blue-600"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(product.id)}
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

export default Products;
