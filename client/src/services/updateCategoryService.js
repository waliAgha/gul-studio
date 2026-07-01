const API_URL = "http://localhost:5000/api/categories";

export const updateCategory = async (id, category, token) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify(category),
  });

  if (!response.ok) {
    throw new Error("Update failed");
  }

  return response.json();
};
