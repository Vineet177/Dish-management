import React from 'react';

const DishCard = ({ dish, onToggle }) => {
  return (
    <div className="group bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-700 hover:border-orange-500">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-slate-700 h-48">
        <img
          src={dish.imageUrl}
          alt={dish.dishName}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Status Badge */}
        <div className="absolute top-3 right-3">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold ${
              dish.isPublished
                ? 'bg-green-500 text-white'
                : 'bg-red-500 text-white'
            }`}
          >
            {dish.isPublished ? '✓ Published' : '✗ Draft'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-white mb-3 line-clamp-2">
          {dish.dishName}
        </h3>

        {/* Dish ID */}
        <p className="text-xs text-slate-400 mb-4">ID: {dish.dishId}</p>

        {/* Toggle Button */}
        <button
          onClick={() => onToggle(dish.dishId)}
          className={`w-full py-2 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 ${
            dish.isPublished
              ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg'
              : 'bg-green-600 hover:bg-green-700 text-white shadow-lg'
          }`}
        >
          {dish.isPublished ? 'Unpublish' : 'Publish'}
        </button>
      </div>
    </div>
  );
};

export default DishCard;
