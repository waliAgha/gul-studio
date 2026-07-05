import { API_URL } from "../config";

export const getAllCategories = async () => {
  const response = await fetch(`${API_URL}/api/categories`);

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return response.json();
};

export const getCategoryById = async (id) => {
  const response = await fetch(`${API_URL}/api/categories/${id}`);

  if (!response.ok) {
    throw new Error("Category not found");
  }

  return response.json();
};
