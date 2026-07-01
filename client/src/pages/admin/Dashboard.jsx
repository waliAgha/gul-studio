import { useEffect, useState } from "react";

import { Package, ShoppingBag, Layers, Users } from "lucide-react";

import AdminLayout from "../../components/admin/AdminLayout";
import StatCard from "../../components/admin/StatCard";
import SalesChart from "../../components/admin/charts/SalesChart";

import { getAllProducts } from "../../services/adminProductService";
import { getOrders } from "../../services/orderService";
import { getAllCategories } from "../../services/categoryAdminService";

function Dashboard() {
  const [products, setProducts] = useState([]);

  const [orders, setOrders] = useState([]);

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const p = await getAllProducts();

        const o = await getOrders();

        const c = await getAllCategories();

        setProducts(p);

        setOrders(o);

        setCategories(c);
      } catch (err) {
        console.log(err);
      }
    };

    loadDashboard();
  }, []);

  const revenue = orders.reduce(
    (sum, order) => sum + Number(order.totalPrice),
    0,
  );

  return (
    <AdminLayout>
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

      <div className="grid grid-cols-4 gap-6 mb-10">
        <StatCard title="Products" value={products.length} icon={<Package />} />

        <StatCard title="Orders" value={orders.length} icon={<ShoppingBag />} />

        <StatCard
          title="Categories"
          value={categories.length}
          icon={<Layers />}
        />

        <StatCard
          title="Revenue"
          value={`Rs. ${revenue.toLocaleString()}`}
          icon={<Users />}
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-6 mt-8">
        <h2 className="text-2xl font-bold mb-6">Monthly Sales</h2>

        <SalesChart orders={orders} />
      </div>

      <div className="bg-white rounded-xl shadow-sm border">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold">Recent Orders</h2>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-4">Order</th>

              <th className="text-left p-4">Customer</th>

              <th className="text-left p-4">Status</th>

              <th className="text-left p-4">Total</th>
            </tr>
          </thead>

          <tbody>
            {orders.slice(0, 5).map((order) => (
              <tr key={order.id} className="border-t">
                <td className="p-4">#{order.id}</td>

                <td className="p-4">{order.customerName}</td>

                <td className="p-4">{order.status}</td>

                <td className="p-4">Rs. {order.totalPrice}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export default Dashboard;
