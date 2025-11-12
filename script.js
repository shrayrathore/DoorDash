// Restaurant data
const restaurants = [
    {
        id: 1,
        name: "Joe's Pizza",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop",
        rating: 4.8,
        deliveryTime: "25-35",
        cuisine: "Pizza, Italian",
        deliveryFee: "$0",
        isFreeDash: true
    },
    {
        id: 2,
        name: "The Burger Joint",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
        rating: 4.6,
        deliveryTime: "20-30",
        cuisine: "Burgers, American",
        deliveryFee: "$2.99",
        isFreeDash: false
    },
    {
        id: 3,
        name: "Sushi Palace",
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
        rating: 4.9,
        deliveryTime: "30-40",
        cuisine: "Japanese, Sushi",
        deliveryFee: "$0",
        isFreeDash: true
    },
    {
        id: 4,
        name: "Taco Express",
        image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop",
        rating: 4.7,
        deliveryTime: "15-25",
        cuisine: "Mexican, Tacos",
        deliveryFee: "$1.99",
        isFreeDash: false
    },
    {
        id: 5,
        name: "Dragon Wok",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop",
        rating: 4.5,
        deliveryTime: "25-35",
        cuisine: "Chinese, Asian",
        deliveryFee: "$0",
        isFreeDash: true
    },
    {
        id: 6,
        name: "Pasta House",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop",
        rating: 4.8,
        deliveryTime: "30-40",
        cuisine: "Italian, Pasta",
        deliveryFee: "$2.99",
        isFreeDash: false
    },
    {
        id: 7,
        name: "BBQ Nation",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop",
        rating: 4.6,
        deliveryTime: "35-45",
        cuisine: "BBQ, American",
        deliveryFee: "$0",
        isFreeDash: true
    },
    {
        id: 8,
        name: "Green Bowl",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
        rating: 4.7,
        deliveryTime: "20-30",
        cuisine: "Healthy, Salads",
        deliveryFee: "$1.99",
        isFreeDash: false
    },
    {
        id: 9,
        name: "Noodle Bar",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop",
        rating: 4.6,
        deliveryTime: "25-35",
        cuisine: "Asian, Noodles",
        deliveryFee: "$0",
        isFreeDash: true
    },
    {
        id: 10,
        name: "Sandwich Co.",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop",
        rating: 4.5,
        deliveryTime: "15-25",
        cuisine: "Sandwiches, Deli",
        deliveryFee: "$2.99",
        isFreeDash: false
    },
    {
        id: 11,
        name: "Thai Kitchen",
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400&h=300&fit=crop",
        rating: 4.8,
        deliveryTime: "30-40",
        cuisine: "Thai, Asian",
        deliveryFee: "$0",
        isFreeDash: true
    },
    {
        id: 12,
        name: "Breakfast Cafe",
        image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=400&h=300&fit=crop",
        rating: 4.7,
        deliveryTime: "20-30",
        cuisine: "Breakfast, Brunch",
        deliveryFee: "$1.99",
        isFreeDash: false
    }
];

// Function to create restaurant card HTML
function createRestaurantCard(restaurant) {
    return `
        <div class="restaurant-card" data-id="${restaurant.id}">
            <img src="${restaurant.image}" alt="${restaurant.name}" class="restaurant-image">
            <div class="restaurant-info">
                <div class="restaurant-header">
                    <div class="restaurant-name">${restaurant.name}</div>
                    <div class="restaurant-rating">
                        <span class="star-icon">★</span>
                        <span>${restaurant.rating}</span>
                    </div>
                </div>
                <div class="restaurant-meta">
                    <span>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M8 0a8 8 0 100 16A8 8 0 008 0zm1 12H7V7h2v5zm0-6H7V4h2v2z"/>
                        </svg>
                        ${restaurant.deliveryTime} min
                    </span>
                    <span>•</span>
                    <span>${restaurant.deliveryFee} delivery</span>
                </div>
                ${restaurant.isFreeDash ? '<span class="delivery-badge">Free delivery with DashPass</span>' : ''}
            </div>
        </div>
    `;
}

// Function to render restaurants
function renderRestaurants(restaurantsToRender = restaurants) {
    const grid = document.getElementById('restaurantGrid');
    if (!grid) return;
    
    grid.innerHTML = restaurantsToRender.map(restaurant => createRestaurantCard(restaurant)).join('');
    
    // Add click handlers to restaurant cards
    document.querySelectorAll('.restaurant-card').forEach(card => {
        card.addEventListener('click', function() {
            const id = this.dataset.id;
            const restaurant = restaurants.find(r => r.id == id);
            handleRestaurantClick(restaurant);
        });
    });
}

// Handle restaurant card click
function handleRestaurantClick(restaurant) {
    console.log('Opening restaurant:', restaurant.name);
    alert(`Opening ${restaurant.name}...\n\nRating: ${restaurant.rating} ★\nDelivery: ${restaurant.deliveryTime} min\nCuisine: ${restaurant.cuisine}`);
}

// Category button handling
function setupCategoryButtons() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get category name
            const categoryName = this.querySelector('span:last-child').textContent;
            
            // Filter restaurants (simplified - in real app would filter by actual category)
            console.log('Filtering by category:', categoryName);
            
            // For demo, just re-render all restaurants
            renderRestaurants();
        });
    });
}

// Address search handling
function setupAddressSearch() {
    const addressInput = document.getElementById('addressInput');
    const findFoodBtn = document.querySelector('.btn-find-food');
    
    if (findFoodBtn) {
        findFoodBtn.addEventListener('click', function() {
            const address = addressInput.value.trim();
            
            if (address) {
                console.log('Searching for restaurants near:', address);
                alert(`Finding restaurants near:\n${address}`);
                
                // Scroll to restaurants section
                document.querySelector('.featured').scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            } else {
                alert('Please enter a delivery address');
                addressInput.focus();
            }
        });
    }
    
    // Handle enter key in address input
    if (addressInput) {
        addressInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                findFoodBtn.click();
            }
        });
        
        // Add focus/blur effects
        addressInput.addEventListener('focus', function() {
            this.parentElement.style.borderColor = '#191919';
        });
        
        addressInput.addEventListener('blur', function() {
            this.parentElement.style.borderColor = '#E8E8E8';
        });
    }
}

// Smooth scroll for all anchor links
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Add scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe restaurant cards
    setTimeout(() => {
        document.querySelectorAll('.restaurant-card').forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = `opacity 0.4s ease ${index * 0.05}s, transform 0.4s ease ${index * 0.05}s`;
            observer.observe(card);
        });
    }, 100);
}

// Handle category scroll on mobile
function setupCategoryScroll() {
    const categoryScroll = document.querySelector('.category-scroll');
    if (!categoryScroll) return;
    
    let isDown = false;
    let startX;
    let scrollLeft;
    
    categoryScroll.addEventListener('mousedown', (e) => {
        isDown = true;
        categoryScroll.style.cursor = 'grabbing';
        startX = e.pageX - categoryScroll.offsetLeft;
        scrollLeft = categoryScroll.scrollLeft;
    });
    
    categoryScroll.addEventListener('mouseleave', () => {
        isDown = false;
        categoryScroll.style.cursor = 'grab';
    });
    
    categoryScroll.addEventListener('mouseup', () => {
        isDown = false;
        categoryScroll.style.cursor = 'grab';
    });
    
    categoryScroll.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - categoryScroll.offsetLeft;
        const walk = (x - startX) * 2;
        categoryScroll.scrollLeft = scrollLeft - walk;
    });
}

// Sticky header effect
function setupStickyHeader() {
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > lastScroll && currentScroll > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });
    
    header.style.transition = 'transform 0.3s ease';
}

// Initialize app
function init() {
    console.log('Initializing DoorDash app...');
    
    // Render restaurants
    renderRestaurants();
    
    // Setup event handlers
    setupCategoryButtons();
    setupAddressSearch();
    setupSmoothScroll();
    setupCategoryScroll();
    setupStickyHeader();
    
    // Setup animations after content loads
    setTimeout(setupScrollAnimations, 200);
    
    console.log('App initialized successfully');
}

// Run when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Export for potential use in other modules
window.DoorDashApp = {
    restaurants,
    renderRestaurants,
    handleRestaurantClick
};