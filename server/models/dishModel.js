const mongoose = require('mongoose');

/**
 * SCHEMA: Dish Schema Definition
 */
const dishSchema = new mongoose.Schema(
  {
    dishId: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    name: {
      type: String,
      required: true
    },
    category: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    description: {
      type: String,
      required: true
    },
    rating: {
      type: Number,
      default: 4.5,
      min: 0,
      max: 5
    },
    whySpecial: {
      type: String,
      default: ''
    },
    imageUrl: {
      type: String,
      default: null
    },
    isVeg: {
      type: Boolean,
      default: false
    },
    isPublished: {
      type: Boolean,
      default: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { collection: 'dishes' }
);

// Update timestamp on save
dishSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Update timestamp on findByIdAndUpdate
dishSchema.pre('findByIdAndUpdate', function(next) {
  this.set({ updatedAt: Date.now() });
  next();
});

/**
 * MODEL: Dish Database Operations using Mongoose
 */
class DishModel {
  static Dish = mongoose.model('Dish', dishSchema);

  /**
   * Get all dishes from database
   */
  static async getAllDishes() {
    try {
      const dishes = await this.Dish.find().sort({ createdAt: -1 });
      return dishes.map(dish => ({
        dishId: dish.dishId,
        name: dish.name,
        category: dish.category,
        price: dish.price,
        description: dish.description,
        rating: dish.rating,
        whySpecial: dish.whySpecial,
        imageUrl: dish.imageUrl,
        isVeg: dish.isVeg,
        isPublished: dish.isPublished,
        createdAt: dish.createdAt,
        updatedAt: dish.updatedAt
      }));
    } catch (err) {
      throw new Error(`Database error: ${err.message}`);
    }
  }

  /**
   * Get a single dish by ID
   */
  static async getDishById(dishId) {
    try {
      const dish = await this.Dish.findOne({ dishId });
      if (!dish) {
        throw new Error(`Dish not found: ${dishId}`);
      }
      return {
        dishId: dish.dishId,
        name: dish.name,
        category: dish.category,
        price: dish.price,
        description: dish.description,
        rating: dish.rating,
        whySpecial: dish.whySpecial,
        imageUrl: dish.imageUrl,
        isVeg: dish.isVeg,
        isPublished: dish.isPublished,
        createdAt: dish.createdAt,
        updatedAt: dish.updatedAt
      };
    } catch (err) {
      throw new Error(`Database error: ${err.message}`);
    }
  }

  /**
   * Create a new dish
   */
  static async createDish(dishData) {
    try {
      const { dishId, name, category, price, description, rating, whySpecial, imageUrl, isVeg = false, isPublished = true } = dishData;
      const newDish = new this.Dish({
        dishId,
        name,
        category,
        price,
        description,
        rating: rating || 4.5,
        whySpecial: whySpecial || '',
        imageUrl,
        isVeg,
        isPublished
      });
      const savedDish = await newDish.save();
      return {
        dishId: savedDish.dishId,
        name: savedDish.name,
        category: savedDish.category,
        price: savedDish.price,
        description: savedDish.description,
        rating: savedDish.rating,
        whySpecial: savedDish.whySpecial,
        imageUrl: savedDish.imageUrl,
        isVeg: savedDish.isVeg,
        isPublished: savedDish.isPublished,
        createdAt: savedDish.createdAt,
        updatedAt: savedDish.updatedAt
      };
    } catch (err) {
      throw new Error(`Database error: ${err.message}`);
    }
  }

  /**
   * Update dish's published status
   */
  static async toggleDishStatus(dishId) {
    try {
      const dish = await this.Dish.findOne({ dishId });
      if (!dish) {
        throw new Error(`Dish not found: ${dishId}`);
      }
      dish.isPublished = !dish.isPublished;
      const updatedDish = await dish.save();
      return {
        dishId: updatedDish.dishId,
        name: updatedDish.name,
        category: updatedDish.category,
        price: updatedDish.price,
        description: updatedDish.description,
        rating: updatedDish.rating,
        whySpecial: updatedDish.whySpecial,
        imageUrl: updatedDish.imageUrl,
        isVeg: updatedDish.isVeg,
        isPublished: updatedDish.isPublished,
        createdAt: updatedDish.createdAt,
        updatedAt: updatedDish.updatedAt
      };
    } catch (err) {
      throw new Error(`Database error: ${err.message}`);
    }
  }

  /**
   * Delete a dish
   */
  static async deleteDish(dishId) {
    try {
      const result = await this.Dish.deleteOne({ dishId });
      if (result.deletedCount === 0) {
        throw new Error(`Dish not found: ${dishId}`);
      }
      return { message: 'Dish deleted successfully' };
    } catch (err) {
      throw new Error(`Database error: ${err.message}`);
    }
  }

  /**
   * Insert multiple dishes (bulk insert)
   */
  static async insertMultipleDishes(dishes) {
    try {
      const insertedDishes = await this.Dish.insertMany(dishes, { ordered: false }).catch(err => {
        // Ignore duplicate key errors for upsert behavior
        if (err.code === 11000) {
          return err.insertedDocs || [];
        }
        throw err;
      });
      return { message: `${insertedDishes.length || dishes.length} dishes inserted successfully` };
    } catch (err) {
      throw new Error(`Database error: ${err.message}`);
    }
  }

  /**
   * Clear all dishes
   */
  static async clearAllDishes() {
    try {
      await this.Dish.deleteMany({});
      return { message: 'All dishes cleared' };
    } catch (err) {
      throw new Error(`Database error: ${err.message}`);
    }
  }
}

module.exports = DishModel;
