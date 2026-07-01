const API_URL = "http://localhost:5000/api/upload";

export const uploadImage = async (file, folder = "products") => {
  const formData = new FormData();

  formData.append("image", file);

  formData.append("folder", folder);

  const response = await fetch(API_URL, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Upload failed");
  }

  return response.json();
};
