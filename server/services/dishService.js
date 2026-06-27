const DishModel = require('../models/dishModel');

/**
 * SERVICE: Business Logic for Dishes
 * Handles complex business operations and data transformations
 */

class DishService {
  /**
   * Get all dishes with filtering and formatting
   */
  static async getAllDishes(filters = {}) {
    try {
      let dishes = await DishModel.getAllDishes();
      
      // Apply filters if provided
      if (filters.isPublished !== undefined) {
        dishes = dishes.filter(d => d.isPublished === filters.isPublished);
      }

      return {
        success: true,
        count: dishes.length,
        data: dishes
      };
    } catch (error) {
      throw new Error(`Service error: ${error.message}`);
    }
  }

  /**
   * Get a single dish with detailed information
   */
  static async getDishById(dishId) {
    try {
      const dish = await DishModel.getDishById(dishId);
      return {
        success: true,
        data: dish
      };
    } catch (error) {
      throw new Error(`Service error: ${error.message}`);
    }
  }

  /**
   * Toggle publish status with notifications
   */
  static async togglePublishStatus(dishId) {
    try {
      const updatedDish = await DishModel.toggleDishStatus(dishId);
      
      return {
        success: true,
        message: `Dish ${updatedDish.isPublished ? 'published' : 'unpublished'}`,
        data: updatedDish
      };
    } catch (error) {
      throw new Error(`Service error: ${error.message}`);
    }
  }

  /**
   * Create a new dish with validation
   */
  static async createDish(dishData) {
    try {
      // Validate required fields - support both 'name' and 'dishName'
      const dishName = dishData.name || dishData.dishName;
      if (!dishData.dishId || !dishName) {
        throw new Error('dishId and name are required');
      }

      const newDish = await DishModel.createDish(dishData);
      
      return {
        success: true,
        message: 'Dish created successfully',
        data: newDish
      };
    } catch (error) {
      throw new Error(`Service error: ${error.message}`);
    }
  }

  /**
   * Delete a dish
   */
  static async deleteDish(dishId) {
    try {
      const result = await DishModel.deleteDish(dishId);
      
      return {
        success: true,
        message: 'Dish deleted successfully',
        data: result
      };
    } catch (error) {
      throw new Error(`Service error: ${error.message}`);
    }
  }

  /**
   * Populate initial data
   */
  static async populateInitialData() {
    try {
      const initialData = [
        { dishId: '1', dishName: 'Margherita Pizza', imageUrl: 'https://via.placeholder.com/300?text=Margherita+Pizza', isPublished: true },
        { dishId: '2', dishName: 'Butter Chicken', imageUrl: 'https://via.placeholder.com/300?text=Butter+Chicken', isPublished: true },
        { dishId: '3', dishName: 'Pad Thai', imageUrl: 'https://via.placeholder.com/300?text=Pad+Thai', isPublished: false },
        { dishId: '4', dishName: 'Caesar Salad', imageUrl: 'https://via.placeholder.com/300?text=Caesar+Salad', isPublished: true },
        { dishId: '5', dishName: 'Sushi Roll', imageUrl: 'https://via.placeholder.com/300?text=Sushi+Roll', isPublished: true },
        { dishId: '6', dishName: 'Tacos', imageUrl: 'https://via.placeholder.com/300?text=Tacos', isPublished: false }
      ];

      const result = await DishModel.insertMultipleDishes(initialData);
      
      return {
        success: true,
        message: result.message,
        data: initialData
      };
    } catch (error) {
      throw new Error(`Service error: ${error.message}`);
    }
  }
}

module.exports = DishService;
