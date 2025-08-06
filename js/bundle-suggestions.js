// Dynamic Meal Bundle Suggestion System
class BundleSuggestionEngine {
    constructor() {
        this.userPreferences = this.loadUserPreferences();
        this.orderHistory = this.loadOrderHistory();
        this.currentTime = new Date();
        this.seasonalFactors = this.getSeasonalFactors();
        this.initializeEngine();
    }

    initializeEngine() {
        // Initialize recommendation weights
        this.weights = {
            popularity: 0.3,
            userHistory: 0.25,
            complementarity: 0.2,
            seasonal: 0.15,
            price: 0.1
        };
    }

    // Generate personalized bundle suggestions
    generateBundleSuggestions(selectedItem = null, userBudget = 'standard') {
        const suggestions = [];
        const targetCount = 3; // Generate 3 different bundle suggestions

        for (let i = 0; i < targetCount; i++) {
            const bundle = this.createBundle(selectedItem, userBudget, i);
            if (bundle) {
                suggestions.push(bundle);
            }
        }

        return this.rankAndOptimizeBundles(suggestions);
    }

    createBundle(selectedItem, budget, variation) {
        const priceRange = bundleAlgorithms.priceRanges[budget];
        let entree, drink, dessert;

        // If user selected an item, use it as anchor
        if (selectedItem) {
            if (selectedItem.category === 'entree') entree = selectedItem;
            else if (selectedItem.category === 'drink') drink = selectedItem;
            else if (selectedItem.category === 'dessert') dessert = selectedItem;
        }

        // Fill remaining slots with complementary items
        if (!entree) entree = this.selectBestEntree(drink, dessert, budget, variation);
        if (!drink) drink = this.selectBestDrink(entree, dessert, budget, variation);
        if (!dessert) dessert = this.selectBestDessert(entree, drink, budget, variation);

        const totalPrice = entree.price + drink.price + dessert.price;
        
        // Check if bundle fits budget
        if (totalPrice > priceRange.max) {
            return this.adjustBundleForBudget(entree, drink, dessert, priceRange);
        }

        return {
            id: `bundle_${Date.now()}_${variation}`,
            entree,
            drink,
            dessert,
            totalPrice,
            originalPrice: totalPrice,
            discount: this.calculateBundleDiscount(totalPrice),
            finalPrice: totalPrice * (1 - this.calculateBundleDiscount(totalPrice)),
            compatibility: this.calculateCompatibility(entree, drink, dessert),
            tags: this.getBundleTags(entree, drink, dessert),
            description: this.generateBundleDescription(entree, drink, dessert)
        };
    }

    selectBestEntree(drink, dessert, budget, variation) {
        const candidates = menuData.entrees.filter(item => this.isItemAvailable(item));
        return this.selectOptimalItem(candidates, drink, dessert, budget, variation, 'entree');
    }

    selectBestDrink(entree, dessert, budget, variation) {
        const candidates = menuData.drinks.filter(item => this.isItemAvailable(item));
        return this.selectOptimalItem(candidates, entree, dessert, budget, variation, 'drink');
    }

    selectBestDessert(entree, drink, budget, variation) {
        const candidates = menuData.desserts.filter(item => this.isItemAvailable(item));
        return this.selectOptimalItem(candidates, entree, drink, budget, variation, 'dessert');
    }

    selectOptimalItem(candidates, item1, item2, budget, variation, type) {
        const scored = candidates.map(item => ({
            ...item,
            score: this.calculateItemScore(item, item1, item2, budget, variation, type)
        }));

        scored.sort((a, b) => b.score - a.score);
        
        // Add some variation to avoid always suggesting the same items
        const topCandidates = scored.slice(0, Math.min(3, scored.length));
        const selectedIndex = variation % topCandidates.length;
        
        return topCandidates[selectedIndex];
    }

    calculateItemScore(item, item1, item2, budget, variation, type) {
        let score = 0;

        // Popularity score
        score += (item.popularity / 100) * this.weights.popularity;

        // User history score
        score += this.getUserHistoryScore(item) * this.weights.userHistory;

        // Complementarity score
        score += this.getComplementarityScore(item, item1, item2) * this.weights.complementarity;

        // Seasonal score
        score += this.getSeasonalScore(item) * this.weights.seasonal;

        // Price optimization score
        score += this.getPriceOptimizationScore(item, budget) * this.weights.price;

        // Add dietary preference boost
        score += this.getDietaryPreferenceScore(item);

        return score;
    }

    getUserHistoryScore(item) {
        const history = this.orderHistory;
        const itemOrders = history.filter(order => 
            order.items.some(orderItem => orderItem.id === item.id)
        ).length;
        
        const categoryOrders = history.filter(order =>
            order.items.some(orderItem => orderItem.category === item.category)
        ).length;

        return (itemOrders * 0.7 + categoryOrders * 0.3) / Math.max(history.length, 1);
    }

    getComplementarityScore(item, item1, item2) {
        let score = 0;
        const flavorPairings = bundleAlgorithms.flavorPairings;

        if (item1 && flavorPairings[item1.category]) {
            if (flavorPairings[item1.category].includes(item.category)) {
                score += 0.5;
            }
        }

        if (item2 && flavorPairings[item2.category]) {
            if (flavorPairings[item2.category].includes(item.category)) {
                score += 0.5;
            }
        }

        // Tag compatibility
        if (item1) {
            const commonTags = item.tags.filter(tag => item1.tags.includes(tag));
            score += commonTags.length * 0.1;
        }

        return Math.min(score, 1);
    }

    getSeasonalScore(item) {
        const season = this.getCurrentSeason();
        const seasonalBoosts = {
            'spring': ['fresh', 'light', 'fruity'],
            'summer': ['cold', 'refreshing', 'fresh'],
            'fall': ['warm', 'comfort-food', 'traditional'],
            'winter': ['warm', 'hearty', 'indulgent']
        };

        const relevantTags = seasonalBoosts[season] || [];
        const matchingTags = item.tags.filter(tag => relevantTags.includes(tag));
        
        return matchingTags.length * 0.2;
    }

    getPriceOptimizationScore(item, budget) {
        const priceRange = bundleAlgorithms.priceRanges[budget];
        const midPrice = (priceRange.min + priceRange.max) / 2;
        
        // Prefer items that help achieve target bundle price
        const distanceFromMid = Math.abs(item.price - midPrice / 3); // Divide by 3 for 3-item bundle
        return Math.max(0, 1 - (distanceFromMid / midPrice));
    }

    getDietaryPreferenceScore(item) {
        let score = 0;
        const preferences = this.userPreferences.dietary || [];
        
        preferences.forEach(pref => {
            if (bundleAlgorithms.dietaryFilters[pref]) {
                const preferredTags = bundleAlgorithms.dietaryFilters[pref];
                const matchingTags = item.tags.filter(tag => preferredTags.includes(tag));
                score += matchingTags.length * 0.1;
            }
        });

        return score;
    }

    calculateBundleDiscount(totalPrice) {
        // Progressive discount based on bundle value
        if (totalPrice >= 40) return 0.15; // 15% for premium bundles
        if (totalPrice >= 25) return 0.10; // 10% for standard bundles
        return 0.05; // 5% for budget bundles
    }

    calculateCompatibility(entree, drink, dessert) {
        let compatibility = 0;
        
        // Category compatibility
        const categoryScore = this.getComplementarityScore(entree, drink, dessert) +
                             this.getComplementarityScore(drink, entree, dessert) +
                             this.getComplementarityScore(dessert, entree, drink);
        compatibility += categoryScore / 3;

        // Nutritional balance
        const totalCalories = entree.calories + drink.calories + dessert.calories;
        const balanceScore = totalCalories >= 600 && totalCalories <= 900 ? 1 : 0.5;
        compatibility += balanceScore * 0.3;

        // Price balance
        const prices = [entree.price, drink.price, dessert.price];
        const priceVariance = this.calculateVariance(prices);
        const priceBalanceScore = priceVariance < 50 ? 1 : 0.7;
        compatibility += priceBalanceScore * 0.2;

        return Math.min(compatibility, 1);
    }

    getBundleTags(entree, drink, dessert) {
        const allTags = [...entree.tags, ...drink.tags, ...dessert.tags];
        const tagCounts = {};
        
        allTags.forEach(tag => {
            tagCounts[tag] = (tagCounts[tag] || 0) + 1;
        });

        // Return tags that appear in multiple items
        return Object.keys(tagCounts).filter(tag => tagCounts[tag] >= 2);
    }

    generateBundleDescription(entree, drink, dessert) {
        const themes = this.getBundleTags(entree, drink, dessert);
        const mainTheme = themes[0] || 'delicious';
        
        const descriptions = {
            'healthy': `A nutritious combination featuring ${entree.name.toLowerCase()}, perfect for health-conscious diners.`,
            'italian': `An authentic Italian experience with ${entree.name.toLowerCase()} paired with complementary flavors.`,
            'indulgent': `A decadent treat combining ${entree.name.toLowerCase()} with rich, satisfying accompaniments.`,
            'fresh': `A refreshing meal featuring ${entree.name.toLowerCase()} with crisp, vibrant flavors.`,
            'classic': `A timeless combination showcasing ${entree.name.toLowerCase()} with traditional favorites.`
        };

        return descriptions[mainTheme] || `A carefully curated meal featuring ${entree.name.toLowerCase()} with perfectly paired drink and dessert.`;
    }

    // Dynamic menu optimization methods
    optimizeMenuVisibility() {
        const currentHour = this.currentTime.getHours();
        const dayOfWeek = this.currentTime.getDay();
        const season = this.getCurrentSeason();

        return {
            promoted: this.getPromotedItems(currentHour, dayOfWeek, season),
            featured: this.getFeaturedItems(currentHour, dayOfWeek, season),
            hidden: this.getHiddenItems(currentHour, dayOfWeek, season)
        };
    }

    getPromotedItems(hour, dayOfWeek, season) {
        let promoted = [];

        // Time-based promotions
        if (hour >= 6 && hour <= 11) {
            // Morning: promote light options
            promoted.push(...menuData.entrees.filter(item => 
                item.tags.includes('healthy') || item.calories < 400
            ).slice(0, 2));
        } else if (hour >= 17 && hour <= 21) {
            // Dinner: promote popular items
            promoted.push(...menuData.entrees.filter(item => 
                item.popularity >= 90
            ).slice(0, 3));
        }

        // Weekend promotions
        if (dayOfWeek === 0 || dayOfWeek === 6) {
            promoted.push(...menuData.desserts.filter(item => 
                item.tags.includes('indulgent')
            ).slice(0, 2));
        }

        return promoted;
    }

    getFeaturedItems(hour, dayOfWeek, season) {
        const seasonal = this.getSeasonalItems(season);
        const trending = this.getTrendingItems();
        
        return [...seasonal.slice(0, 3), ...trending.slice(0, 2)];
    }

    getSeasonalItems(season) {
        const seasonalTags = {
            'spring': ['fresh', 'light'],
            'summer': ['cold', 'refreshing'],
            'fall': ['warm', 'comfort-food'],
            'winter': ['hearty', 'indulgent']
        };

        const relevantTags = seasonalTags[season] || [];
        const allItems = [...menuData.entrees, ...menuData.drinks, ...menuData.desserts];
        
        return allItems.filter(item => 
            item.tags.some(tag => relevantTags.includes(tag))
        ).sort((a, b) => b.popularity - a.popularity);
    }

    getTrendingItems() {
        // Simulate trending based on recent popularity changes
        const allItems = [...menuData.entrees, ...menuData.drinks, ...menuData.desserts];
        return allItems.filter(item => item.popularity >= 85)
                      .sort((a, b) => b.popularity - a.popularity);
    }

    // Utility methods
    getCurrentSeason() {
        const month = this.currentTime.getMonth();
        if (month >= 2 && month <= 4) return 'spring';
        if (month >= 5 && month <= 7) return 'summer';
        if (month >= 8 && month <= 10) return 'fall';
        return 'winter';
    }

    isItemAvailable(item) {
        // Simulate availability based on time and day
        const hour = this.currentTime.getHours();
        
        // Some items might not be available at certain times
        if (item.tags.includes('breakfast') && hour > 11) return false;
        if (item.tags.includes('dinner-only') && hour < 17) return false;
        
        return true;
    }

    calculateVariance(numbers) {
        const mean = numbers.reduce((a, b) => a + b, 0) / numbers.length;
        const squaredDiffs = numbers.map(num => Math.pow(num - mean, 2));
        return squaredDiffs.reduce((a, b) => a + b, 0) / numbers.length;
    }

    loadUserPreferences() {
        // Load from localStorage or return defaults
        const saved = localStorage.getItem('userPreferences');
        return saved ? JSON.parse(saved) : {
            dietary: ['healthy'],
            priceRange: 'standard',
            favorites: [],
            dislikes: []
        };
    }

    loadOrderHistory() {
        // Load from localStorage or return empty array
        const saved = localStorage.getItem('orderHistory');
        return saved ? JSON.parse(saved) : [];
    }

    saveUserPreferences(preferences) {
        this.userPreferences = { ...this.userPreferences, ...preferences };
        localStorage.setItem('userPreferences', JSON.stringify(this.userPreferences));
    }

    updateOrderHistory(order) {
        this.orderHistory.push({
            ...order,
            timestamp: new Date().toISOString()
        });
        
        // Keep only last 50 orders
        if (this.orderHistory.length > 50) {
            this.orderHistory = this.orderHistory.slice(-50);
        }
        
        localStorage.setItem('orderHistory', JSON.stringify(this.orderHistory));
    }

    rankAndOptimizeBundles(bundles) {
        return bundles
            .filter(bundle => bundle !== null)
            .sort((a, b) => {
                // Primary sort: compatibility score
                if (Math.abs(a.compatibility - b.compatibility) > 0.1) {
                    return b.compatibility - a.compatibility;
                }
                // Secondary sort: value (discount)
                return b.discount - a.discount;
            })
            .map((bundle, index) => ({
                ...bundle,
                rank: index + 1,
                confidence: Math.min(bundle.compatibility * 100, 95)
            }));
    }
}

// Initialize the bundle suggestion engine
const bundleEngine = new BundleSuggestionEngine();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BundleSuggestionEngine;
}