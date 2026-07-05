import { API_URL } from "../config";

export const createProduct = async (productData, token) => {
  const response = await fetch(`${API_URL}/api/products`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify(productData),
  });

  if (!response.ok) {
    throw new Error("Failed to create product");
  }

  return response.json();
};
