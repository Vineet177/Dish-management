import React, { createContext, useCallback, useEffect, useState } from 'react';
import {
  fetchAllDishes,
  toggleDishStatus,
  createDish,
  deleteDish
} from '../services/api';
import {
  initializeSocket,
  onDishUpdated,
  onDishCreated,
  onDishDeleted,
  removeListener
} from '../services/socket';
import { initialDishes } from '../data/dishesData';

/**
 * CONTEXT: Global Dish State Management
 */

export const DishContext = createContext();

export const DishProvider = ({ children }) => {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  /**
   * Load all dishes from API or use initial data
   */
  const loadDishes = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      try {
        // Try to fetch from API
        const data = await fetchAllDishes();
        setDishes(Array.isArray(data) ? data : []);
      } catch (apiError) {
        // If API fails, use initial data
        console.log('Using initial dish data');
        setDishes(initialDishes);
      }
    } catch (err) {
      setError(err.message);
      console.error('Error loading dishes:', err);
      // Fallback to initial data
      setDishes(initialDishes);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initialize socket connection
  useEffect(() => {
    initializeSocket();

    // Listen to real-time events
    onDishUpdated((updatedDish) => {
      console.log('🔄 Dish updated via WebSocket:', updatedDish);
      setDishes(prevDishes =>
        prevDishes.map(dish =>
          dish.dishId === updatedDish.dishId ? updatedDish : dish
        )
      );
    });

    onDishCreated((newDish) => {
      console.log('✨ Dish created via WebSocket:', newDish);
      setDishes(prevDishes => [newDish, ...prevDishes]);
    });

    onDishDeleted(({ dishId }) => {
      console.log('🗑️  Dish deleted via WebSocket:', dishId);
      setDishes(prevDishes => prevDishes.filter(d => d.dishId !== dishId));
    });

    return () => {
      removeListener('dishUpdated');
      removeListener('dishCreated');
      removeListener('dishDeleted');
    };
  }, []);

  // Fetch dishes on mount
  useEffect(() => {
    loadDishes();
  }, [loadDishes]);

  /**
   * Handle toggle dish status
   */
  const handleToggleDish = useCallback(async (dishId) => {
    try {
      await toggleDishStatus(dishId);
      // Socket event will handle the UI update
    } catch (err) {
      setError(err.message);
      console.error('Error toggling dish:', err);
    }
  }, []);

  /**
   * Handle add new dish
   */
  const handleAddDish = useCallback(async (dishData) => {
    try {
      setLoading(true);
      setError(null);
      
      // Generate unique ID
      const newId = String(Math.max(...dishes.map(d => parseInt(d.dishId) || 0), 0) + 1);
      
      const newDish = {
        ...dishData,
        dishId: newId,
      };

      try {
        // Save to API - WebSocket will handle the UI update
        await createDish(newDish);
        // WebSocket onDishCreated listener will add the dish to state
      } catch (apiError) {
        // If API fails, add to local state as fallback
        console.log('Adding dish to local state (API failed)');
        setDishes(prevDishes => [newDish, ...prevDishes]);
      }

      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error adding dish:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [dishes]);

  /**
   * Handle delete dish
   */
  const handleDeleteDish = useCallback(async (dishId) => {
    try {
      setError(null);
      
      try {
        // Delete from API - WebSocket will handle the UI update
        await deleteDish(dishId);
        // WebSocket onDishDeleted listener will remove the dish from state
      } catch (apiError) {
        // If API fails, remove from local state as fallback
        console.log('Deleting dish from local state (API failed)');
        setDishes(prevDishes => prevDishes.filter(d => d.dishId !== dishId));
      }

      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error deleting dish:', err);
    }
  }, []);

  /**
   * Get filtered dishes
   */
  const getFilteredDishes = useCallback(() => {
    return dishes.filter(dish => {
      if (filter === 'published') return dish.isPublished;
      if (filter === 'unpublished') return !dish.isPublished;
      return true;
    });
  }, [dishes, filter]);

  const value = {
    dishes,
    loading,
    error,
    filter,
    setFilter,
    loadDishes,
    handleToggleDish,
    handleAddDish,
    handleDeleteDish,
    getFilteredDishes
  };

  return (
    <DishContext.Provider value={value}>
      {children}
    </DishContext.Provider>
  );
};
