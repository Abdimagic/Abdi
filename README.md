<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>About Us - Delicious Delicious Pizza</title>
    
    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Inter:wght@300;400;500;600&family=Dancing+Script:wght@400;700&display=swap" rel="stylesheet">
    
    <!-- Core Libraries -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/typed.js/2.0.12/typed.min.js"></script>
    <script src="https://unpkg.com/splitting@1.0.6/dist/splitting.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/echarts/5.4.3/echarts.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@splidejs/splide@4.1.4/dist/js/splide.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.7.0/p5.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/pixi.js/7.3.2/pixi.min.js"></script>
    
    <!-- Splitting CSS -->
    <link rel="stylesheet" href="https://unpkg.com/splitting@1.0.6/dist/splitting.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@splidejs/splide@4.1.4/dist/css/splide.min.css">
    
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    
    <style>
        :root {
            --primary-red: #d32f2f;
            --dark-charcoal: #1a1a1a;
            --rich-black: #000000;
            --light-gray: #f5f5f5;
            --wood-dark: #3e2723;
            --wood-medium: #5d4037;
        }
        
        body {
            font-family: 'Inter', sans-serif;
            background-color: var(--dark-charcoal);
            color: white;
            overflow-x: hidden;
        }
        
        .font-display {
            font-family: 'Playfair Display', serif;
        }
        
        .font-script {
            font-family: 'Dancing Script', cursive;
        }
        
        .nav-bar {
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(10px);
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .nav-link {
            transition: all 0.3s ease;
            position: relative;
        }
        
        .nav-link:hover {
            color: var(--primary-red);
        }
        
        .nav-link.active::after {
            content: '';
            position: absolute;
            bottom: -2px;
            left: 0;
            width: 100%;
            height: 2px;
            background-color: var(--primary-red);
        }
        
        .hero-section {
            height: 60vh;
            background-image: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url('resources/restaurant-interior.jpg');
            background-size: cover;
            background-position: center;
            background-attachment: fixed;
        }
        
        .team-card {
            background: linear-gradient(145deg, #2a2a2a, #1a1a1a);
            border-radius: 16px;
            overflow: hidden;
            transition: all 0.3s ease;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .team-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            border-color: var(--primary-red);
        }
        
        .team-image {
            width: 100%;
            height: 250px;
            object-fit: cover;
            transition: transform 0.3s ease;
        }
        
        .team-card:hover .team-image {
            transform: scale(1.05);
        }
        
        .values-card {
            background: linear-gradient(145deg, #2a2a2a, #1a1a1a);
            border-radius: 16px;
            padding: 30px;
            text-align: center;
            border: 1px solid rgba(255, 255, 255, 0.1);
            transition: all 0.3s ease;
        }
        
        .values-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
            border-color: var(--primary-red);
        }
        
        .contact-info {
            background: linear-gradient(145deg, #2a2a2a, #1a1a1a);
            border-radius: 16px;
            padding: 30px;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .contact-item {
            display: flex;
            align-items: center;
            margin-bottom: 20px;
            padding: 15px;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 12px;
            transition: all 0.3s ease;
        }
        
        .contact-item:hover {
            background: rgba(211, 47, 47, 0.1);
            transform: translateX(5px);
        }
        
        .contact-icon {
            font-size: 24px;
            margin-right: 15px;
            width: 30px;
            text-align: center;
        }
        
        .map-container {
            background: linear-gradient(145deg, #2a2a2a, #1a1a1a);
            border-radius: 16px;
            padding: 4px;
            border: 2px solid #d32f2f;
            overflow: hidden;
            box-shadow: 0 8px 25px rgba(211, 47, 47, 0.2);
        }
        
        .map-container iframe {
            border-radius: 12px;
        }
        
        @media (max-width: 768px) {
            .hero-section {
                height: 50vh;
            }
        }
    </style>
<base target="_blank">
</head>
<body>
    <!-- Navigation -->
    <nav class="nav-bar fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div class="max-w-7xl mx-auto flex items-center justify-between">
            <div class="font-script text-2xl font-bold text-white">
                🍕 Delicious
            </div>
            
            <div class="nav-links hidden md:flex items-center gap-8">
                <a href="index.html" class="nav-link text-white hover:text-red-400 transition-colors">Home</a>
                <a href="menu.html" class="nav-link text-white hover:text-red-400 transition-colors">Menu</a>
                <a href="services.html" class="nav-link text-white hover:text-red-400 transition-colors">Services</a>
                <a href="#blog" class="nav-link text-white hover:text-red-400 transition-colors">Blog</a>
                <a href="about.html" class="nav-link text-white hover:text-red-400 transition-colors">About</a>
                <a href="#contact" class="nav-link text-white hover:text-red-400 transition-colors">Contact</a>
            </div>
            
            <!-- Mobile Menu Button -->
            <button class="md:hidden text-white" onclick="toggleMobileMenu()">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
            </button>
        </div>
        
        <!-- Mobile Menu -->
        <div id="mobile-menu" class="hidden md:hidden mt-4 pb-4">
            <div class="flex flex-col gap-4">
                <a href="index.html" class="nav-link text-white hover:text-red-400 transition-colors">Home</a>
                <a href="menu.html" class="nav-link text-white hover:text-red-400 transition-colors">Menu</a>
                <a href="services.html" class="nav-link text-white hover:text-red-400 transition-colors">Services</a>
                <a href="#blog" class="nav-link text-white hover:text-red-400 transition-colors">Blog</a>
                <a href="about.html" class="nav-link text-white hover:text-red-400 transition-colors">About</a>
                <a href="#contact" class="nav-link text-white hover:text-red-400 transition-colors">Contact</a>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="hero-section flex items-center justify-center">
        <div class="text-center px-6">
            <h1 class="font-display text-5xl md:text-7xl font-bold mb-6 animate-on-scroll">
                Our Story
            </h1>
            <p class="text-xl text-gray-300 max-w-2xl mx-auto animate-on-scroll">
                Three generations of authentic Italian pizza making, bringing the taste of Naples to your table
            </p>
        </div>
    </section>

    <!-- Story Introduction -->
    <section class="py-20 px-6">
        <div class="max-w-4xl mx-auto text-center">
            <div class="animate-on-scroll">
                <h2 class="font-display text-4xl font-bold mb-8">Our Story is Your Story</h2>
                <p class="text-lg text-gray-300 leading-relaxed mb-8">
                    If you love pizza piez, and good food, and good drinks you've come to the right place! 
                    Dino's takes pride in our use of all colors. The truth is people sometimes wanna have a 
                    good time with their friends and family. And to tell the truth, pizza and drinks can help with that!
                </p>
                <p class="text-lg text-gray-300 leading-relaxed mb-8">
                    Most of my friends agree that Dino's is the right place to enjoy these things. Seattle's pizzeria 
                    is open from 4ish to 2ish but remember Dino's is for people 21 and over at 1524 E Olive Way in Seattle.
                </p>
                <p class="text-lg text-gray-300 leading-relaxed">
                    What started as a small corner pizzeria has grown into a beloved institution, but our commitment 
                    to quality and creating a fun atmosphere for friends and family remains unchanged. Every pizza is 
                    made with love, just like how good times should be.
                </p>
            </div>
        </div>
    </section>

    <!-- Values Section -->
    <section class="py-20 px-6">
        <div class="max-w-7xl mx-auto">
            <div class="text-center mb-16 animate-on-scroll">
                <h2 class="font-display text-4xl md:text-5xl font-bold mb-6">Our Values</h2>
                <p class="text-xl text-gray-300 max-w-2xl mx-auto">
                    The principles that guide everything we do
                </p>
            </div>
            
            <div class="grid md:grid-cols-3 gap-8">
                <div class="values-card animate-on-scroll">
                    <div class="text-6xl mb-6">🇮🇹</div>
                    <h3 class="text-2xl font-bold mb-4">Authenticity</h3>
                    <p class="text-gray-300">
                        We stay true to our Neapolitan roots, using traditional recipes and techniques 
                        that have been perfected over three generations.
                    </p>
                </div>
                
                <div class="values-card animate-on-scroll">
                    <div class="text-6xl mb-6">🌿</div>
                    <h3 class="text-2xl font-bold mb-4">Quality</h3>
                    <p class="text-gray-300">
                        Only the finest ingredients make it into our kitchen. From imported Italian 
                        tomatoes to locally sourced vegetables, quality is never compromised.
                    </p>
                </div>
                
                <div class="values-card animate-on-scroll">
                    <div class="text-6xl mb-6">❤️</div>
                    <h3 class="text-2xl font-bold mb-4">Family</h3>
                    <p class="text-gray-300">
                        Every pizza is made with love, just like Nonna used to make. We're not just 
                        a restaurant; we're a family serving other families.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- Team Section -->
    <section class="py-20 px-6 bg-gray-900">
        <div class="max-w-7xl mx-auto">
            <div class="text-center mb-16 animate-on-scroll">
                <h2 class="font-display text-4xl md:text-5xl font-bold mb-6">Meet Our Team</h2>
                <p class="text-xl text-gray-300 max-w-2xl mx-auto">
                    The passionate people behind every delicious pizza
                </p>
            </div>
            
            <div class="grid md:grid-cols-3 gap-8">
                <div class="team-card animate-on-scroll">
                    <img src="resources/chef-cooking.jpg" alt="Antonio Rossi" class="team-image">
                    <div class="p-6">
                        <h3 class="text-2xl font-bold mb-2">Antonio Rossi</h3>
                        <p class="text-red-400 mb-4">Head Chef & Owner</p>
                        <p class="text-gray-300 text-sm">
                            Third-generation pizzaiolo continuing the family tradition with passion and innovation. 
                            Antonio ensures every pizza meets the high standards set by his grandfather.
                        </p>
                    </div>
                </div>
                
                <div class="team-card animate-on-scroll">
                    <img src="resources/pizza-ingredients.jpg" alt="Maria Rossi" class="team-image">
                    <div class="p-6">
                        <h3 class="text-2xl font-bold mb-2">Maria Rossi</h3>
                        <p class="text-red-400 mb-4">Sous Chef</p>
                        <p class="text-gray-300 text-sm">
                            Maria specializes in creating the perfect dough and sauce combinations. 
                            Her attention to detail ensures consistency in every pizza we serve.
                        </p>
                    </div>
                </div>
                
                <div class="team-card animate-on-scroll">
                    <img src="resources/pizza-oven.jpg" alt="Marco Rossi" class="team-image">
                    <div class="p-6">
                        <h3 class="text-2xl font-bold mb-2">Marco Rossi</h3>
                        <p class="text-red-400 mb-4">Pizza Master</p>
                        <p class="text-gray-300 text-sm">
                            Marco is our wood-fired oven specialist, with over 20 years of experience 
                            in creating the perfect crispy crust that defines our pizzas.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="py-20 px-6">
        <div class="max-w-7xl mx-auto">
            <div class="text-center mb-16 animate-on-scroll">
                <h2 class="font-display text-4xl md:text-5xl font-bold mb-6">Visit Us</h2>
                <p class="text-xl text-gray-300 max-w-2xl mx-auto">
                    Experience authentic Italian pizza in the heart of the city
                </p>
            </div>
            
            <div class="grid md:grid-cols-2 gap-12">
                <div class="contact-info animate-on-scroll">
                    <h3 class="text-2xl font-bold mb-8">Contact Information</h3>
                    
                    <div class="contact-item">
                        <span class="contact-icon">📍</span>
                        <div>
                            <p class="font-semibold">Address</p>
                            <p class="text-gray-300">1524 E Olive Way, Seattle, WA 98122</p>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <span class="contact-icon">📞</span>
                        <div>
                            <p class="font-semibold">Phone</p>
                            <p class="text-gray-300">(206) 123-PIZZA</p>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <span class="contact-icon">✉️</span>
                        <div>
                            <p class="font-semibold">Email</p>
                            <p class="text-gray-300">hello@dinosseattle.com</p>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <span class="contact-icon">🕒</span>
                        <div>
                            <p class="font-semibold">Hours</p>
                            <p class="text-gray-300">
                                Daily: 4ish PM - 2ish AM<br>
                                <span class="text-red-400 font-semibold">21+ Only After 8 PM</span>
                            </p>
                        </div>
                    </div>
                    
                    <div class="contact-item">
                        <span class="contact-icon">🎉</span>
                        <div>
                            <p class="font-semibold">Age Policy</p>
                            <p class="text-gray-300">
                                All ages welcome until 8 PM<br>
                                21+ only after 8 PM for the full Dino's experience
                            </p>
                        </div>
                    </div>
                </div>
                
                <div class="animate-on-scroll">
                    <div class="map-container">
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2690.4768258547296!2d-122.32086268436912!3d47.620476579185385!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5490154a401f4301%3A0x8c1b1a5c2b1a5c2b!2s1524%20E%20Olive%20Way%2C%20Seattle%2C%20WA%2098122!5e0!3m2!1sen!2sus!4v1650000000000!5m2!1sen!2sus" 
                            width="100%" height="400" style="border: none; border-radius: 16px;" 
                            allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" 
                            title="Dino's Seattle Google Maps"></iframe>
                    </div>
                    <p class="text-center mt-4 text-gray-300">
                        Find us at 1524 East Olive Way in Seattle
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-black py-12 px-6">
        <div class="max-w-7xl mx-auto text-center">
            <div class="font-script text-3xl font-bold mb-4">🍕 Dino's Seattle</div>
            <p class="text-gray-400 mb-6">Good Times, Great Pizza, Cold Drinks - 21+ After 8 PM</p>
            <p class="text-gray-500 text-sm">
                © 2024 Dino's Seattle. All rights reserved. | 1524 E Olive Way, Seattle WA
            </p>
        </div>
    </footer>

    <!-- Main JavaScript -->
    <script src="main.js"></script>
    
    <script>
        // Timeline animation on scroll
        function animateTimeline() {
            const timelineItems = document.querySelectorAll('.timeline-item');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.3,
                rootMargin: '0px 0px -100px 0px'
            });
            
            timelineItems.forEach(item => {
                observer.observe(item);
            });
        }
        
        // Timeline dot hover effects
        function initializeTimelineDots() {
            const dots = document.querySelectorAll('.timeline-dot');
            dots.forEach(dot => {
                dot.addEventListener('click', function() {
                    const year = this.dataset.year;
                    showNotification(`Learn more about our history in ${year}!`, 'info');
                });
            });
        }
        
        // Mobile menu toggle
        function toggleMobileMenu() {
            const mobileMenu = document.getElementById('mobile-menu');
            mobileMenu.classList.toggle('hidden');
        }
        
        // Initialize page
        document.addEventListener('DOMContentLoaded', function() {
            // Timeline functions removed as section was removed
        });
    </script>
</body>
</html>tml>
