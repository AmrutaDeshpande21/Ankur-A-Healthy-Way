# 🌾 Ankur - A Healthy Way

> *Where Ancient Nutrition Meets Modern Technology*

A modern, fully responsive restaurant web application specializing in millet-based meals, plant-based nutrition, and healthy food options. Ankur ("अंकुर" meaning "sprout" in Hindi) represents growth, health, and new beginnings.

![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Mobile--First-1572B6?style=for-the-badge&logo=css3&logoColor=white)

---

## 🎯 Live Demo

🌐 **[View Live Website](#)** *(Deployment in progress)*

---

## 📖 Project Overview

**Ankur - A Healthy Way** is a comprehensive web application designed to promote healthy eating habits through an intuitive online ordering platform. The project focuses on bringing traditional Indian superfoods like millets, quinoa, and amaranth to modern consumers through a seamless digital experience.

### 🎯 Project Purpose

- **Health Promotion**: Make healthy, nutritious food easily accessible
- **Digital Transformation**: Modernize traditional healthy eating with technology
- **User Experience**: Provide a smooth, responsive ordering experience across all devices
- **Education**: Inform users about nutritional benefits of each dish

### 🔍 Problem Statement

In today's fast-paced world, people struggle to find:
- Quick access to healthy food options
- Transparent nutritional information
- Convenient online ordering for healthy meals
- Mobile-friendly platforms for food ordering

### 💡 Solution

Ankur provides a one-stop solution with:
- Interactive menu with detailed nutritional information
- Fully responsive design for ordering on any device
- Multiple filtering options for dietary preferences
- Seamless cart and checkout experience
- Flexible delivery and pickup options

---

## ✨ Features

### 🍽️ **Menu & Catalog**
- **6 Curated Healthy Meals** featuring millets, seeds, and plant-based proteins
- **Nutritional Information** - Calories, protein, and fiber per serving
- **Dietary Tags** - Gluten-Free, Nut-Free labels for easy identification
- **Preparation Time** - Quick Eats vs Full Meal indicators
- **High-Quality Images** - Visual representation of each dish

### 🛒 **Shopping Cart System**
- **Dynamic Cart Management** - Add, remove, update quantities in real-time
- **Portion Customization** - Small, Regular, or Family sizes
- **Special Instructions** - Add custom notes for each item
- **Price Calculation** - Automatic subtotal, tax (5%), and total calculation
- **Persistent State** - Cart maintained across component navigation

### 🔍 **Advanced Filtering**
- **Dietary Filters** - Filter by Gluten-Free or Nut-Free options
- **Ingredient Filters** - Search by specific ingredients (Ragi, Quinoa, Amaranth, Chia, etc.)
- **Prep Time Filters** - Quick Eats or Full Meal options
- **Real-time Updates** - Instant filtering without page reload

### 📱 **Responsive Design**
- **Mobile-First Approach** - Optimized for smallest screens first
- **Adaptive Layouts** - Single column on mobile, grid on desktop
- **Touch-Friendly** - 44px minimum touch targets on mobile
- **Responsive Typography** - Font sizes scale with viewport (16px → 14px → 13px)
- **Flexible Images** - All images responsive with proper aspect ratios

### 🚚 **Order Management**
- **Delivery Option** - Enter delivery address
- **Pickup Option** - Select pickup time (30min, 1hr, 2hr)
- **Order Type Toggle** - Easy switch between delivery and pickup
- **Multi-Step Checkout** - Details → Payment → Confirmation
- **Order Confirmation** - Unique order ID generation

### 💳 **Payment Options**
- Credit/Debit Card
- UPI Payment
- Cash on Delivery (COD)

---

## 🛠️ Technology Stack

### **Core Technologies**

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 19.2.0 | UI library for building component-based interface |
| **Vite** | 7.2.7 | Build tool for fast development and optimized production builds |
| **JavaScript** | ES6+ | Programming language with modern syntax |
| **CSS3** | - | Styling with custom properties, Grid, and Flexbox |

### **Libraries & Tools**

- **Lucide React** (0.556.0) - Icon library for consistent, beautiful icons
- **ESLint** (9.39.1) - Code quality and consistency enforcement
- **Git** - Version control
- **GitHub** - Code hosting and collaboration
- **Netlify** - Deployment platform

### **Development Practices**

- **Component-Based Architecture** - Modular, reusable React components
- **React Context API** - Global state management for cart
- **Custom Hooks** - useState, useEffect, useContext for logic
- **Responsive Design** - Mobile-first CSS approach
- **Code Quality** - ESLint configuration for consistent code style

---

## 🏗️ Architecture & Design

### **Component Structure**

```
App (Main Container)
├── CartProvider (Context)
│   └── Global Cart State
├── Header
│   ├── Logo & Branding
│   ├── Order Type Toggle
│   └── Cart Button
├── HeroSection
│   └── Welcome & CTA
├── IngredientShowcase
│   └── Featured Ingredients
├── MenuSection
│   ├── Filters
│   └── Menu Items Grid
├── ItemDialog (Modal)
│   └── Item Details & Add to Cart
├── CartDrawer (Sidebar)
│   └── Cart Items & Checkout
├── CheckoutDialog (Modal)
│   └── Multi-step Checkout
└── OrderConfirmation (Modal)
    └── Success Message
```

### **State Management**

- **Cart State**: Managed via React Context API
- **Local State**: Individual component states using useState
- **Window Resize**: useEffect hooks for responsive behavior
- **Filter State**: Managed at MenuSection level

### **Responsive Strategy**

```javascript
Breakpoints:
- Mobile:  ≤ 768px  (1 column, compact spacing)
- Tablet:  769-1024px (2 columns, medium spacing)
- Desktop: > 1024px (3+ columns, full spacing)

Techniques:
- CSS Grid with auto-fill
- Flexible gap spacing
- Conditional rendering based on window width
- Responsive font sizing (rem units)
- Touch-friendly button sizes on mobile
```

---

## 🚀 Quick Start

### Prerequisites
```
Node.js: v20.19+ or v22.12+
npm: Latest version
Git: Latest version
```

### Installation Steps

1. **Clone the repository:**
```bash
git clone https://github.com/AmrutaDeshpande21/Ankur-A-Healthy-Way.git
cd Ankur-A-Healthy-Way
```

2. **Navigate to web app:**
```bash
cd web_app
```

3. **Install dependencies:**
```bash
npm install
```

4. **Start development server:**
```bash
npm run dev
```

5. **Open browser:**
```
http://localhost:5173
```

---

## 📦 Build & Deployment

### Build for Production

```bash
cd web_app
npm run build
```

**Output:** Optimized files in `web_app/dist/`

**Build Optimizations:**
- Code splitting
- Tree shaking
- Minification
- Asset optimization
- Gzip compression

### Deployment

**Netlify Configuration** (`netlify.toml`):
```toml
[build]
  base = "web_app"
  command = "npm run build"
  publish = "web_app/dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## 📂 Project Structure

```
Ankur-A-Healthy-Way/
│
├── web_app/                    # Main application directory
│   ├── src/
│   │   ├── App.jsx            # Main component (1100+ lines)
│   │   │   ├── CartProvider   # Context provider
│   │   │   ├── Header         # Navigation bar
│   │   │   ├── HeroSection    # Hero banner
│   │   │   ├── IngredientShowcase
│   │   │   ├── MenuSection    # Menu grid & filters
│   │   │   ├── ItemDialog     # Product detail modal
│   │   │   ├── CartDrawer     # Cart sidebar
│   │   │   ├── CheckoutDialog # Checkout flow
│   │   │   └── OrderConfirmation
│   │   │
│   │   ├── App.css            # Component styles (600 bytes)
│   │   ├── index.css          # Global & responsive styles
│   │   ├── main.jsx           # Entry point
│   │   └── assets/            # Static assets
│   │       └── react.svg
│   │
│   ├── public/                # Public assets
│   │   └── vite.svg
│   │
│   ├── index.html             # HTML template
│   ├── package.json           # Dependencies
│   ├── vite.config.js         # Vite configuration
│   ├── eslint.config.js       # ESLint rules
│   └── .gitignore             # Git ignore rules
│
├── netlify.toml               # Netlify deployment config
├── .gitignore                 # Root Git ignore
├── README.md                  # This file
└── ankur_restaurant.tsx       # Original prototype file
```

---

## 🍱 Menu Details

### **Millet Bowls**

**1. Ragi Power Bowl** - ₹249
- Nutrient-dense finger millet bowl
- Roasted vegetables & sprouted moong
- Tahini dressing
- **Nutrition:** 380 cal | 12g protein | 8g fiber
- **Tags:** Gluten-Free

**2. Quinoa Buddha Bowl** - ₹299
- Protein-rich quinoa base
- Seasonal greens, chickpeas, avocado
- Lemon herb dressing
- **Nutrition:** 420 cal | 15g protein | 10g fiber
- **Tags:** Gluten-Free, Nut-Free

**3. Millet Mix Khichdi** - ₹229
- Jowar, bajra, and foxtail millet
- Moong dal with ghee tempering
- Comfort food
- **Nutrition:** 340 cal | 11g protein | 7g fiber
- **Tags:** Gluten-Free, Nut-Free

### **Plant-Based Thalis**

**4. Amaranth Energy Thali** - ₹399
- Amaranth roti, dal, seasonal sabzi
- Raita and pickles
- Complete balanced meal
- **Nutrition:** 580 cal | 22g protein | 14g fiber
- **Tags:** Gluten-Free

### **Seed-Crusted Snacks**

**5. Chia Seed Crusted Cutlets** - ₹179
- Crispy vegetable cutlets
- Omega-3 rich chia coating
- Mint chutney
- **Nutrition:** 280 cal | 8g protein | 6g fiber
- **Tags:** Nut-Free

**6. Flax & Sunflower Crackers Platter** - ₹149
- Artisanal seed crackers
- Hummus, baba ganoush, olive tapenade
- Perfect snack
- **Nutrition:** 220 cal | 7g protein | 5g fiber
- **Tags:** Gluten-Free, Nut-Free

---

## 🔧 Development

### Available Scripts

```bash
npm run dev      # Start dev server (localhost:5173)
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Code Statistics

- **Total Lines of Code:** ~1,500+
- **Components:** 9 major components
- **Menu Items:** 6 products
- **Languages:** JavaScript (JSX), CSS, HTML
- **Bundle Size:** ~223 KB (production)

---

## 🎨 Design Philosophy

### Color Palette
- **Primary Green:** `#6b8e23` (Olive green for health/nature)
- **Orange Accent:** `#d35400` (Energy and warmth)
- **Neutral Background:** `#faf8f5` (Soft, warm white)
- **Text:** `#2c3e50` (Dark gray for readability)

### Typography
- **Headings:** "Playfair Display" (Elegant serif)
- **Body:** System fonts (Performance & readability)
- **Responsive sizes:** 3rem → 2rem (mobile)

### UX Principles
- **Mobile-First:** Designed for smallest screens first
- **Touch-Friendly:** Minimum 44px touch targets
- **Fast Loading:** Optimized images and code splitting
- **Accessibility:** Semantic HTML, proper contrast ratios
- **Smooth Animations:** CSS transitions for better UX

---

## 🎯 Key Achievements

✅ **Fully Responsive** - Works seamlessly on all devices  
✅ **Modern Tech Stack** - Latest React 19 and Vite 7  
✅ **Fast Performance** - Optimized build under 250KB  
✅ **Clean Code** - ESLint enforced code quality  
✅ **User-Friendly** - Intuitive navigation and checkout  
✅ **Production Ready** - Deployed on modern platforms  

---

## 📈 Future Enhancements

### Phase 1 (Immediate)
- [ ] Backend API integration
- [ ] Database for menu items
- [ ] Real payment gateway
- [ ] User authentication

### Phase 2 (Medium-term)
- [ ] Order tracking system
- [ ] Admin dashboard
- [ ] Customer reviews & ratings
- [ ] Loyalty program

### Phase 3 (Long-term)
- [ ] Mobile app (React Native)
- [ ] Multi-restaurant support
- [ ] AI-based recommendations
- [ ] Delivery zone mapping

---

## 👩‍💻 Developer

**Made with ❤️ by Amruta Deshpande**

A passionate developer focused on creating meaningful web applications that promote healthy living and positive user experiences.

- **GitHub:** [@AmrutaDeshpande21](https://github.com/AmrutaDeshpande21)
- **Email:** amrutadeshpande500@gmail.com
- **Portfolio:** [Coming Soon]

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- **Icons:** [Lucide Icons](https://lucide.dev/)
- **Framework:** [React](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Inspiration:** Healthy living, sustainable eating, and traditional Indian superfoods

---

## 📞 Contact & Support

Have questions or suggestions? Feel free to reach out!

- **Issues:** [GitHub Issues](https://github.com/AmrutaDeshpande21/Ankur-A-Healthy-Way/issues)
- **Email:** amrutadeshpande500@gmail.com

---

## 🌟 Show Your Support

If you found this project helpful or interesting, please consider:

⭐ **Starring this repository** on GitHub  
🍴 **Forking** for your own projects  
📢 **Sharing** with others who might benefit  

---

**Built with passion for healthy living | © 2024 Amruta Deshpande**
