import React, { useState } from 'react';
import { useDishes } from '../hooks/useDishes';
import DishCard from '../components/common/DishCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorBanner from '../components/common/ErrorBanner';
import AddDishForm from '../components/common/AddDishForm';

/**
 * PAGE: Dashboard
 * Main dashboard page with dish management
 */

const Dashboard = () => {
  const {
    dishes,
    loading,
    error: contextError,
    filter,
    setFilter,
    handleToggleDish,
    handleAddDish,
    handleDeleteDish,
    getFilteredDishes
  } = useDishes();

  const [togglingId, setTogglingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState(contextError);
  const [showAddForm, setShowAddForm] = useState(false);

  const filteredDishes = getFilteredDishes();

  const handleToggleWithLoading = async (dishId) => {
    try {
      setTogglingId(dishId);
      await handleToggleDish(dishId);
    } catch (err) {
      setError(err.message);
    } finally {
      setTogglingId(null);
    }
  };

  const handleDeleteWithLoading = async (dishId) => {
    try {
      setDeletingId(dishId);
      await handleDeleteDish(dishId);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const handleAddDishSubmit = async (dishData) => {
    try {
      await handleAddDish(dishData);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Error Banner */}
      {error && (
        <ErrorBanner message={error} onDismiss={() => setError(null)} />
      )}

      {/* Header Section */}
      <div className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">🍽️ Dish Management</h1>
          <p className="text-slate-300">Manage and publish your dishes in real-time with WebSocket sync</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 flex items-center gap-2"
        >
          ➕ Add New Dish
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-900 to-blue-800 p-4 rounded-xl border border-blue-700 shadow-lg">
          <p className="text-blue-300 text-sm font-medium">Total Dishes</p>
          <p className="text-3xl font-bold text-white mt-1">{dishes.length}</p>
        </div>
        <div className="bg-gradient-to-br from-green-900 to-green-800 p-4 rounded-xl border border-green-700 shadow-lg">
          <p className="text-green-300 text-sm font-medium">Published</p>
          <p className="text-3xl font-bold text-white mt-1">{dishes.filter(d => d.isPublished).length}</p>
        </div>
        <div className="bg-gradient-to-br from-yellow-900 to-yellow-800 p-4 rounded-xl border border-yellow-700 shadow-lg">
          <p className="text-yellow-300 text-sm font-medium">Drafts</p>
          <p className="text-3xl font-bold text-white mt-1">{dishes.filter(d => !d.isPublished).length}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-900 to-purple-800 p-4 rounded-xl border border-purple-700 shadow-lg">
          <p className="text-purple-300 text-sm font-medium">Vegetarian</p>
          <p className="text-3xl font-bold text-white mt-1">{dishes.filter(d => d.isVeg).length}</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-3 mb-8">
        {['all', 'published', 'unpublished'].map(filterOption => (
          <button
            key={filterOption}
            onClick={() => setFilter(filterOption)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 ${
              filter === filterOption
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            <span>{filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}</span>
            <span className="text-xs bg-slate-900 bg-opacity-50 px-2 py-1 rounded-full">
              {filteredDishes.filter(d => 
                filterOption === 'all' ? true : 
                filterOption === 'published' ? d.isPublished : !d.isPublished
              ).length}
            </span>
          </button>
        ))}
      </div>

      {/* Content Area */}
      {loading ? (
        <LoadingSpinner message="Loading your delicious dishes..." />
      ) : filteredDishes.length === 0 ? (
        <div className="text-center py-16 bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl border-2 border-dashed border-slate-700">
          <p className="text-5xl mb-4">🍽️</p>
          <p className="text-slate-300 text-xl font-medium">No dishes found</p>
          <p className="text-slate-400 text-sm mt-2">
            {dishes.length === 0 
              ? 'Get started by clicking "Add New Dish" to upload your first recipe!' 
              : 'Try adjusting your filters'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDishes.map(dish => (
            <DishCard
              key={dish.dishId}
              dish={dish}
              onToggle={handleToggleWithLoading}
              onDelete={handleDeleteWithLoading}
              isLoading={togglingId === dish.dishId || deletingId === dish.dishId}
            />
          ))}
        </div>
      )}

      {/* Add Dish Form Modal */}
      {showAddForm && (
        <AddDishForm
          onSubmit={handleAddDishSubmit}
          onClose={() => setShowAddForm(false)}
        />
      )}
    </main>
  );
};

export default Dashboard;
