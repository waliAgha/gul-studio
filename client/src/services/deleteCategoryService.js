import { API_URL } from "../config";

export const deleteCategory = async (id, token) => {
  const response = await fetch(`${API_URL}/api/categories/${id}`, {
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
