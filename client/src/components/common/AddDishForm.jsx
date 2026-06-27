import React, { useState } from 'react';
import { uploadImageToCloudinary, uploadImageUrlToCloudinary } from '../../services/cloudinary';

/**
 * COMPONENT: AddDishForm
 * Modal form to add a new dish with Cloudinary image upload
 */

const AddDishForm = ({ onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    imageUrl: '',
    isVeg: false,
    isPublished: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageUploadMode, setImageUploadMode] = useState('file'); // 'file' or 'url'
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Dish name is required';
    if (!formData.category.trim()) newErrors.category = 'Category is required';
    if (!formData.price || formData.price <= 0) newErrors.price = 'Valid price is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.imageUrl.trim()) newErrors.imageUrl = 'Image URL is required';
    return newErrors;
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    if (!validTypes.includes(file.type)) {
      setErrors(prev => ({ ...prev, imageUrl: 'Only JPEG, PNG, and WebP files are allowed' }));
      return;
    }

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      setErrors(prev => ({ ...prev, imageUrl: 'File size must be less than 10MB' }));
      return;
    }

    setIsUploadingImage(true);
    try {
      // Show preview
      const reader = new FileReader();
      reader.onload = (event) => {
        setImagePreview(event.target.result);
      };
      reader.readAsDataURL(file);

      // Upload to Cloudinary via backend
      const cloudinaryUrl = await uploadImageToCloudinary(file);
      setFormData(prev => ({ ...prev, imageUrl: cloudinaryUrl }));
      setErrors(prev => ({ ...prev, imageUrl: '' }));
    } catch (error) {
      setErrors(prev => ({ ...prev, imageUrl: `Upload failed: ${error.message}` }));
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleUrlUpload = async () => {
    const urlInput = formData.imageUrl.trim();
    if (!urlInput) {
      setErrors(prev => ({ ...prev, imageUrl: 'Please enter an image URL' }));
      return;
    }

    setIsUploadingImage(true);
    try {
      const cloudinaryUrl = await uploadImageUrlToCloudinary(urlInput);
      setFormData(prev => ({ ...prev, imageUrl: cloudinaryUrl }));
      setImagePreview(cloudinaryUrl);
      setErrors(prev => ({ ...prev, imageUrl: '' }));
    } catch (error) {
      setErrors(prev => ({ ...prev, imageUrl: `Upload failed: ${error.message}` }));
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : name === 'price' ? (value ? parseInt(value) : '') : value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      setFormData({
        name: '',
        category: '',
        price: '',
        description: '',
        imageUrl: '',
        isVeg: false,
        isPublished: false,
      });
      onClose();
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-700">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-orange-600 to-red-600 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            🍽️ Add New Dish
          </h2>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-all"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Error Alert */}
          {errors.submit && (
            <div className="bg-red-900 border-l-4 border-red-500 text-red-100 p-4 rounded-lg">
              ⚠️ {errors.submit}
            </div>
          )}

          {/* Dish Name */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Dish Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="e.g., Margherita Pizza"
              className={`w-full px-4 py-2 rounded-lg bg-slate-700 text-white placeholder-slate-400 border-2 transition-all focus:outline-none ${
                errors.name ? 'border-red-500' : 'border-slate-600 focus:border-orange-500'
              }`}
            />
            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
          </div>

          {/* Image Upload Section */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              🖼️ Upload Image (Cloudinary) *
            </label>
            
            {/* Upload Mode Tabs */}
            <div className="flex gap-2 mb-3">
              <button
                type="button"
                onClick={() => setImageUploadMode('file')}
                className={`flex-1 px-3 py-2 rounded-lg font-medium transition-all ${
                  imageUploadMode === 'file'
                    ? 'bg-orange-600 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                📁 Upload File
              </button>
              <button
                type="button"
                onClick={() => setImageUploadMode('url')}
                className={`flex-1 px-3 py-2 rounded-lg font-medium transition-all ${
                  imageUploadMode === 'url'
                    ? 'bg-orange-600 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                🔗 Paste URL
              </button>
            </div>

            {/* File Upload Mode */}
            {imageUploadMode === 'file' && (
              <div>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/jpg"
                  onChange={handleFileUpload}
                  disabled={isUploadingImage}
                  className="w-full px-4 py-3 rounded-lg bg-slate-700 text-white border-2 border-dashed border-slate-600 hover:border-orange-500 cursor-pointer transition-all disabled:opacity-50"
                />
                <p className="text-xs text-slate-400 mt-1">Max 10MB • JPEG, PNG, WebP</p>
              </div>
            )}

            {/* URL Upload Mode */}
            {imageUploadMode === 'url' && (
              <div className="flex gap-2">
                <input
                  type="url"
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleInputChange}
                  placeholder="https://example.com/image.jpg"
                  disabled={isUploadingImage}
                  className={`flex-1 px-4 py-2 rounded-lg bg-slate-700 text-white placeholder-slate-400 border-2 transition-all focus:outline-none disabled:opacity-50 ${
                    errors.imageUrl ? 'border-red-500' : 'border-slate-600 focus:border-orange-500'
                  }`}
                />
                <button
                  type="button"
                  onClick={handleUrlUpload}
                  disabled={isUploadingImage || !formData.imageUrl.trim()}
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isUploadingImage ? '⟳' : '✓'}
                </button>
              </div>
            )}

            {/* Image Preview */}
            {imagePreview && (
              <div className="mt-3 relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-32 object-cover rounded-lg border border-orange-500"
                />
                <p className="text-xs text-green-400 mt-1">✓ Image ready for upload</p>
              </div>
            )}

            {isUploadingImage && (
              <p className="text-xs text-yellow-400 mt-2 flex items-center gap-2">
                <span className="animate-spin">⟳</span> Uploading to Cloudinary...
              </p>
            )}

            {errors.imageUrl && <p className="text-red-400 text-xs mt-1">{errors.imageUrl}</p>}
          </div>

          {/* Category and Price */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Category *
              </label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                placeholder="e.g., Italian"
                className={`w-full px-4 py-2 rounded-lg bg-slate-700 text-white placeholder-slate-400 border-2 transition-all focus:outline-none ${
                  errors.category ? 'border-red-500' : 'border-slate-600 focus:border-orange-500'
                }`}
              />
              {errors.category && <p className="text-red-400 text-xs mt-1">{errors.category}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Price (₹) *
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="e.g., 299"
                min="0"
                className={`w-full px-4 py-2 rounded-lg bg-slate-700 text-white placeholder-slate-400 border-2 transition-all focus:outline-none ${
                  errors.price ? 'border-red-500' : 'border-slate-600 focus:border-orange-500'
                }`}
              />
              {errors.price && <p className="text-red-400 text-xs mt-1">{errors.price}</p>}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe the dish..."
              rows="3"
              className={`w-full px-4 py-2 rounded-lg bg-slate-700 text-white placeholder-slate-400 border-2 transition-all focus:outline-none resize-none ${
                errors.description ? 'border-red-500' : 'border-slate-600 focus:border-orange-500'
              }`}
            />
            {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description}</p>}
          </div>

          {/* Checkboxes */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg bg-slate-700 hover:bg-slate-600 transition-all">
              <input
                type="checkbox"
                name="isVeg"
                checked={formData.isVeg}
                onChange={handleInputChange}
                className="w-4 h-4 rounded cursor-pointer"
              />
              <span className="text-sm font-medium text-slate-300">Vegetarian 🥗</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg bg-slate-700 hover:bg-slate-600 transition-all">
              <input
                type="checkbox"
                name="isPublished"
                checked={formData.isPublished}
                onChange={handleInputChange}
                className="w-4 h-4 rounded cursor-pointer"
              />
              <span className="text-sm font-medium text-slate-300">Publish Now 📤</span>
            </label>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-6 border-t border-slate-700">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 rounded-lg bg-slate-700 text-slate-300 font-semibold hover:bg-slate-600 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-4 py-3 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold hover:from-orange-600 hover:to-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <span className="animate-spin">⟳</span>
                  Adding...
                </>
              ) : (
                <>✅ Add Dish</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddDishForm;
