// Comprehensive Menu Data with Western Dishes
const menuData = {
    entrees: [
        {
            id: 'e1',
            name: 'Classic Margherita Pizza',
            price: 12.99,
            image: 'img/food/pizza-margherita.jpg',
            description: 'Fresh mozzarella, tomato sauce, basil leaves on crispy thin crust',
            category: 'Italian',
            popularity: 95,
            ingredients: ['mozzarella', 'tomato', 'basil'],
            calories: 280,
            preparationTime: 15,
            tags: ['vegetarian', 'popular']
        },
        {
            id: 'e2',
            name: 'Grilled Chicken Caesar Salad',
            price: 14.50,
            image: 'img/food/caesar-salad.jpg',
            description: 'Crispy romaine lettuce, grilled chicken breast, parmesan, croutons',
            category: 'Salad',
            popularity: 88,
            ingredients: ['chicken', 'lettuce', 'parmesan', 'croutons'],
            calories: 320,
            preparationTime: 10,
            tags: ['healthy', 'protein-rich']
        },
        {
            id: 'e3',
            name: 'Angus Beef Burger',
            price: 15.99,
            image: 'img/food/angus-burger.jpg',
            description: 'Premium angus beef patty, cheddar cheese, lettuce, tomato, special sauce',
            category: 'American',
            popularity: 92,
            ingredients: ['beef', 'cheese', 'lettuce', 'tomato'],
            calories: 650,
            preparationTime: 18,
            tags: ['signature', 'hearty']
        },
        {
            id: 'e4',
            name: 'Grilled Salmon Fillet',
            price: 22.99,
            image: 'img/food/salmon.jpg',
            description: 'Atlantic salmon with herbs, served with roasted vegetables',
            category: 'Seafood',
            popularity: 85,
            ingredients: ['salmon', 'herbs', 'vegetables'],
            calories: 420,
            preparationTime: 20,
            tags: ['healthy', 'omega-3', 'premium']
        },
        {
            id: 'e5',
            name: 'Chicken Parmesan',
            price: 18.50,
            image: 'img/food/chicken-parm.jpg',
            description: 'Breaded chicken breast, marinara sauce, mozzarella, served with pasta',
            category: 'Italian',
            popularity: 90,
            ingredients: ['chicken', 'marinara', 'mozzarella', 'pasta'],
            calories: 580,
            preparationTime: 25,
            tags: ['comfort-food', 'filling']
        },
        {
            id: 'e6',
            name: 'BBQ Ribs',
            price: 24.99,
            image: 'img/food/bbq-ribs.jpg',
            description: 'Slow-cooked pork ribs with homemade BBQ sauce, coleslaw',
            category: 'American',
            popularity: 87,
            ingredients: ['pork', 'bbq-sauce', 'coleslaw'],
            calories: 720,
            preparationTime: 30,
            tags: ['signature', 'smoky']
        },
        {
            id: 'e7',
            name: 'Vegetarian Pasta Primavera',
            price: 16.99,
            image: 'img/food/pasta-primavera.jpg',
            description: 'Fresh seasonal vegetables, penne pasta, garlic olive oil sauce',
            category: 'Italian',
            popularity: 78,
            ingredients: ['pasta', 'vegetables', 'olive-oil', 'garlic'],
            calories: 450,
            preparationTime: 15,
            tags: ['vegetarian', 'fresh']
        },
        {
            id: 'e8',
            name: 'Fish & Chips',
            price: 17.50,
            image: 'img/food/fish-chips.jpg',
            description: 'Beer-battered cod, crispy fries, mushy peas, tartar sauce',
            category: 'British',
            popularity: 83,
            ingredients: ['cod', 'potatoes', 'peas', 'tartar'],
            calories: 620,
            preparationTime: 20,
            tags: ['classic', 'crispy']
        }
    ],
    
    drinks: [
        {
            id: 'd1',
            name: 'Fresh Orange Juice',
            price: 4.50,
            image: 'img/drinks/orange-juice.jpg',
            description: 'Freshly squeezed orange juice, rich in vitamin C',
            category: 'Juice',
            popularity: 85,
            ingredients: ['orange'],
            calories: 110,
            tags: ['fresh', 'healthy', 'vitamin-c']
        },
        {
            id: 'd2',
            name: 'Craft Cola',
            price: 3.99,
            image: 'img/drinks/craft-cola.jpg',
            description: 'Artisanal cola with natural ingredients and cane sugar',
            category: 'Soda',
            popularity: 78,
            ingredients: ['cola', 'cane-sugar'],
            calories: 150,
            tags: ['refreshing', 'bubbly']
        },
        {
            id: 'd3',
            name: 'Iced Coffee',
            price: 5.25,
            image: 'img/drinks/iced-coffee.jpg',
            description: 'Cold brew coffee served over ice with optional cream',
            category: 'Coffee',
            popularity: 92,
            ingredients: ['coffee', 'ice'],
            calories: 45,
            tags: ['energizing', 'cold']
        },
        {
            id: 'd4',
            name: 'Sparkling Water',
            price: 2.99,
            image: 'img/drinks/sparkling-water.jpg',
            description: 'Premium sparkling water with natural minerals',
            category: 'Water',
            popularity: 70,
            ingredients: ['water', 'minerals'],
            calories: 0,
            tags: ['healthy', 'refreshing', 'zero-cal']
        },
        {
            id: 'd5',
            name: 'Strawberry Lemonade',
            price: 4.75,
            image: 'img/drinks/strawberry-lemonade.jpg',
            description: 'Fresh strawberries blended with tart lemonade',
            category: 'Juice',
            popularity: 88,
            ingredients: ['strawberry', 'lemon', 'sugar'],
            calories: 120,
            tags: ['fruity', 'sweet-tart']
        },
        {
            id: 'd6',
            name: 'Green Tea',
            price: 3.50,
            image: 'img/drinks/green-tea.jpg',
            description: 'Premium green tea with antioxidants, served hot or cold',
            category: 'Tea',
            popularity: 75,
            ingredients: ['green-tea'],
            calories: 5,
            tags: ['healthy', 'antioxidants']
        }
    ],
    
    desserts: [
        {
            id: 'ds1',
            name: 'New York Cheesecake',
            price: 7.99,
            image: 'img/desserts/cheesecake.jpg',
            description: 'Rich and creamy cheesecake with graham cracker crust',
            category: 'Cake',
            popularity: 95,
            ingredients: ['cream-cheese', 'graham-crackers', 'vanilla'],
            calories: 420,
            tags: ['classic', 'creamy', 'indulgent']
        },
        {
            id: 'ds2',
            name: 'Chocolate Lava Cake',
            price: 8.50,
            image: 'img/desserts/lava-cake.jpg',
            description: 'Warm chocolate cake with molten center, vanilla ice cream',
            category: 'Cake',
            popularity: 92,
            ingredients: ['chocolate', 'vanilla-ice-cream'],
            calories: 380,
            tags: ['warm', 'chocolate', 'decadent']
        },
        {
            id: 'ds3',
            name: 'Apple Pie',
            price: 6.50,
            image: 'img/desserts/apple-pie.jpg',
            description: 'Traditional apple pie with cinnamon, served with whipped cream',
            category: 'Pie',
            popularity: 88,
            ingredients: ['apple', 'cinnamon', 'whipped-cream'],
            calories: 320,
            tags: ['traditional', 'homestyle', 'fruity']
        },
        {
            id: 'ds4',
            name: 'Tiramisu',
            price: 7.75,
            image: 'img/desserts/tiramisu.jpg',
            description: 'Italian coffee-flavored dessert with mascarpone and cocoa',
            category: 'Italian',
            popularity: 85,
            ingredients: ['mascarpone', 'coffee', 'cocoa'],
            calories: 350,
            tags: ['coffee', 'italian', 'elegant']
        },
        {
            id: 'ds5',
            name: 'Fresh Berry Tart',
            price: 6.99,
            image: 'img/desserts/berry-tart.jpg',
            description: 'Buttery tart shell filled with pastry cream and fresh berries',
            category: 'Tart',
            popularity: 80,
            ingredients: ['berries', 'pastry-cream', 'tart-shell'],
            calories: 280,
            tags: ['fresh', 'fruity', 'light']
        },
        {
            id: 'ds6',
            name: 'Ice Cream Sundae',
            price: 5.99,
            image: 'img/desserts/sundae.jpg',
            description: 'Three scoops of vanilla ice cream with chocolate sauce and nuts',
            category: 'Ice Cream',
            popularity: 90,
            ingredients: ['vanilla-ice-cream', 'chocolate-sauce', 'nuts'],
            calories: 450,
            tags: ['cold', 'classic', 'customizable']
        }
    ]
};

// Bundle suggestion algorithms
const bundleAlgorithms = {
    // Complementary flavors and nutritional balance
    flavorPairings: {
        'Italian': ['Coffee', 'Italian'],
        'American': ['Soda', 'Ice Cream'],
        'Seafood': ['Water', 'Tart'],
        'British': ['Tea', 'Pie'],
        'Salad': ['Juice', 'Tart']
    },
    
    // Price range optimization
    priceRanges: {
        'budget': { min: 0, max: 25 },
        'standard': { min: 20, max: 35 },
        'premium': { min: 30, max: 50 }
    },
    
    // Dietary preferences
    dietaryFilters: {
        'vegetarian': ['vegetarian'],
        'healthy': ['healthy', 'fresh', 'zero-cal'],
        'indulgent': ['indulgent', 'decadent', 'hearty']
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { menuData, bundleAlgorithms };
}