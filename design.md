# Pizza Website Design Guidelines

## Design Philosophy

### Color Palette
- **Primary**: Deep charcoal (#1a1a1a) and rich black (#000000) for backgrounds
- **Accent**: Warm tomato red (#d32f2f) for call-to-action buttons and highlights  
- **Text**: Crisp white (#ffffff) and light gray (#f5f5f5) for maximum contrast
- **Wood tones**: Dark brown (#3e2723) and medium brown (#5d4037) for rustic elements

### Typography
- **Display Font**: "Playfair Display" - elegant serif for headings and hero text
- **Body Font**: "Inter" - clean, modern sans-serif for readability
- **Script Font**: "Dancing Script" - brush script style for decorative elements
- **Font Hierarchy**: Large bold headings (48px+), medium subheadings (24px), small body text (14px)

### Visual Language
- **Aesthetic**: Dark, cozy, rustic Italian trattoria atmosphere
- **Mood**: Warm, inviting, artisanal, authentic
- **Style**: Modern minimalism meets traditional Italian warmth
- **Imagery**: High-quality food photography with rich, saturated colors

## Visual Effects

### Used Libraries
- **Anime.js**: Smooth text animations and button hover effects
- **Typed.js**: Typewriter effect for hero headline
- **Splitting.js**: Character-by-character text animations
- **ECharts.js**: Data visualization for order tracking
- **Splide.js**: Image carousels for menu galleries
- **p5.js**: Particle effects and background animations
- **Pixi.js**: Advanced visual effects for hero section

### Effect Implementation
- **Hero Text Animation**: Typewriter effect revealing "Delicious Delicious" with stagger
- **Button Hover**: Subtle scale and glow effects using Anime.js
- **Image Transitions**: Ken Burns effect on hero image with subtle zoom
- **Scroll Animations**: Fade-in effects for content sections
- **Particle System**: Subtle floating particles around hero section using p5.js

### Animation Principles
- **Timing**: Smooth, natural easing curves (ease-out, cubic-bezier)
- **Duration**: Quick micro-interactions (200-300ms), longer hero animations (1-2s)
- **Stagger**: Sequential reveals for text and menu items
- **Hover States**: Immediate feedback with scale and color transitions

### Header Effects
- **Navigation**: Semi-transparent black overlay with blur backdrop
- **Hero Background**: Full-bleed pizza image with subtle vignette
- **Text Overlay**: Gradient text effects on main headline
- **Call-to-Action**: Pulsing glow effect on order button

### Styling Approach
- **Layout**: Centered, single-column design with generous white space
- **Contrast**: High contrast ratios (4.5:1 minimum) for accessibility
- **Shadows**: Soft, warm shadows to create depth and warmth
- **Borders**: Subtle rounded corners (8px) for modern feel
- **Spacing**: Consistent 8px grid system throughout

### Responsive Design
- **Mobile-First**: Optimized for high-resolution mobile displays
- **Breakpoints**: 320px, 768px, 1024px, 1440px
- **Touch Targets**: Minimum 44px for mobile interactions
- **Typography**: Scalable font sizes using clamp() and viewport units