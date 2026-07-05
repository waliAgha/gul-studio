import { API_URL } from "../config";

export const getProductBySlug = async (slug) => {
  const response = await fetch(`${API_URL}/api/products/slug/${slug}`);

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  return response.json();
};
