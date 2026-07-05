import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import AdminLayout from "../../components/admin/AdminLayout";
import { getOrder, updateOrderStatus } from "../../services/orderService";

function OrderDetails() {
  const { id } = useParams();

  const [order, setOrder] = useState(null);

  const [status, setStatus] = useState("");

  useEffect(() => {
    fetchOrder();
  }, []);

  const fetchOrder = async () => {
    try {
      const data = await getOrder(id);

      setOrder(data);

      setStatus(data.status);
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdate = async () => {
    try {
      await updateOrderStatus(id, status);

      alert("Order Updated");

      fetchOrder();
    } catch (error) {
      console.error(error);
    }
  };

  if (!order) {
    return <h1 className="p-4 sm:p-10">Loading...</h1>;
  }

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 lg:p-10">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8">
          Order #{order.id}
        </h1>

        <div className="space-y-2 mb-8 sm:mb-10 text-sm sm:text-base">
          <p>
            <strong>Name:</strong> {order.customerName}
          </p>

          <p>
            <strong>Phone:</strong> {order.phone}
          </p>

          <p>
            <strong>Email:</strong> {order.email}
          </p>

          <p>
            <strong>Address:</strong> {order.address}
          </p>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold mb-4">Products</h2>

        {order.items.map((item) => (
          <div
            key={item.id}
            className="border-b py-3 grid grid-cols-3 gap-2 text-sm sm:text-base"
          >
            <span className="truncate">{item.product.title}</span>

            <span className="text-center">Qty: {item.quantity}</span>

            <span className="text-right">Rs. {item.price}</span>
          </div>
        ))}

        <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8">
          Total: Rs. {order.totalPrice}
        </h2>

        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-0">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border p-2.5 sm:p-3 text-sm sm:text-base"
          >
            <option>Pending</option>

            <option>Confirmed</option>

            <option>Packed</option>

            <option>Shipped</option>

            <option>Delivered</option>

            <option>Cancelled</option>
          </select>

          <button
            onClick={handleUpdate}
            className="sm:ml-4 bg-black text-white px-6 py-2.5 sm:py-3 text-sm sm:text-base"
          >
            Update
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}

export default OrderDetails;