import { useMemo } from "react";
import { Search } from "lucide-react";
import StatCard from "../../components/admin/StatCard";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import AdminLayout from "../../components/admin/AdminLayout";
import { getOrders } from "../../services/orderService";

function Orders() {
  const [orders, setOrders] = useState([]);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getOrders();

        setOrders(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchOrders();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Processing":
        return "bg-blue-100 text-blue-700";

      case "Packed":
        return "bg-purple-100 text-purple-700";

      case "Shipped":
        return "bg-indigo-100 text-indigo-700";

      case "Delivered":
        return "bg-green-100 text-green-700";

      case "Cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const pending = orders.filter((o) => o.status === "Pending").length;

  const delivered = orders.filter((o) => o.status === "Delivered").length;

  const revenue = orders.reduce((sum, o) => sum + Number(o.totalPrice), 0);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.customerName.toLowerCase().includes(search.toLowerCase()) ||
        order.id.toString().includes(search);

      const matchesStatus = !statusFilter || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-10">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8">
          Orders
        </h1>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
          <StatCard title="Total Orders" value={orders.length} icon="📦" />

          <StatCard title="Pending" value={pending} icon="🕒" />

          <StatCard title="Delivered" value={delivered} icon="✅" />

          <StatCard
            title="Revenue"
            value={`Rs. ${revenue.toLocaleString()}`}
            icon="💰"
          />
        </div>

        <div className="bg-white rounded-xl border shadow-sm p-4 sm:p-5 mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-2.5 sm:top-3 text-gray-400"
              />

              <input
                placeholder="Search customer or order..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border rounded-lg pl-10 py-2 text-sm sm:text-base"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border rounded-lg px-4 py-2 text-sm sm:text-base"
            >
              <option value="">All Status</option>

              <option>Pending</option>

              <option>Processing</option>

              <option>Packed</option>

              <option>Shipped</option>

              <option>Delivered</option>

              <option>Cancelled</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full min-w-[750px]">
            <thead className="bg-stone-100">
              <tr>
                <th className="p-3 sm:p-4 text-left text-sm sm:text-base">
                  Order
                </th>

                <th className="p-3 sm:p-4 text-left text-sm sm:text-base">
                  Customer
                </th>

                <th className="p-3 sm:p-4 text-left text-sm sm:text-base">
                  Date
                </th>

                <th className="p-3 sm:p-4 text-left text-sm sm:text-base">
                  Total
                </th>

                <th className="p-3 sm:p-4 text-left text-sm sm:text-base">
                  Status
                </th>

                <th className="p-3 sm:p-4 text-center text-sm sm:text-base">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 sm:py-16 text-center">
                    <h2 className="text-lg sm:text-2xl font-semibold">
                      No Orders Found
                    </h2>

                    <p className="text-sm sm:text-base text-gray-500 mt-2">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-t hover:bg-stone-50 transition"
                  >
                    <td className="p-3 sm:p-4 font-semibold text-sm sm:text-base whitespace-nowrap">
                      #ORD-{order.id.toString().padStart(5, "0")}
                    </td>

                    <td className="p-3 sm:p-4">
                      <div>
                        <p className="font-semibold text-sm sm:text-base">
                          {order.customerName}
                        </p>

                        <p className="text-xs sm:text-sm text-gray-500">
                          {order.email}
                        </p>
                      </div>
                    </td>

                    <td className="p-3 sm:p-4 text-sm sm:text-base whitespace-nowrap">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>

                    <td className="p-3 sm:p-4 font-medium text-sm sm:text-base whitespace-nowrap">
                      <span className="font-bold">
                        Rs. {Number(order.totalPrice).toLocaleString()}
                      </span>
                    </td>

                    <td className="p-3 sm:p-4">
                      <span
                        className={`px-2.5 py-1 sm:px-3 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap ${getStatusBadge(
                          order.status,
                        )}`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td className="p-3 sm:p-4 text-center">
                      <Link
                        to={`/admin/orders/${order.id}`}
                        className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-black text-white! hover:bg-neutral-800 transition text-xs sm:text-sm whitespace-nowrap"
                      >
                        View Order →
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}

export default Orders;
