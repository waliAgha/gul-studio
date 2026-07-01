import { Link } from "react-router-dom";

import AdminLayout from "../../components/admin/AdminLayout";

function Dashboard() {
  return (
    <AdminLayout>
      <h1 className="text-4xl font-bold mb-10">Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <Link to="/admin/products" className="border bg-white p-8">
          Products
        </Link>

        <Link to="/admin/orders" className="border bg-white p-8">
          Orders
        </Link>
        <Link
          to="/admin/categories"
          className="border p-8 hover:bg-stone-50 transition"
        >
          Categories
        </Link>

        <div className="border bg-white p-8">Customers</div>
      </div>
    </AdminLayout>
  );
}

export default Dashboard;
