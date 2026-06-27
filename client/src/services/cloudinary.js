/**
 * SERVICE: Cloudinary Image Upload Service
 * Handles image uploads to Cloudinary from the frontend
 */

/**
 * Upload image file to backend which will handle Cloudinary upload
 * @param {File} imageFile - File object from input
 * @returns {Promise<string>} - Optimized Cloudinary URL
 */
export const uploadImageToCloudinary = async (imageFile) => {
  try {
    const formData = new FormData();
    formData.append('image', imageFile);

    const response = await fetch('http://localhost:5000/api/upload/upload', {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      throw new Error('Image upload failed');
    }

    const data = await response.json();
    return data.imageUrl;
  } catch (error) {
    console.error('Error uploading image:', error);
    throw error;
  }
};

/**
 * Upload image from URL to Cloudinary
 * @param {string} imageUrl - URL of the image
 * @returns {Promise<string>} - Optimized Cloudinary URL
 */
export const uploadImageUrlToCloudinary = async (imageUrl) => {
  try {
    const response = await fetch('http://localhost:5000/api/upload/upload/url', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ imageUrl })
    });

    if (!response.ok) {
      throw new Error('Image upload failed');
    }

    const data = await response.json();
    return data.imageUrl;
  } catch (error) {
    console.error('Error uploading image URL:', error);
    throw error;
  }
};

/**
 * Get optimized image URL with transformations
 * @param {string} cloudinaryUrl - Cloudinary image URL
 * @param {object} options - Transformation options
 * @returns {string} - Optimized URL
 */
export const getOptimizedImageUrl = (cloudinaryUrl, options = {}) => {
  if (!cloudinaryUrl) return null;

  const {
    width = 400,
    height = 400,
    quality = 'auto',
    crop = 'fill'
  } = options;

  // If not a Cloudinary URL, return as is
  if (!cloudinaryUrl.includes('cloudinary')) {
    return cloudinaryUrl;
  }

  // Parse Cloudinary URL and inject transformations
  const urlParts = cloudinaryUrl.split('/upload/');
  if (urlParts.length !== 2) return cloudinaryUrl;

  const transformation = `w_${width},h_${height},c_${crop},q_${quality}/`;
  return urlParts[0] + '/upload/' + transformation + urlParts[1];
};

/**
 * Batch migrate existing image URLs to Cloudinary
 * @param {Array} dishes - Array of dish objects with imageUrl
 * @returns {Promise<Array>} - Updated dishes with Cloudinary URLs
 */
export const migrateImagesToCloudinary = async (dishes) => {
  try {
    const updatedDishes = await Promise.all(
      dishes.map(async (dish) => {
        if (!dish.imageUrl || dish.imageUrl.includes('cloudinary')) {
          return dish; // Already Cloudinary URL or no URL
        }

        try {
          const cloudinaryUrl = await uploadImageUrlToCloudinary(dish.imageUrl);
          return { ...dish, imageUrl: cloudinaryUrl };
        } catch (error) {
          console.error(`Failed to migrate image for ${dish.name}:`, error);
          return dish; // Return original if migration fails
        }
      })
    );

    return updatedDishes;
  } catch (error) {
    console.error('Error migrating images:', error);
    throw error;
  }
};
