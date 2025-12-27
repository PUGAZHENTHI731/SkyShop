// Use environment variable if available, fallback to localhost
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export const getImageUrl = (filename) => {
     if (!filename) return '';
     // If it's already a full URL (like ui-avatars), return it
     if (filename.startsWith('http')) return filename;
     return `${API_BASE_URL}/uploads/${filename}`;
};
