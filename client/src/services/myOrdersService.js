import { API_URL } from "../config";

export const getMyOrders = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/api/orders/my-orders`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message);
  }

  return data;
};
