import { Link, useNavigate } from "react-router-dom";

function AdminLayout({ children }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}

      <aside className="w-64 bg-black text-white p-6">
        <h1 className="text-2xl font-bold mb-10">Gul Studio</h1>

        <nav className="space-y-4">
          <Link to="/admin/dashboard" className="block hover:text-gray-300">
            Dashboard
          </Link>

          <Link to="/admin/products" className="block hover:text-gray-300">
            Products
          </Link>

          <Link
            to="/admin/products/create"
            className="block hover:text-gray-300"
          >
            Add Product
          </Link>

          <Link to="/admin/orders" className="block hover:text-gray-300">
            Orders
          </Link>
        </nav>

        <button
          onClick={handleLogout}
          className="mt-10 bg-red-500 px-4 py-2 w-full"
        >
          Logout
        </button>
      </aside>

      {/* Main */}

      <main className="flex-1 p-10 bg-gray-50">{children}</main>
    </div>
  );
}

export default AdminLayout;
