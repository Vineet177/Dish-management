const DishService = require('../services/dishService');

/**
 * CONTROLLER: Handles HTTP Requests and Responses
 * Routes requests to appropriate service and handles responses
 */

class DishController {
  /**
   * GET /api/dishes - Retrieve all dishes
   */
  static async getAllDishes(req, res, io) {
    try {
      const result = await DishService.getAllDishes();
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  /**
   * GET /api/dishes/:id - Retrieve a single dish
   */
  static async getDishById(req, res) {
    try {
      const { id } = req.params;
      const result = await DishService.getDishById(id);
      res.status(200).json(result);
    } catch (error) {
      res.status(404).json({
        success: false,
        error: error.message
      });
    }
  }

  /**
   * POST /api/dishes/toggle/:id - Toggle dish publish status
   */
  static async toggleDishStatus(req, res, io) {
    try {
      const { id } = req.params;
      const result = await DishService.togglePublishStatus(id);

      // Broadcast to all connected clients via WebSocket
      if (io) {
        io.emit('dishUpdated', result.data);
      }

      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  /**
   * POST /api/dishes - Create a new dish
   */
  static async createDish(req, res, io) {
    try {
      const dishData = req.body;
      const result = await DishService.createDish(dishData);

      // Broadcast to all connected clients
      if (io) {
        io.emit('dishCreated', result.data);
      }

      res.status(201).json(result);
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  /**
   * DELETE /api/dishes/:id - Delete a dish
   */
  static async deleteDish(req, res, io) {
    try {
      const { id } = req.params;
      const result = await DishService.deleteDish(id);

      // Broadcast to all connected clients
      if (io) {
        io.emit('dishDeleted', { dishId: id });
      }

      res.status(200).json(result);
    } catch (error) {
      res.status(404).json({
        success: false,
        error: error.message
      });
    }
  }

  /**
   * POST /api/dishes/populate - Populate database with initial data
   */
  static async populateInitialData(req, res, io) {
    try {
      const result = await DishService.populateInitialData();

      // Broadcast to all connected clients
      if (io) {
        io.emit('dataPopulated', result.data);
      }

      res.status(201).json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = DishController;
