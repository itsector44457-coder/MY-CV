/**
 * Cloudinary Upload Helper
 * Handles uploading files to Cloudinary and returns the secure URL.
 * 
 * NOTE: In a production environment, you should use unsigned upload presets 
 * or a backend to avoid exposing API secrets in the frontend.
 */

const CLOUDINARY_CLOUD_NAME = "dsitca1zl";
const CLOUDINARY_UPLOAD_PRESET = "portfoloio"; 

export const uploadToCloudinary = async (file) => {
  if (!file) return null;

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await response.json();
    if (data.secure_url) {
      return data.secure_url;
    } else {
      console.error("Cloudinary upload error:", data);
      throw new Error(data.error?.message || "Upload failed");
    }
  } catch (error) {
    console.error("Error uploading to Cloudinary:", error);
    throw error;
  }
};
