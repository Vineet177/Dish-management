import { useContext } from 'react';
import { DishContext } from '../context/DishContext';

/**
 * CUSTOM HOOK: useDishes
 * Access global dish state and functions
 */

export const useDishes = () => {
  const context = useContext(DishContext);

  if (!context) {
    throw new Error('useDishes must be used within DishProvider');
  }

  return context;
};
