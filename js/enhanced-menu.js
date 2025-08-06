// Enhanced Menu JavaScript - Integration with Bundle Suggestions and Dynamic Menu
$(document).ready(function() {
    // Initialize the enhanced menu system
    const enhancedMenu = new EnhancedMenuManager();
    enhancedMenu.initialize();
});

class EnhancedMenuManager {
    constructor() {
        this.cart = this.loadCart();
        this.currentBundles = [];
        this.currentFilters = {
            category: 'all',
            search: '',
            dietary: []
        };
        this.userBudget = 'standard';
    }

    initialize() {
        this.setupEventListeners();
        this.loadUserPreferences();
        this.generateBundleSuggestions();
        this.loadDynamicMenuSections();
        this.renderFullMenu();
        this.setupPromotionalBanners();
        this.updateCartDisplay();
        
        // Auto-refresh dynamic content every 5 minutes
        setInterval(() => {
            this.refreshDynamicContent();
        }, 300000);
    }

    setupEventListeners() {
        // User preference changes
        $(document).on('click', '.preference-option', (e) => {
            this.handlePreferenceChange(e);
        });

        // Bundle actions
        $(document).on('click', '.btn-bundle-add', (e) => {
            this.addBundleToCart(e);
        });

        $(document).on('click', '.btn-bundle-customize', (e) => {
            this.openBundleCustomization(e);
        });

        // Menu item actions
        $(document).on('click', '.btn-add-to-cart', (e) => {
            this.addItemToCart(e);
        });

        // Category filters
        $(document).on('click', '.category-tab', (e) => {
            this.handleCategoryFilter(e);
        });

        // Search functionality
        $('#search-form').on('submit', (e) => {
            e.preventDefault();
            this.handleSearch();
        });

        // Modal controls
        $(document).on('click', '.close', () => {
            this.closeModal();
        });

        // Cart toggle (enhanced)
        $("#shopping-cart").on("click", () => {
            $("#cart-content").toggle("blind", "", 500);
        });
    }

    loadUserPreferences() {
        const preferences = bundleEngine.userPreferences;
        
        // Update dietary preferences UI
        preferences.dietary.forEach(pref => {
            $(`.preference-option[data-pref="${pref}"]`).addClass('active');
        });

        // Update budget preference UI
        $(`.preference-option[data-budget="${preferences.priceRange}"]`).addClass('active');
        this.userBudget = preferences.priceRange;
    }

    handlePreferenceChange(e) {
        const $option = $(e.target);
        const isDietary = $option.data('pref');
        const isBudget = $option.data('budget');

        if (isDietary) {
            $option.toggleClass('active');
            const activeDietary = $('.preference-option[data-pref].active').map(function() {
                return $(this).data('pref');
            }).get();
            
            bundleEngine.saveUserPreferences({ dietary: activeDietary });
        }

        if (isBudget) {
            $('.preference-option[data-budget]').removeClass('active');
            $option.addClass('active');
            this.userBudget = isBudget;
            bundleEngine.saveUserPreferences({ priceRange: isBudget });
        }

        // Regenerate suggestions with new preferences
        this.generateBundleSuggestions();
    }

    generateBundleSuggestions() {
        $('#bundle-loading').show();
        $('#bundle-grid').hide();

        setTimeout(() => {
            const suggestions = bundleEngine.generateBundleSuggestions(null, this.userBudget);
            this.currentBundles = suggestions;
            this.renderBundleSuggestions(suggestions);
            
            $('#bundle-loading').hide();
            $('#bundle-grid').show().addClass('fade-in');
        }, 1000); // Simulate loading time
    }

    renderBundleSuggestions(bundles) {
        const $grid = $('#bundle-grid');
        $grid.empty();

        bundles.forEach((bundle, index) => {
            const bundleHtml = this.createBundleCard(bundle, index);
            $grid.append(bundleHtml);
        });
    }

    createBundleCard(bundle, index) {
        const badgeClass = index === 0 ? 'featured' : (index === 1 ? 'promoted' : '');
        const badgeText = index === 0 ? 'BEST MATCH' : (index === 1 ? 'GREAT VALUE' : `${bundle.confidence}% MATCH`);
        
        return `
            <div class="bundle-card ${badgeClass} fade-in" data-bundle-id="${bundle.id}">
                <div class="bundle-header">
                    <div class="bundle-title">Perfect Meal Combo #${index + 1}</div>
                    <div class="bundle-description">${bundle.description}</div>
                    <div class="bundle-badge">${badgeText}</div>
                </div>
                <div class="bundle-content">
                    <div class="bundle-items">
                        <div class="bundle-item">
                            <img src="${bundle.entree.image}" alt="${bundle.entree.name}" 
                                 onerror="this.src='img/food/default.jpg'">
                            <div class="bundle-item-name">${bundle.entree.name}</div>
                            <div class="bundle-item-price">$${bundle.entree.price}</div>
                        </div>
                        <div class="bundle-item">
                            <img src="${bundle.drink.image}" alt="${bundle.drink.name}"
                                 onerror="this.src='img/drinks/default.jpg'">
                            <div class="bundle-item-name">${bundle.drink.name}</div>
                            <div class="bundle-item-price">$${bundle.drink.price}</div>
                        </div>
                        <div class="bundle-item">
                            <img src="${bundle.dessert.image}" alt="${bundle.dessert.name}"
                                 onerror="this.src='img/desserts/default.jpg'">
                            <div class="bundle-item-name">${bundle.dessert.name}</div>
                            <div class="bundle-item-price">$${bundle.dessert.price}</div>
                        </div>
                    </div>
                    
                    <div class="bundle-pricing">
                        <div class="bundle-price-row">
                            <span>Original Price:</span>
                            <span class="original-price">$${bundle.originalPrice.toFixed(2)}</span>
                        </div>
                        <div class="bundle-price-row">
                            <span>Bundle Discount:</span>
                            <span class="discount-amount">-$${(bundle.originalPrice - bundle.finalPrice).toFixed(2)}</span>
                        </div>
                        <div class="bundle-price-row">
                            <span>Final Price:</span>
                            <span class="final-price">$${bundle.finalPrice.toFixed(2)}</span>
                        </div>
                    </div>

                    <div class="bundle-tags">
                        ${bundle.tags.map(tag => `<span class="bundle-tag">${tag}</span>`).join('')}
                    </div>

                    <div class="bundle-compatibility">
                        <div class="compatibility-score">
                            <span>Compatibility:</span>
                            <div class="compatibility-bar">
                                <div class="compatibility-fill" style="width: ${bundle.compatibility * 100}%"></div>
                            </div>
                        </div>
                        <span>${Math.round(bundle.compatibility * 100)}%</span>
                    </div>

                    <div class="bundle-actions">
                        <button class="btn-bundle-add" data-bundle-id="${bundle.id}">
                            <i class="fa fa-cart-plus"></i> Add Bundle ($${bundle.finalPrice.toFixed(2)})
                        </button>
                        <button class="btn-bundle-customize" data-bundle-id="${bundle.id}">
                            <i class="fa fa-cog"></i> Customize
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    addBundleToCart(e) {
        const bundleId = $(e.target).data('bundle-id');
        const bundle = this.currentBundles.find(b => b.id === bundleId);
        
        if (bundle) {
            // Add each item from the bundle to cart
            this.addToCart({
                id: `bundle_${bundleId}`,
                name: `Bundle: ${bundle.entree.name} + ${bundle.drink.name} + ${bundle.dessert.name}`,
                price: bundle.finalPrice,
                image: bundle.entree.image,
                type: 'bundle',
                items: [bundle.entree, bundle.drink, bundle.dessert],
                originalPrice: bundle.originalPrice,
                discount: bundle.discount
            });

            // Show success animation
            $(e.target).html('<i class="fa fa-check"></i> Added!').prop('disabled', true);
            setTimeout(() => {
                $(e.target).html('<i class="fa fa-cart-plus"></i> Add Bundle').prop('disabled', false);
            }, 2000);

            // Track bundle selection for future recommendations
            bundleEngine.updateOrderHistory({
                items: [bundle.entree, bundle.drink, bundle.dessert],
                bundleId: bundleId,
                type: 'bundle'
            });
        }
    }

    openBundleCustomization(e) {
        const bundleId = $(e.target).data('bundle-id');
        const bundle = this.currentBundles.find(b => b.id === bundleId);
        
        if (bundle) {
            this.showCustomizationModal(bundle);
        }
    }

    showCustomizationModal(bundle) {
        const modalContent = `
            <h4>Customize Your Bundle</h4>
            <div class="customization-sections">
                <div class="customization-section">
                    <h5>Choose Your Entree:</h5>
                    <div class="item-options">
                        ${this.renderItemOptions(menuData.entrees, bundle.entree.id, 'entree')}
                    </div>
                </div>
                <div class="customization-section">
                    <h5>Choose Your Drink:</h5>
                    <div class="item-options">
                        ${this.renderItemOptions(menuData.drinks, bundle.drink.id, 'drink')}
                    </div>
                </div>
                <div class="customization-section">
                    <h5>Choose Your Dessert:</h5>
                    <div class="item-options">
                        ${this.renderItemOptions(menuData.desserts, bundle.dessert.id, 'dessert')}
                    </div>
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn-primary" onclick="enhancedMenu.saveCustomBundle()">Save Custom Bundle</button>
                <button class="btn-secondary" onclick="enhancedMenu.closeModal()">Cancel</button>
            </div>
        `;
        
        $('#modal-body').html(modalContent);
        $('#bundle-modal').show();
    }

    renderItemOptions(items, selectedId, type) {
        return items.map(item => `
            <div class="item-option ${item.id === selectedId ? 'selected' : ''}" 
                 data-item-id="${item.id}" data-type="${type}">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='img/food/default.jpg'">
                <div class="item-info">
                    <div class="item-name">${item.name}</div>
                    <div class="item-price">$${item.price}</div>
                </div>
            </div>
        `).join('');
    }

    loadDynamicMenuSections() {
        const optimization = bundleEngine.optimizeMenuVisibility();
        
        this.renderPromotedItems(optimization.promoted);
        this.renderFeaturedItems(optimization.featured);
    }

    renderPromotedItems(items) {
        const $container = $('#promoted-items');
        $container.empty();

        items.forEach((item, index) => {
            const itemHtml = this.createPromotedItemCard(item, 'promoted');
            $container.append(itemHtml);
        });
    }

    renderFeaturedItems(items) {
        const $container = $('#featured-items');
        $container.empty();

        items.forEach((item, index) => {
            const itemHtml = this.createPromotedItemCard(item, 'featured');
            $container.append(itemHtml);
        });
    }

    createPromotedItemCard(item, type) {
        const badgeClass = type === 'featured' ? 'featured-badge' : 'promoted-badge';
        const badgeText = type === 'featured' ? 'FEATURED' : 'TRENDING';
        
        return `
            <div class="promoted-item fade-in">
                <div class="${badgeClass} promoted-badge">${badgeText}</div>
                <div class="food-menu-img">
                    <img src="${item.image}" alt="${item.name}" class="img-responsive img-curve"
                         onerror="this.src='img/food/default.jpg'">
                </div>
                <div class="food-menu-desc">
                    <h4>${item.name}</h4>
                    <p class="food-price">$${item.price}</p>
                    <p class="food-details">${item.description}</p>
                    <div class="item-tags">
                        ${item.tags.map(tag => `<span class="item-tag">${tag}</span>`).join('')}
                    </div>
                    <div class="item-actions">
                        <input type="number" value="1" min="1" class="quantity-input">
                        <button class="btn-primary btn-add-to-cart" data-item='${JSON.stringify(item)}'>
                            Add To Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    renderFullMenu() {
        const allItems = [...menuData.entrees, ...menuData.drinks, ...menuData.desserts];
        this.renderMenuItems(allItems);
    }

    renderMenuItems(items) {
        const $container = $('#menu-items');
        $container.empty();

        items.forEach(item => {
            const itemHtml = this.createMenuItemCard(item);
            $container.append(itemHtml);
        });
    }

    createMenuItemCard(item) {
        return `
            <div class="food-menu-box fade-in" data-category="${item.category?.toLowerCase()}">
                <form action="">
                    <div class="food-menu-img">
                        <img src="${item.image}" alt="${item.name}" class="img-responsive img-curve"
                             onerror="this.src='img/food/default.jpg'">
                    </div>
                    <div class="food-menu-desc">
                        <h4>${item.name}</h4>
                        <p class="food-price">$${item.price}</p>
                        <p class="food-details">${item.description}</p>
                        <div class="item-meta">
                            <span class="calories">${item.calories} cal</span>
                            <span class="prep-time">${item.preparationTime} min</span>
                        </div>
                        <div class="item-tags">
                            ${item.tags.map(tag => `<span class="item-tag">${tag}</span>`).join('')}
                        </div>
                        <input type="number" value="1" min="1" class="quantity-input">
                        <button type="button" class="btn-primary btn-add-to-cart" data-item='${JSON.stringify(item)}'>
                            Add To Cart
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    addItemToCart(e) {
        e.preventDefault();
        const item = JSON.parse($(e.target).data('item'));
        const quantity = parseInt($(e.target).siblings('.quantity-input').val()) || 1;
        
        for (let i = 0; i < quantity; i++) {
            this.addToCart(item);
        }

        // Visual feedback
        $(e.target).html('<i class="fa fa-check"></i> Added!').prop('disabled', true);
        setTimeout(() => {
            $(e.target).html('Add To Cart').prop('disabled', false);
        }, 1500);
    }

    addToCart(item) {
        this.cart.push({
            ...item,
            cartId: Date.now() + Math.random(),
            quantity: 1,
            timestamp: new Date().toISOString()
        });
        
        this.saveCart();
        this.updateCartDisplay();
    }

    updateCartDisplay() {
        const cartCount = this.cart.length;
        $('#cart-count').text(cartCount);
        
        const $cartItems = $('#cart-items');
        $cartItems.empty();
        
        if (this.cart.length === 0) {
            $cartItems.html('<p class="text-center">Your cart is empty</p>');
            return;
        }

        let total = 0;
        const cartTable = $('<table class="cart-table" border="0">');
        cartTable.append(`
            <tr>
                <th>Food</th>
                <th>Name</th>
                <th>Price</th>
                <th>Action</th>
            </tr>
        `);

        this.cart.forEach(item => {
            total += item.price;
            cartTable.append(`
                <tr data-cart-id="${item.cartId}">
                    <td><img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover;"></td>
                    <td>${item.name}</td>
                    <td>$${item.price.toFixed(2)}</td>
                    <td><a href="#" class="btn-delete" data-cart-id="${item.cartId}">&times;</a></td>
                </tr>
            `);
        });

        cartTable.append(`
            <tr>
                <th colspan="2">Total</th>
                <th>$${total.toFixed(2)}</th>
                <th></th>
            </tr>
        `);

        $cartItems.append(cartTable);
    }

    setupPromotionalBanners() {
        const hour = new Date().getHours();
        let bannerContent = '';

        if (hour >= 11 && hour <= 14) {
            bannerContent = `
                <div class="promotional-banner">
                    <div class="banner-content">
                        <div class="banner-title">🍽️ Lunch Special</div>
                        <div class="banner-subtitle">Get 15% off on all lunch bundles until 2 PM!</div>
                    </div>
                </div>
            `;
        } else if (hour >= 17 && hour <= 20) {
            bannerContent = `
                <div class="promotional-banner">
                    <div class="banner-content">
                        <div class="banner-title">🌙 Dinner Delights</div>
                        <div class="banner-subtitle">Premium dinner bundles with complimentary dessert!</div>
                    </div>
                </div>
            `;
        }

        $('#promotional-section').html(bannerContent);
    }

    handleCategoryFilter(e) {
        const category = $(e.target).data('category');
        $('.category-tab').removeClass('active');
        $(e.target).addClass('active');
        
        this.currentFilters.category = category;
        this.applyFilters();
    }

    handleSearch() {
        const searchTerm = $('#search-input').val().toLowerCase();
        this.currentFilters.search = searchTerm;
        this.applyFilters();
    }

    applyFilters() {
        const { category, search } = this.currentFilters;
        
        $('.food-menu-box').each(function() {
            const $item = $(this);
            const itemCategory = $item.data('category');
            const itemName = $item.find('h4').text().toLowerCase();
            const itemDescription = $item.find('.food-details').text().toLowerCase();
            
            let showItem = true;
            
            // Category filter
            if (category !== 'all' && itemCategory !== category) {
                showItem = false;
            }
            
            // Search filter
            if (search && !itemName.includes(search) && !itemDescription.includes(search)) {
                showItem = false;
            }
            
            $item.toggle(showItem);
        });
    }

    refreshDynamicContent() {
        console.log('Refreshing dynamic content...');
        this.loadDynamicMenuSections();
        this.setupPromotionalBanners();
    }

    closeModal() {
        $('#bundle-modal').hide();
    }

    saveCart() {
        localStorage.setItem('restaurantCart', JSON.stringify(this.cart));
    }

    loadCart() {
        const saved = localStorage.getItem('restaurantCart');
        return saved ? JSON.parse(saved) : [];
    }
}

// Enhanced cart functionality
$(document).on('click', '.btn-delete', function(e) {
    e.preventDefault();
    const cartId = $(this).data('cart-id');
    
    // Remove from cart array
    if (window.enhancedMenu) {
        window.enhancedMenu.cart = window.enhancedMenu.cart.filter(item => item.cartId !== cartId);
        window.enhancedMenu.saveCart();
        window.enhancedMenu.updateCartDisplay();
    }
});

// Make enhancedMenu globally accessible for modal actions
window.enhancedMenu = null;
$(document).ready(function() {
    window.enhancedMenu = new EnhancedMenuManager();
    window.enhancedMenu.initialize();
});

// Additional CSS for enhanced features
const additionalStyles = `
    <style>
        .category-tabs {
            display: flex;
            justify-content: center;
            margin: 20px 0;
            gap: 10px;
        }
        
        .category-tab {
            background: #f8f9fa;
            border: 2px solid #dee2e6;
            color: #495057;
            padding: 10px 20px;
            border-radius: 25px;
            cursor: pointer;
            transition: all 0.3s ease;
            font-weight: bold;
        }
        
        .category-tab.active,
        .category-tab:hover {
            background: rgb(226, 74, 74);
            border-color: rgb(226, 74, 74);
            color: white;
        }
        
        .item-meta {
            display: flex;
            gap: 15px;
            margin: 8px 0;
            font-size: 12px;
            color: #666;
        }
        
        .item-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 5px;
            margin: 10px 0;
        }
        
        .item-tag {
            background: rgba(226, 74, 74, 0.1);
            color: rgb(226, 74, 74);
            padding: 2px 6px;
            border-radius: 8px;
            font-size: 10px;
            font-weight: bold;
        }
        
        .quantity-input {
            width: 60px;
            padding: 5px;
            border: 1px solid #ddd;
            border-radius: 4px;
            margin-right: 10px;
        }
        
        .modal {
            position: fixed;
            z-index: 1000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0,0,0,0.5);
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .modal-content {
            background: white;
            padding: 20px;
            border-radius: 10px;
            max-width: 600px;
            max-height: 80vh;
            overflow-y: auto;
            position: relative;
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 1px solid #eee;
        }
        
        .close {
            font-size: 24px;
            cursor: pointer;
            color: #999;
        }
        
        .close:hover {
            color: #333;
        }
    </style>
`;

$('head').append(additionalStyles);