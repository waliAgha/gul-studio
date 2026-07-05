import { API_URL } from "../config";

export const createOrder = async (orderData) => {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}/api/orders`, {
    method: "POST",
    headers,
    body: JSON.stringify(orderData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Order Failed");
  }

  return data;
};

export const getOrders = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/api/orders`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch orders");
  }

  return response.json();
};

export const getOrder = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/api/orders/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch order");
  }

  return response.json();
};

export const updateOrderStatus = async (id, status) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/api/orders/${id}`, {
    method: "PUT",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    throw new Error("Failed to update order");
  }

  return response.json();
};
