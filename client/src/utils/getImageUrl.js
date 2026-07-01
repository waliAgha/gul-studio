const BASE_URL = "http://localhost:5000/uploads";

export function getImageUrl(filename, folder = "products") {
  if (!filename) return "";

  if (filename.startsWith("http")) {
    return filename;
  }

  return `${BASE_URL}/${folder}/${filename}`;
}
