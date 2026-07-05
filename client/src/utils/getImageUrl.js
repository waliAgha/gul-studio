import { API_URL } from "../config";
const BASE_URL = `${API_URL}/uploads`;

export function getImageUrl(filename, folder = "products") {
  if (!filename) return "";

  if (filename.startsWith("http")) {
    return filename;
  }

  return `${BASE_URL}/${folder}/${filename}`;
}
