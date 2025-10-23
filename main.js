// Pizza Website Main JavaScript
// Handles all interactive functionality, animations, and effects

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeNavigation();
    initializeOrderTracker();
    initializePizzaCustomizer();
    initializeScrollEffects();
});

// Animation Initialization
function initializeAnimations() {
    // Hero text typewriter effect
    if (document.querySelector('.hero-headline')) {
        const typed = new Typed('.hero-headline', {
            strings: ['Delicious<br>Delicious'],
            typeSpeed: 100,
            startDelay: 500,
            showCursor: false,
            onComplete: function() {
                // Animate subheading after main text
                anime({
                    targets: '.hero-subheading',
                    opacity: [0, 1],
                    translateY: [20, 0],
                    duration: 800,
                    easing: 'easeOutQuart'
                });
            }
        });
    }

    // Button hover animations
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.05,
                duration: 200,
                easing: 'easeOutQuart'
            });
        });

        button.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                duration: 200,
                easing: 'easeOutQuart'
            });
        });
    });

    // Pizza card hover effects
    const pizzaCards = document.querySelectorAll('.pizza-card');
    pizzaCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            anime({
                targets: this.querySelector('.pizza-image'),
                scale: 1.1,
                duration: 300,
                easing: 'easeOutQuart'
            });
            
            anime({
                targets: this.querySelector('.pizza-info'),
                translateY: [-10, 0],
                opacity: [0.8, 1],
                duration: 300,
                easing: 'easeOutQuart'
            });
        });

        card.addEventListener('mouseleave', function() {
            anime({
                targets: this.querySelector('.pizza-image'),
                scale: 1,
                duration: 300,
                easing: 'easeOutQuart'
            });
        });
    });
}

// Navigation functionality
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Highlight current page
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
        
        // Add click animation
        link.addEventListener('click', function(e) {
            anime({
                targets: this,
                scale: [1, 0.95, 1],
                duration: 200,
                easing: 'easeOutQuart'
            });
        });
    });
}

// Order Tracker functionality
function initializeOrderTracker() {
    const tracker = document.getElementById('order-tracker');
    if (!tracker) return;

    const orderStages = [
        { name: 'Order Received', icon: '📋', time: 2 },
        { name: 'Preparing', icon: '👨‍🍳', time: 5 },
        { name: 'Baking', icon: '🔥', time: 8 },
        { name: 'Quality Check', icon: '✅', time: 2 },
        { name: 'Out for Delivery', icon: '🚚', time: 15 }
    ];

    let currentStage = 0;
    
    function updateOrderTracker() {
        const progressBar = tracker.querySelector('.progress-bar');
        const stageElements = tracker.querySelectorAll('.stage');
        
        // Update progress bar
        const progress = (currentStage / (orderStages.length - 1)) * 100;
        anime({
            targets: progressBar,
            width: `${progress}%`,
            duration: 1000,
            easing: 'easeOutQuart'
        });

        // Update stage indicators
        stageElements.forEach((stage, index) => {
            if (index <= currentStage) {
                stage.classList.add('completed');
                anime({
                    targets: stage.querySelector('.stage-icon'),
                    scale: [1, 1.2, 1],
                    duration: 500,
                    delay: index * 100,
                    easing: 'easeOutQuart'
                });
            }
        });

        // Move to next stage
        if (currentStage < orderStages.length - 1) {
            setTimeout(() => {
                currentStage++;
                updateOrderTracker();
            }, orderStages[currentStage].time * 1000);
        }
    }

    // Start order tracking simulation
    updateOrderTracker();
}

// Pizza Customizer functionality
function initializePizzaCustomizer() {
    const customizer = document.getElementById('pizza-customizer');
    if (!customizer) return;

    const pizzaData = {
        bases: [
            { name: 'Margherita', price: 12.99, image: 'resources/neapolitan-pizza.jpg' },
            { name: 'Pepperoni', price: 14.99, image: 'resources/melty-pizza.jpg' },
            { name: 'Quattro Stagioni', price: 16.99, image: 'resources/quattro-stagioni.jpg' }
        ],
        toppings: {
            cheese: [
                { name: 'Extra Mozzarella', price: 2.50 },
                { name: 'Parmesan', price: 1.50 },
                { name: 'Gorgonzola', price: 2.00 }
            ],
            meats: [
                { name: 'Pepperoni', price: 3.00 },
                { name: 'Italian Sausage', price: 3.50 },
                { name: 'Prosciutto', price: 4.00 }
            ],
            vegetables: [
                { name: 'Mushrooms', price: 2.00 },
                { name: 'Bell Peppers', price: 1.50 },
                { name: 'Olives', price: 1.50 }
            ]
        }
    };

    let currentPizza = {
        base: pizzaData.bases[0],
        toppings: [],
        quantity: 1
    };

    function updatePizzaDisplay() {
        const pizzaImage = customizer.querySelector('.pizza-canvas');
        const priceDisplay = customizer.querySelector('.price-display');
        
        // Update pizza image
        if (pizzaImage) {
            anime({
                targets: pizzaImage,
                opacity: [0.7, 1],
                scale: [0.95, 1],
                duration: 300,
                easing: 'easeOutQuart'
            });
        }

        // Calculate and update price
        const toppingsPrice = currentPizza.toppings.reduce((sum, topping) => sum + topping.price, 0);
        const totalPrice = (currentPizza.base.price + toppingsPrice) * currentPizza.quantity;
        
        if (priceDisplay) {
            priceDisplay.textContent = `$${totalPrice.toFixed(2)}`;
            anime({
                targets: priceDisplay,
                scale: [1, 1.1, 1],
                duration: 400,
                easing: 'easeOutQuart'
            });
        }
    }

    // Base pizza selection
    const baseButtons = customizer.querySelectorAll('.base-option');
    baseButtons.forEach(button => {
        button.addEventListener('click', function() {
            const baseIndex = parseInt(this.dataset.base);
            currentPizza.base = pizzaData.bases[baseIndex];
            
            // Update UI
            baseButtons.forEach(btn => btn.classList.remove('selected'));
            this.classList.add('selected');
            
            updatePizzaDisplay();
        });
    });

    // Topping selection
    const toppingButtons = customizer.querySelectorAll('.topping-option');
    toppingButtons.forEach(button => {
        button.addEventListener('click', function() {
            const toppingData = JSON.parse(this.dataset.topping);
            const isSelected = this.classList.contains('selected');
            
            if (isSelected) {
                // Remove topping
                currentPizza.toppings = currentPizza.toppings.filter(t => t.name !== toppingData.name);
                this.classList.remove('selected');
            } else {
                // Add topping
                currentPizza.toppings.push(toppingData);
                this.classList.add('selected');
            }
            
            updatePizzaDisplay();
        });
    });

    // Add to cart functionality
    const addToCartButton = customizer.querySelector('.add-to-cart');
    if (addToCartButton) {
        addToCartButton.addEventListener('click', function() {
            // Show success animation
            anime({
                targets: this,
                scale: [1, 0.9, 1],
                backgroundColor: ['#d32f2f', '#4caf50', '#d32f2f'],
                duration: 600,
                easing: 'easeOutQuart'
            });

            // Show notification
            showNotification('Pizza added to cart!', 'success');
        });
    }
}

// Scroll effects
function initializeScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Fade in animation
                anime({
                    targets: element,
                    opacity: [0, 1],
                    translateY: [30, 0],
                    duration: 800,
                    easing: 'easeOutQuart'
                });
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);

    // Observe elements that should animate on scroll
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(element => {
        element.style.opacity = '0';
        observer.observe(element);
    });
}

// Utility functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    anime({
        targets: notification,
        translateX: [300, 0],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuart'
    });
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        anime({
            targets: notification,
            translateX: [0, 300],
            opacity: [1, 0],
            duration: 300,
            easing: 'easeOutQuart',
            complete: () => notification.remove()
        });
    }, 3000);
}

// Particle effect for hero section (using p5.js)
function setupParticles() {
    if (typeof p5 === 'undefined') return;
    
    new p5((p) => {
        let particles = [];
        
        p.setup = function() {
            const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
            canvas.parent('hero-particles');
            canvas.style('position', 'absolute');
            canvas.style('top', '0');
            canvas.style('left', '0');
            canvas.style('z-index', '1');
            canvas.style('pointer-events', 'none');
            
            // Create particles
            for (let i = 0; i < 50; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    size: p.random(2, 6),
                    speedX: p.random(-0.5, 0.5),
                    speedY: p.random(-0.5, 0.5),
                    opacity: p.random(0.1, 0.3)
                });
            }
        };
        
        p.draw = function() {
            p.clear();
            
            particles.forEach(particle => {
                p.fill(255, 255, 255, particle.opacity * 255);
                p.noStroke();
                p.ellipse(particle.x, particle.y, particle.size);
                
                // Move particles
                particle.x += particle.speedX;
                particle.y += particle.speedY;
                
                // Wrap around screen
                if (particle.x < 0) particle.x = p.width;
                if (particle.x > p.width) particle.x = 0;
                if (particle.y < 0) particle.y = p.height;
                if (particle.y > p.height) particle.y = 0;
            });
        };
        
        p.windowResized = function() {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
    });
}

// Initialize particles if p5.js is available
if (document.getElementById('hero-particles')) {
    setupParticles();
}