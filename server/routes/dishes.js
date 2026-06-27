const express = require('express');
const DishController = require('../controllers/dishController');

/**
 * ROUTES: API Endpoints for Dish Management
 */

module.exports = (io) => {
  const router = express.Router();

  // GET all dishes
  router.get('/', (req, res) => DishController.getAllDishes(req, res, io));

  // GET single dish
  router.get('/:id', (req, res) => DishController.getDishById(req, res));

  // POST create new dish
  router.post('/', (req, res) => DishController.createDish(req, res, io));

  // POST toggle dish status
  router.post('/toggle/:id', (req, res) => DishController.toggleDishStatus(req, res, io));

  // DELETE dish
  router.delete('/:id', (req, res) => DishController.deleteDish(req, res, io));

  // POST populate initial data
  router.post('/data/populate', (req, res) => DishController.populateInitialData(req, res, io));

  return router;
};
