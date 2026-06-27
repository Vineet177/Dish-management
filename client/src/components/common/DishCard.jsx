import React from 'react';
import { getOptimizedImageUrl } from '../../services/cloudinary';

/**
 * COMPONENT: DishCard
 * Individual dish display card with Cloudinary optimized images
 */

const DishCard = ({ dish, onToggle, onDelete, isLoading = false }) => {
  // Get optimized image URL if it's a Cloudinary image
  const optimizedImageUrl = dish.imageUrl 
    ? getOptimizedImageUrl(dish.imageUrl, { width: 400, height: 300, quality: 'auto', crop: 'fill' })
    : null;
  return (
    <div className="group bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-slate-700 hover:border-orange-500 transform hover:scale-105 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-slate-700 h-48">
        <img
          src={optimizedImageUrl || dish.imageUrl}
          alt={dish.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300?text=' + dish.name;
          }}
        />

        {/* Status Badge */}
        <div className="absolute top-3 right-3">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md transition-all duration-300 ${
              dish.isPublished
                ? 'bg-green-500 text-white shadow-lg'
                : 'bg-yellow-500 text-slate-900 shadow-lg font-semibold'
            }`}
          >
            {dish.isPublished ? '✓ Live' : '⏳ Draft'}
          </span>
        </div>

        {/* Vegetarian Badge */}
        {dish.isVeg && (
          <div className="absolute bottom-3 left-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-600 text-white backdrop-blur-md shadow-lg">
              🥗 Vegetarian
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Dish Name */}
        <h3 className="text-lg font-bold text-white mb-1 line-clamp-2 group-hover:text-orange-400 transition-colors">
          {dish.name}
        </h3>

        {/* Why Special */}
        {dish.whySpecial && (
          <p className="text-xs text-orange-300 italic mb-2 line-clamp-1">
            💫 {dish.whySpecial}
          </p>
        )}

        {/* Category & Price */}
        <div className="flex gap-3 mb-3 text-xs justify-between items-center">
          <span className="px-2 py-1 rounded-full bg-blue-900 text-blue-200 font-medium">
            🌍 {dish.category}
          </span>
          <span className="px-3 py-1 rounded-full bg-yellow-600 text-yellow-100 font-bold text-sm">
            ₹ {dish.price}
          </span>
        </div>

        {/* Description */}
        <div className="mb-4 flex-1">
          <p className="text-xs text-slate-400 font-semibold mb-1">Description:</p>
          <p className="text-xs text-slate-300 line-clamp-3">
            {dish.description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          {/* Toggle Button */}
          <button
            onClick={() => onToggle(dish.dishId)}
            disabled={isLoading}
            className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
              dish.isPublished
                ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-lg'
                : 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <span className="animate-spin mr-2">⟳</span>
              </span>
            ) : dish.isPublished ? (
              '📤 Unpublish'
            ) : (
              '🚀 Publish'
            )}
          </button>

          {/* Delete Button */}
          <button
            onClick={() => {
              if (window.confirm(`Delete ${dish.name}?`)) {
                onDelete(dish.dishId);
              }
            }}
            disabled={isLoading}
            className="px-4 py-2 rounded-lg font-semibold bg-gradient-to-r from-red-700 to-red-900 hover:from-red-800 hover:to-red-950 text-white shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Delete this dish"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default DishCard;
