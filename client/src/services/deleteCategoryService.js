const API_URL = "http://localhost:5000/api/categories";

export const deleteCategory = async (id, token) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",

    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Delete failed");
  }

  return response.json();
};
