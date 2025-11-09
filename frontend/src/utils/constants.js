// API Configuration
export const API_BASE_URL = "http://localhost:5000";

// Helper function to get full image URL
export const getImageUrl = (imagePath, placeholderSize = '300x200') => {
  if (!imagePath) return `https://via.placeholder.com/${placeholderSize}?text=No+Image`;
  if (imagePath.startsWith('http')) return imagePath;
  return `${API_BASE_URL}${imagePath}`;
};

