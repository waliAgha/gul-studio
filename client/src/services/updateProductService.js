const API_URL = "http://localhost:5000/api/products";

export const updateProduct = async (id, productData, token) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",

    headers: {
      "Content-Type": "application/json",

      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify(productData),
  });

  if (!response.ok) {
    throw new Error("Update Failed");
  }

  return response.json();
};
