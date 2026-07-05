import { API_URL } from "../config";

export const uploadImage = async (file, folder = "products") => {
  const formData = new FormData();

  formData.append("image", file);

  formData.append("folder", folder);

  const response = await fetch(`${API_URL}/api/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Upload failed");
  }

  return response.json();
};
