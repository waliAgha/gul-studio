import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import AdminLayout from "../../components/admin/AdminLayout";
import { getOrders } from "../../services/orderService";

function Orders() {
  const [orders, setOrders] = useState([]);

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

  return (
    <AdminLayout>
      <div className="p-10">
        <h1 className="text-4xl font-bold mb-8">Orders</h1>

        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full">
            <thead className="bg-stone-100">
              <tr>
                <th className="p-4 text-left">Order</th>

                <th className="p-4 text-left">Customer</th>

                <th className="p-4 text-left">Date</th>

                <th className="p-4 text-left">Total</th>

                <th className="p-4 text-left">Status</th>

                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-t hover:bg-stone-50 transition"
                >
                  <td className="p-4 font-semibold">
                    #{order.id.toString().padStart(4, "0")}
                  </td>

                  <td className="p-4">{order.customerName}</td>

                  <td className="p-4">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>

                  <td className="p-4 font-medium">
                    Rs. {Number(order.totalPrice).toLocaleString()}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(
                        order.status,
                      )}`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td className="p-4 text-center">
                    <Link
                      to={`/admin/orders/${order.id}`}
                      className="inline-block border border-stone-300 px-4 py-2 rounded hover:bg-black hover:text-white!"
                    >
                      View Details →
                    </Link>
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

export default Orders;
