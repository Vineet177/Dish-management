require('dotenv').config();
const mongoose = require('mongoose');

/**
 * SEED SCRIPT: Initialize Database with 20 Premium Dishes
 * Usage: node seed-dishes.js
 */

// Define the Dish Schema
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

const Dish = mongoose.model('Dish', dishSchema);

// 20 Complete Dishes with all fields
const dishesData = [
  {
    dishId: '1',
    name: 'Margherita Pizza',
    category: 'Italian',
    price: 299,
    description: 'Traditional Italian pizza with fresh mozzarella, tomato sauce, basil, and olive oil. A timeless classic.',
    rating: 4.8,
    whySpecial: 'UNESCO recognized authentic Italian dish, originated in Naples',
    imageUrl: 'https://cdn.loveandlemons.com/wp-content/uploads/opengraph/2023/07/margherita-pizza-recipe.jpg',
    isVeg: true,
    isPublished: true
  },
  {
    dishId: '2',
    name: 'Butter Chicken',
    category: 'Indian',
    price: 349,
    description: 'Tender chicken pieces in a creamy tomato-based sauce with butter, spices, and aromatic herbs. Served with rice or naan.',
    rating: 4.9,
    whySpecial: 'Mughal-era recipe, famous Delhi specialty beloved worldwide',
    imageUrl: 'https://www.licious.in/blog/wp-content/uploads/2020/10/butter-chicken-.jpg',
    isVeg: false,
    isPublished: true
  },
  {
    dishId: '3',
    name: 'Biryani',
    category: 'Indian',
    price: 269,
    description: 'Fragrant basmati rice layered with marinated meat, saffron, and aromatic spices. Cooked in a sealed pot for authentic flavors.',
    rating: 4.7,
    whySpecial: 'Royal Hyderabadi recipe, UNESCO intangible cultural heritage',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4j0Z11P2Q9KrlsOsZBLcUVlrc5Uw5nvgXtuLE1pirig&s=10https://www.cookingcarnival.com/wp-content/uploads/2025/09/Vegetable-Dum-Biryani-5-500x500.jpg',
    isVeg: false,
    isPublished: true
  },
  {
    dishId: '4',
    name: 'Masala Dosa',
    category: 'Indian',
    price: 149,
    description: 'Crispy rice and lentil crepe filled with spiced potato mixture. Served with sambar and coconut chutney.',
    rating: 4.6,
    whySpecial: 'South Indian staple, voted one of world\'s best vegetarian dishes',
    imageUrl: 'https://aroundtheyum.com/wp-content/uploads/2025/06/masala-dosa-recipe-.jpg',
    isVeg: true,
    isPublished: true
  },
  {
    dishId: '5',
    name: 'Sushi Roll',
    category: 'Japanese',
    price: 399,
    description: 'Fresh sushi rice wrapped with nori seaweed, filled with premium raw fish, cucumber, and avocado. Served with soy sauce.',
    rating: 4.8,
    whySpecial: 'Japanese culinary art form, recognized for precision and presentation',
    imageUrl: 'https://www.aquastar.com/wp-content/uploads/2025/03/Crab_Sushi_Roll-spaced.jpg',
    isVeg: false,
    isPublished: true
  },
  {
    dishId: '6',
    name: 'Tandoori Chicken',
    category: 'Indian',
    price: 329,
    description: 'Marinated chicken grilled in clay oven with yogurt, spices, and traditional tandoori masala. Succulent and smoky flavor.',
    rating: 4.7,
    whySpecial: 'Ancient Mughal cooking method, originated in Punjab',
    imageUrl: 'https://www.hungrylankan.com/wp-content/uploads/2022/12/dosa-and-sambar-1.jpg',
    isVeg: false,
    isPublished: true
  },
  {
    dishId: '7',
    name: 'Caesar Salad',
    category: 'Italian',
    price: 199,
    description: 'Fresh romaine lettuce with parmesan cheese, croutons, and creamy Caesar dressing. Classic Mediterranean salad.',
    rating: 4.5,
    whySpecial: 'Created in 1924 in Tijuana, now a global culinary icon',
    imageUrl: 'https://playswellwithbutter.com/wp-content/uploads/2024/06/Charred-Sweet-Corn-Caesar-Salad-12.jpg',
    isVeg: true,
    isPublished: true
  },
  {
    dishId: '8',
    name: 'Pad Thai',
    category: 'Thai',
    price: 259,
    description: 'Stir-fried rice noodles with shrimp, tofu, eggs, bean sprouts, and peanuts. Balanced sweet, sour, salty, and spicy flavors.',
    rating: 4.6,
    whySpecial: 'Thai national dish, perfected street food technique',
    imageUrl: 'https://www.recipetineats.com/tachyon/2020/01/Chicken-Pad-Thai_9-SQ.jpg?resize=500%2C500https://amandacooksandstyles.com/wp-content/uploads/2025/01/IMG_4622.jpg',
    isVeg: false,
    isPublished: true
  },
  {
    dishId: '9',
    name: 'Paneer Tikka',
    category: 'Indian',
    price: 279,
    description: 'Cottage cheese cubes marinated in yogurt and spices, grilled in tandoor. Served with mint chutney.',
    rating: 4.7,
    whySpecial: 'Indian vegetarian delicacy, protein-rich cottage cheese specialty',
    imageUrl: 'https://i0.wp.com/myvegetarianroots.com/wp-content/uploads/2025/10/black-eyed-peas-tempeh-curry-10.jpg?fit=1277%2C1920&ssl=1https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ6lBiRYm2LJJWF5mlcL15LP1Acth_2uw5h0ND4znaa8LYBN9CIBdS0irg&s=10https://spicecravings.com/wp-content/uploads/2020/10/Paneer-Tikka-Featured-1.jpg',
    isVeg: true,
    isPublished: true
  },
  {
    dishId: '10',
    name: 'Falafel Wrap',
    category: 'Middle Eastern',
    price: 189,
    description: 'Crispy chickpea fritters wrapped in soft pita bread with fresh vegetables, tahini sauce, and hummus.',
    rating: 4.4,
    whySpecial: 'Ancient Middle Eastern recipe, beloved vegan and vegetarian option',
    imageUrl: 'https://img.magnific.com/free-psd/two-fresh-vegetable-tortilla-wraps-cut-half-show-colorful-filling-lettuce-tomatoes-peppers-isolated-black-background_84443-63518.jpg?semt=ais_hybrid&w=740&q=80https://media.istockphoto.com/id/526149736/photo/vegetarian-falafel-wraps.jpg?s=612x612&w=0&k=20&c=1L7JWTSojjATNYNONLC03Vnh-EcU3uDjwXBLrYYQRtk=https://t4.ftcdn.net/jpg/06/00/12/73/360_F_600127388_0OtGIIfd3LmIHektQjSJivBGBev03ead.jpg',
    isVeg: true,
    isPublished: true
  },
  {
    dishId: '11',
    name: 'Grilled Salmon',
    category: 'Continental',
    price: 449,
    description: 'Premium Atlantic salmon fillet grilled with lemon butter sauce, served with seasonal vegetables and asparagus.',
    rating: 4.8,
    whySpecial: 'Rich in omega-3, Michelin-starred preparation technique',
    imageUrl: 'https://t4.ftcdn.net/jpg/01/57/58/09/360_F_157580962_PGzcBcdxp2I16PM0iYZVfaY0l9BpJu7Z.jpg',
    isVeg: false,
    isPublished: true
  },
  {
    dishId: '12',
    name: 'Ramen Bowl',
    category: 'Japanese',
    price: 289,
    description: 'Silky wheat noodles in rich pork bone broth, topped with chashu pork, soft-boiled egg, and fresh vegetables.',
    rating: 4.6,
    whySpecial: 'Japanese comfort food, centuries-old tradition with modern twist',
    imageUrl: 'https://img.magnific.com/free-psd/delicious-ramen-bowl-with-soft-boiled-eggs-spring-onions_191095-79612.jpg',
    isVeg: false,
    isPublished: true
  },
  {
    dishId: '13',
    name: 'Chocolate Lava Cake',
    category: 'Dessert',
    price: 179,
    description: 'Warm chocolate cake with molten center, served with vanilla ice cream and fresh berries.',
    rating: 4.9,
    whySpecial: 'Michel Richard\'s signature creation, melting chocolate perfection',
    imageUrl: 'https://www.saveur.com/uploads/2014/02/01/90sFeatureImage_Recipe_MoltenChocolateCake-1.jpg?format=webp&optimize=high&precrop=16%3A9%2Csmarthttps://images.squarespace-cdn.com/content/v1/538500e4e4b0fa9e95efc7b9/1504902567554-TOZEOWNB1AZ6BNW3HBJ4/Lava+Cake+Staged+1.jpg?format=1500whttps://static1.squarespace.com/static/56801b350e4c11744888ec37/t/60276963bf050a6e1f712dd6/1613195622531/Molten+Chocolate+Cake.jpg?format=1500whttps://www.recipetineats.com/uploads/2021/02/Chocolate-Lava-Cake_7.jpg',
    isVeg: true,
    isPublished: true
  },
  {
    dishId: '14',
    name: 'Tacos Al Pastor',
    category: 'Mexican',
    price: 219,
    description: 'Marinated pork tacos with pineapple, cilantro, and onions. Served on warm corn tortillas with salsa and lime.',
    rating: 4.7,
    whySpecial: 'Mexican-Lebanese fusion, street food legend of Mexico City',
    imageUrl: 'https://images.177milkstreet.com/production/beaa3e7e5b7cabaeeb3f741158a4c3ddffe878f4-1600x1068.jpg?w=3840&h=2563&q=80&auto=format&fit=maxhttps://cdn.sanity.io/images/2t27tguw/production/103e829f4dd105713df2fac6aad5c016e2e585b1-515x439.jpg?w=3840&auto=formathttps://img.magnific.com/free-psd/delicious-beef-tacos-with-fresh-cilantro-pico-de-gallo_632498-26302.jpg?semt=ais_hybrid&w=740&q=80https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWRSf3c1_Gq6R9521VrojB8tkfltLjSs92ETvdj8olrQ&s=10https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSEZccrk8iuzZY1jHZPGTq2Y6lp58YGzm3BTpTzAMB7c-t8X6CqCuz4eS8&s=10https://www.thespruceeats.com/thmb/wQd2RvxH1Lh9536W5LY1T_VSyT8=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/tacos-al-pastor-recipe-4172074-hero-01-7fb1a4455397486b8485ac8ec2ca3c5a.jpg',
    isVeg: false,
    isPublished: true
  },
  {
    dishId: '15',
    name: 'Risotto',
    category: 'Italian',
    price: 329,
    description: 'Creamy arborio rice cooked with mushrooms, white wine, parmesan, and butter. Luxurious and comforting Italian dish.',
    rating: 4.6,
    whySpecial: 'Northern Italian specialty, requires precise technique and patience',
    imageUrl: 'https://static1.squarespace.com/static/5a7781f9bce176c268db6e90/5a7782c8e4966bf9ce7e040b/5d0199c00559da0001d6ff9c/1737746270808/mushroom%2Brisotto.jpg?format=1500whttps://images.squarespace-cdn.com/content/v1/54052b85e4b079634baf3bbf/1626453076043-RVPRXSH7BR1FNG90TZC3/Planet+Cheese+53+_DSC3637.jpg',
    isVeg: true,
    isPublished: true
  },
  {
    dishId: '16',
    name: 'Peking Duck',
    category: 'Chinese',
    price: 479,
    description: 'Roasted duck with crispy skin, tender meat, served with thin pancakes, hoisin sauce, and cucumber.',
    rating: 4.8,
    whySpecial: 'Imperial Chinese recipe, 600 years of culinary tradition',
    imageUrl: 'https://t3.ftcdn.net/jpg/01/64/61/28/360_F_164612818_hZjOKxi7HAnPTDDKhnlfZF0naE4j59kd.jpg',
    isVeg: false,
    isPublished: true
  },
  {
    dishId: '17',
    name: 'Hummus Bowl',
    category: 'Middle Eastern',
    price: 169,
    description: 'Creamy chickpea puree with tahini, lemon juice, garlic, olive oil. Served with pita bread and fresh vegetables.',
    rating: 4.5,
    whySpecial: 'Ancient Levantine staple, high in protein and healthy fats',
    imageUrl: 'https://media.istockphoto.com/id/2218781444/photo/delicious-hummus-with-parsley-paprika-and-chickpeas-in-bowl-isolated-on-white-top-view.jpg?s=612x612&w=0&k=20&c=_SiUIGHl9iQDmBFKon93ZrFUXoXqbJWGPwnRB-ypB_c=https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIP2aPrYa4nUTuprWyA5bVlRCoRATmeMl5EaXR8Fe2AY7jAam7jHQOpY3U&s=10https://thewoodenskillet.com/wp-content/uploads/2023/01/best-hummus-bowl-recipe-2.jpg',
    isVeg: true,
    isPublished: true
  },
  {
    dishId: '18',
    name: 'Tom Yum Soup',
    category: 'Thai',
    price: 229,
    description: 'Hot and sour soup with shrimp, lemongrass, galangal, lime leaves, and fresh chili. Bold and aromatic Thai flavors.',
    rating: 4.7,
    whySpecial: 'Thai national soup, UNESCO recognized preparation tradition',
    imageUrl: 'https://spicecravings.com/wp-content/uploads/2022/03/Tom-Yum-Soup-Featured-2-500x500.jpg',
    isVeg: false,
    isPublished: true
  },
  {
    dishId: '19',
    name: 'Lamb Biryani',
    category: 'Indian',
    price: 379,
    description: 'Fragrant saffron rice with tender lamb cooked in traditional Hyderabadi style. Premium spiced rice with aromatic herbs.',
    rating: 4.8,
    whySpecial: 'Hyderabadi royal cuisine, world\'s most expensive biryani variety',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Lamb_Biryani.jpg',
    isVeg: false,
    isPublished: true
  },
  {
    dishId: '20',
    name: 'Tiramisu',
    category: 'Dessert',
    price: 199,
    description: 'Layers of espresso-soaked ladyfingers, creamy mascarpone, cocoa powder, and a touch of Marsala wine. Italian classic.',
    rating: 4.9,
    whySpecial: 'Venetian dessert, meaning "pick me up", perfect ending to any meal',
    imageUrl: 'https://t3.ftcdn.net/jpg/03/28/01/60/360_F_328016056_Ro67OjyMT2dnGFL6v4VKKoAkIcakElTW.jpg',
    isVeg: true,
    isPublished: true
  }
];

/**
 * Main Seed Function
 */
async function seedDatabase() {
  try {
    // Connect to MongoDB
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mydatabase';
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(mongoURI);
    console.log('✅ Connected to MongoDB');

    // Clear existing dishes
    console.log('🗑️  Clearing existing dishes...');
    await Dish.deleteMany({});
    console.log('✅ Cleared existing dishes');

    // Insert new dishes
    console.log('📝 Inserting 20 new dishes...');
    const insertedDishes = await Dish.insertMany(dishesData);
    console.log(`✅ Successfully seeded ${insertedDishes.length} dishes`);

    // Get total count
    const totalCount = await Dish.countDocuments();
    console.log(`📊 Total dishes in database: ${totalCount}`);

    // Display sample dish
    const sampleDish = await Dish.findOne({ dishId: '1' });
    console.log('\n📋 Sample dish:');
    console.log(JSON.stringify(sampleDish.toObject(), null, 2));

    console.log('\n✨ Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
}

// Run the seed function
seedDatabase();
