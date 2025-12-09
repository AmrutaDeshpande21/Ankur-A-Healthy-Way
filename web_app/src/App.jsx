import React, { useState, createContext, useContext } from 'react';
import { ShoppingCart, X, Plus, Minus, Filter, Clock, Leaf, Truck, Store, Check } from 'lucide-react';

// Cart Context
const CartContext = createContext();
const useCart = () => useContext(CartContext);

// Mock Menu Data with your uploaded images
const menuItems = [
  {
    id: 1,
    name: "Ragi Power Bowl",
    category: "Millet Bowls",
    image: "https://i.ibb.co/jvxvkY12/Ragi-Power-Bowl.png",
    price: 249,
    prepTime: "Quick Eats",
    dietary: ["Gluten-Free"],
    ingredient: "Ragi",
    description: "Nutrient-dense finger millet bowl with roasted vegetables, sprouted moong, and tahini dressing",
    nutrition: { calories: 380, protein: 12, fiber: 8 }
  },
  {
    id: 2,
    name: "Quinoa Buddha Bowl",
    category: "Millet Bowls",
    image: "https://i.ibb.co/DDkLzQfx/Qunioa-Buddha-Bowl.png",
    price: 299,
    prepTime: "Quick Eats",
    dietary: ["Gluten-Free", "Nut-Free"],
    ingredient: "Quinoa",
    description: "Protein-rich quinoa with seasonal greens, chickpeas, avocado, and lemon herb dressing",
    nutrition: { calories: 420, protein: 15, fiber: 10 }
  },
  {
    id: 3,
    name: "Amaranth Energy Thali",
    category: "Plant-Based Thalis",
    image: "https://i.ibb.co/ccCY3dcY/Amarnath-Thali.png",
    price: 399,
    prepTime: "Full Meal",
    dietary: ["Gluten-Free"],
    ingredient: "Amaranth",
    description: "Complete meal with amaranth roti, dal, seasonal sabzi, raita, and pickles",
    nutrition: { calories: 580, protein: 22, fiber: 14 }
  },
  {
    id: 4,
    name: "Chia Seed Crusted Cutlets",
    category: "Seed-Crusted Snacks",
    image: "https://i.ibb.co/pB9nGKTx/Chia-Seed-Crusted-Cutlets.png",
    price: 179,
    prepTime: "Quick Eats",
    dietary: ["Nut-Free"],
    ingredient: "Chia Seeds",
    description: "Crispy vegetable cutlets with omega-3 rich chia seed coating, served with mint chutney",
    nutrition: { calories: 280, protein: 8, fiber: 6 }
  },
  {
    id: 5,
    name: "Millet Mix Khichdi",
    category: "Millet Bowls",
    image: "https://i.ibb.co/s9tFcSKD/Millets-khichadi.png",
    price: 229,
    prepTime: "Full Meal",
    dietary: ["Gluten-Free", "Nut-Free"],
    ingredient: "Mixed Millets",
    description: "Comfort bowl with jowar, bajra, and foxtail millet with moong dal and ghee tempering",
    nutrition: { calories: 340, protein: 11, fiber: 7 }
  },
  {
    id: 6,
    name: "Flax & Sunflower Crackers Platter",
    category: "Seed-Crusted Snacks",
    image: "https://i.ibb.co/dh7R9Wm/Flax-seeds-and-sunflower-crackers-platter.png",
    price: 149,
    prepTime: "Quick Eats",
    dietary: ["Gluten-Free", "Nut-Free"],
    ingredient: "Flax Seeds",
    description: "Artisanal seed crackers with hummus, baba ganoush, and olive tapenade",
    nutrition: { calories: 220, protein: 7, fiber: 5 }
  }
];

const ingredients = [
  { name: "Ragi", icon: "🌾", description: "Rich in calcium and iron, promotes bone health" },
  { name: "Quinoa", icon: "🌱", description: "Complete protein with all 9 essential amino acids" },
  { name: "Amaranth", icon: "🌿", description: "Ancient superfood packed with protein and micronutrients" },
  { name: "Chia Seeds", icon: "🌰", description: "Omega-3 powerhouse for heart and brain health" }
];

function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [orderType, setOrderType] = useState('delivery');

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id && i.size === item.size);
      if (existing) {
        return prev.map(i => i.id === item.id && i.size === item.size
          ? { ...i, quantity: i.quantity + 1 }
          : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id, size) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.size === size)));
  };

  const updateQuantity = (id, size, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id, size);
      return;
    }
    setCart(prev => prev.map(item =>
      item.id === id && item.size === size ? { ...item, quantity } : item
    ));
  };

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const getTax = () => {
    return getTotal() * 0.05;
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{
      cart, addToCart, removeFromCart, updateQuantity, getTotal, getTax,
      orderType, setOrderType, clearCart
    }}>
      {children}
    </CartContext.Provider>
  );
}

function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [filters, setFilters] = useState({ dietary: '', prepTime: '', ingredient: '' });
  const [checkoutStep, setCheckoutStep] = useState(0);
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const filteredMenu = menuItems.filter(item => {
    if (filters.dietary && !item.dietary.includes(filters.dietary)) return false;
    if (filters.prepTime && item.prepTime !== filters.prepTime) return false;
    if (filters.ingredient && item.ingredient !== filters.ingredient) return false;
    return true;
  });

  return (
    <CartProvider>
      <div style={{ minHeight: '100vh', background: '#faf8f5', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        <Header onCartClick={() => setCartOpen(true)} />
        <HeroSection />
        <IngredientShowcase />
        <MenuSection
          items={filteredMenu}
          filters={filters}
          setFilters={setFilters}
          onItemClick={setSelectedItem}
        />
        {selectedItem && <ItemDialog item={selectedItem} onClose={() => setSelectedItem(null)} />}
        {cartOpen && <CartDrawer onClose={() => setCartOpen(false)} onCheckout={() => { setCartOpen(false); setCheckoutStep(1); }} />}
        {checkoutStep > 0 && <CheckoutDialog step={checkoutStep} setStep={setCheckoutStep} onClose={() => setCheckoutStep(0)} onConfirm={() => { setOrderConfirmed(true); setCheckoutStep(0); }} />}
        {orderConfirmed && <OrderConfirmation onClose={() => setOrderConfirmed(false)} />}
      </div>
    </CartProvider>
  );
}

function Header({ onCartClick }) {
  const { cart, orderType, setOrderType } = useCart();
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header style={{
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      padding: isMobile ? '0.75rem 1rem' : '1rem 2rem'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto', flexWrap: isMobile ? 'wrap' : 'nowrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Leaf size={isMobile ? 24 : 32} color="#6b8e23" />
          <h1 style={{ margin: 0, color: '#2c3e50', fontFamily: '"Playfair Display", serif', fontSize: isMobile ? '1.3rem' : '1.8rem' }}>Ankur</h1>
          {!isMobile && <span style={{ color: '#6b8e23', fontSize: '0.9rem', fontStyle: 'italic', marginLeft: '0.5rem' }}>अंकुर</span>}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '0.5rem' : '1rem' }}>
          <div style={{ display: 'flex', background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <button
              onClick={() => setOrderType('delivery')}
              style={{
                padding: isMobile ? '0.4rem 0.6rem' : '0.5rem 1rem',
                border: 'none',
                background: orderType === 'delivery' ? '#6b8e23' : 'white',
                color: orderType === 'delivery' ? 'white' : '#333',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem',
                fontSize: isMobile ? '0.85rem' : '1rem',
                transition: 'all 0.3s'
              }}>
              <Truck size={isMobile ? 16 : 18} />
              {isMobile ? 'Del' : 'Delivery'}
            </button>
            <button
              onClick={() => setOrderType('pickup')}
              style={{
                padding: isMobile ? '0.4rem 0.6rem' : '0.5rem 1rem',
                border: 'none',
                background: orderType === 'pickup' ? '#6b8e23' : 'white',
                color: orderType === 'pickup' ? 'white' : '#333',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem',
                fontSize: isMobile ? '0.85rem' : '1rem',
                transition: 'all 0.3s'
              }}>
              <Store size={isMobile ? 16 : 18} />
              {isMobile ? 'Pick' : 'Pickup'}
            </button>
          </div>

          <button
            onClick={onCartClick}
            style={{
              background: '#d35400',
              color: 'white',
              border: 'none',
              borderRadius: '50%',
              width: isMobile ? '44px' : '48px',
              height: isMobile ? '44px' : '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              position: 'relative',
              boxShadow: '0 4px 12px rgba(211, 84, 0, 0.3)',
              transition: 'transform 0.2s',
              flexShrink: 0
            }}
            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <ShoppingCart size={isMobile ? 20 : 24} />
            {itemCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-5px',
                right: '-5px',
                background: '#e74c3c',
                borderRadius: '50%',
                width: isMobile ? '20px' : '24px',
                height: isMobile ? '20px' : '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.7rem',
                fontWeight: 'bold'
              }}>
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth <= 1024 && window.innerWidth > 768);

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      setIsTablet(window.innerWidth <= 1024 && window.innerWidth > 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{
      background: 'linear-gradient(135deg, #6b8e23 0%, #8b7355 100%)',
      color: 'white',
      padding: isMobile ? '3rem 1.5rem' : isTablet ? '4rem 2rem' : '6rem 2rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        opacity: 0.1,
        backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <h2 style={{
          fontSize: isMobile ? '2rem' : isTablet ? '2.5rem' : '3rem',
          fontWeight: 800,
          marginBottom: '1rem',
          fontFamily: '"Playfair Display", serif',
          textShadow: '0 2px 10px rgba(0,0,0,0.2)',
          lineHeight: 1.2
        }}>
          Farm to Table Wellness
        </h2>
        <p style={{
          fontSize: isMobile ? '1.1rem' : isTablet ? '1.3rem' : '1.5rem',
          marginBottom: '2rem',
          fontWeight: 300,
          opacity: 0.95
        }}>
          Ancient Nutrition. Modern Tradition.
        </p>
        <p style={{
          marginBottom: '2rem',
          maxWidth: isMobile ? '100%' : '600px',
          margin: '0 auto 2rem',
          fontSize: isMobile ? '0.95rem' : '1.1rem',
          lineHeight: 1.8,
          padding: isMobile ? '0 0.5rem' : '0'
        }}>
          Experience the power of millets, seeds, and plant-based proteins.
          Every dish is a celebration of health, heritage, and sustainable farming.
        </p>
        <a
          href="#menu"
          style={{
            background: '#d35400',
            color: 'white',
            padding: isMobile ? '0.9rem 2rem' : '1rem 3rem',
            fontSize: isMobile ? '1rem' : '1.1rem',
            borderRadius: '8px',
            textDecoration: 'none',
            display: 'inline-block',
            boxShadow: '0 4px 20px rgba(211, 84, 0, 0.4)',
            transition: 'all 0.3s ease',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 600
          }}
          onMouseOver={e => {
            e.currentTarget.style.background = '#e67e22';
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 25px rgba(211, 84, 0, 0.5)';
          }}
          onMouseOut={e => {
            e.currentTarget.style.background = '#d35400';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 20px rgba(211, 84, 0, 0.4)';
          }}
        >
          Order Now
        </a>
      </div>
    </div>
  );
}

function IngredientShowcase() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ padding: isMobile ? '3rem 1.5rem' : '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{
        textAlign: 'center',
        marginBottom: isMobile ? '2rem' : '3rem',
        fontSize: isMobile ? '2rem' : '2.5rem',
        fontWeight: 700,
        color: '#2c3e50',
        fontFamily: '"Playfair Display", serif'
      }}>
        Our Promise
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(250px, 1fr))', gap: isMobile ? '1.5rem' : '2rem' }}>
        {ingredients.map((ing, idx) => (
          <div
            key={idx}
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(107, 142, 35, 0.2)',
              borderRadius: '12px',
              padding: '2rem',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseOver={e => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(107, 142, 35, 0.2)';
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{ing.icon}</div>
            <h3 style={{
              marginBottom: '1rem',
              fontSize: '1.3rem',
              fontWeight: 600,
              color: '#6b8e23'
            }}>
              {ing.name}
            </h3>
            <p style={{ color: '#666', lineHeight: 1.6 }}>
              {ing.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function MenuSection({ items, filters, setFilters, onItemClick }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div id="menu" style={{ background: '#faf8f5', padding: isMobile ? '3rem 1.5rem' : '4rem 2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{
          textAlign: 'center',
          marginBottom: isMobile ? '2rem' : '3rem',
          fontSize: isMobile ? '2rem' : '2.5rem',
          fontWeight: 700,
          color: '#2c3e50',
          fontFamily: '"Playfair Display", serif'
        }}>
          Our Menu
        </h2>

        {/* Filters */}
        <div style={{ marginBottom: '2rem', display: 'flex', gap: isMobile ? '0.75rem' : '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <select
            value={filters.dietary}
            onChange={(e) => setFilters({ ...filters, dietary: e.target.value })}
            style={{
              padding: isMobile ? '0.65rem 0.85rem' : '0.75rem 1rem',
              borderRadius: '8px',
              border: '1px solid #ddd',
              background: 'white',
              fontSize: isMobile ? '0.9rem' : '1rem',
              cursor: 'pointer',
              minWidth: isMobile ? '110px' : '180px',
              flex: isMobile ? '1' : 'none'
            }}
          >
            <option value="">All Dietary</option>
            <option value="Gluten-Free">Gluten-Free</option>
            <option value="Nut-Free">Nut-Free</option>
          </select>

          <select
            value={filters.prepTime}
            onChange={(e) => setFilters({ ...filters, prepTime: e.target.value })}
            style={{
              padding: isMobile ? '0.65rem 0.85rem' : '0.75rem 1rem',
              borderRadius: '8px',
              border: '1px solid #ddd',
              background: 'white',
              fontSize: isMobile ? '0.9rem' : '1rem',
              cursor: 'pointer',
              minWidth: isMobile ? '110px' : '180px',
              flex: isMobile ? '1' : 'none'
            }}
          >
            <option value="">All Prep Times</option>
            <option value="Quick Eats">Quick Eats</option>
            <option value="Full Meal">Full Meal</option>
          </select>

          <select
            value={filters.ingredient}
            onChange={(e) => setFilters({ ...filters, ingredient: e.target.value })}
            style={{
              padding: isMobile ? '0.65rem 0.85rem' : '0.75rem 1rem',
              borderRadius: '8px',
              border: '1px solid #ddd',
              background: 'white',
              fontSize: isMobile ? '0.9rem' : '1rem',
              cursor: 'pointer',
              minWidth: isMobile ? '110px' : '180px',
              flex: isMobile ? '1' : 'none'
            }}
          >
            <option value="">All Ingredients</option>
            <option value="Ragi">Ragi</option>
            <option value="Quinoa">Quinoa</option>
            <option value="Amaranth">Amaranth</option>
            <option value="Chia Seeds">Chia Seeds</option>
            <option value="Mixed Millets">Mixed Millets</option>
            <option value="Flax Seeds">Flax Seeds</option>
          </select>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(300px, 1fr))', gap: isMobile ? '1.5rem' : '2rem' }}>
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => onItemClick(item)}
              style={{
                background: 'white',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseOver={e => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.15)';
              }}
              onMouseOut={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
              }}
            >
              <img src={item.image} alt={item.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 600 }}>{item.name}</h3>
                  <span style={{ color: '#6b8e23', fontSize: '1.2rem', fontWeight: 700 }}>₹{item.price}</span>
                </div>
                <p style={{ color: '#666', marginBottom: '1rem', fontSize: '0.9rem', lineHeight: 1.5 }}>{item.description}</p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{
                    padding: '0.25rem 0.75rem',
                    background: '#f0f0f0',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}>
                    <Clock size={14} />
                    {item.prepTime}
                  </span>
                  {item.dietary.map(d => (
                    <span key={d} style={{
                      padding: '0.25rem 0.75rem',
                      background: '#e8f5e9',
                      color: '#2e7d32',
                      border: '1px solid #4caf50',
                      borderRadius: '20px',
                      fontSize: '0.8rem'
                    }}>
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ItemDialog({ item, onClose }) {
  const { addToCart } = useCart();
  const [size, setSize] = useState('Regular');
  const [instructions, setInstructions] = useState('');

  const sizeMultiplier = { Small: 0.8, Regular: 1, Family: 1.5 };
  const finalPrice = Math.round(item.price * sizeMultiplier[size]);

  const handleAdd = () => {
    addToCart({ ...item, size, instructions, price: finalPrice });
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      padding: '1rem'
    }}
      onClick={onClose}>
      <div
        style={{
          background: 'white',
          borderRadius: '16px',
          maxWidth: '600px',
          width: '100%',
          maxHeight: '90vh',
          overflow: 'auto',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ position: 'relative' }}>
          <img src={item.image} alt={item.name} style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '16px 16px 0 0' }} />
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'white',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
            }}
          >
            <X size={24} />
          </button>
        </div>

        <div style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.8rem', fontWeight: 600 }}>{item.name}</h2>
          </div>
          <p style={{ color: '#666', marginBottom: '1.5rem', lineHeight: 1.6 }}>{item.description}</p>

          <div style={{ marginBottom: '1.5rem' }}>
            <h4 style={{ marginBottom: '0.5rem', color: '#6b8e23' }}>Nutrition (per serving)</h4>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <span style={{ padding: '0.5rem 1rem', background: '#f0f0f0', borderRadius: '8px' }}>
                {item.nutrition.calories} cal
              </span>
              <span style={{ padding: '0.5rem 1rem', background: '#f0f0f0', borderRadius: '8px' }}>
                {item.nutrition.protein}g protein
              </span>
              <span style={{ padding: '0.5rem 1rem', background: '#f0f0f0', borderRadius: '8px' }}>
                {item.nutrition.fiber}g fiber
              </span>
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Portion Size</label>
            <select
              value={size}
              onChange={(e) => setSize(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '8px',
                border: '1px solid #ddd',
                fontSize: '1rem'
              }}
            >
              <option value="Small">Small (₹{Math.round(item.price * 0.8)})</option>
              <option value="Regular">Regular (₹{item.price})</option>
              <option value="Family">Family (₹{Math.round(item.price * 1.5)})</option>
            </select>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Special Instructions</label>
            <textarea
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="Any special requests..."
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '8px',
                border: '1px solid #ddd',
                fontSize: '1rem',
                minHeight: '80px',
                fontFamily: 'inherit',
                resize: 'vertical'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              onClick={onClose}
              style={{
                flex: 1,
                padding: '1rem',
                background: '#f0f0f0',
                color: '#333',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleAdd}
              style={{
                flex: 2,
                padding: '1rem',
                background: '#6b8e23',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                cursor: 'pointer',
                fontWeight: 600,
                transition: 'all 0.3s'
              }}
              onMouseOver={e => e.currentTarget.style.background = '#7fa02d'}
              onMouseOut={e => e.currentTarget.style.background = '#6b8e23'}
            >
              Add to Cart - ₹{finalPrice}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({ onClose, onCheckout }) {
  const { cart, updateQuantity, getTotal, getTax } = useCart();

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: 0,
      bottom: 0,
      width: '400px',
      maxWidth: '90vw',
      background: 'white',
      boxShadow: '-4px 0 20px rgba(0,0,0,0.2)',
      zIndex: 2000,
      padding: '2rem',
      overflowY: 'auto'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ margin: 0 }}>Your Cart</h2>
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '0.5rem'
          }}
        >
          <X size={24} />
        </button>
      </div>

      {cart.length === 0 ? (
        <p style={{ color: '#666', textAlign: 'center', padding: '2rem 0' }}>Your cart is empty</p>
      ) : (
        <>
          <div>
            {cart.map((item, idx) => (
              <div key={idx} style={{
                background: '#f5f5f5',
                borderRadius: '8px',
                padding: '1rem',
                marginBottom: '1rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <strong>{item.name}</strong>
                  <span style={{ color: '#6b8e23', fontWeight: 600 }}>₹{item.price}</span>
                </div>
                <div style={{ fontSize: '0.85rem', color: '#666', marginBottom: '0.5rem' }}>
                  Size: {item.size}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <button
                    onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                    style={{
                      background: 'white',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      width: '32px',
                      height: '32px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    <Minus size={16} />
                  </button>
                  <span style={{ fontWeight: 600 }}>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                    style={{
                      background: 'white',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      width: '32px',
                      height: '32px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ borderTop: '2px solid #ddd', paddingTop: '1rem', marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Subtotal</span>
              <span>₹{getTotal()}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Tax (5%)</span>
              <span>₹{getTax().toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.2rem', fontWeight: 700 }}>
              <span>Total</span>
              <span style={{ color: '#6b8e23' }}>₹{(getTotal() + getTax()).toFixed(2)}</span>
            </div>

            <button
              onClick={onCheckout}
              style={{
                width: '100%',
                padding: '1rem',
                background: '#d35400',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1.1rem',
                cursor: 'pointer',
                fontWeight: 600,
                transition: 'all 0.3s'
              }}
              onMouseOver={e => e.currentTarget.style.background = '#e67e22'}
              onMouseOut={e => e.currentTarget.style.background = '#d35400'}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function CheckoutDialog({ step, setStep, onClose, onConfirm }) {
  const { orderType, getTotal, getTax, clearCart } = useCart();
  const [location, setLocation] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');

  const steps = ['Details', 'Payment', 'Confirm'];

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      onConfirm();
      clearCart();
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      padding: '1rem'
    }}
      onClick={onClose}>
      <div
        style={{
          background: 'white',
          borderRadius: '16px',
          maxWidth: '500px',
          width: '100%',
          padding: '2rem',
          maxHeight: '90vh',
          overflow: 'auto'
        }}
        onClick={e => e.stopPropagation()}
      >
        <h2 style={{ marginBottom: '2rem' }}>Checkout</h2>

        {/* Stepper */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
          {steps.map((label, idx) => (
            <div key={label} style={{ flex: 1, textAlign: 'center' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: step > idx ? '#6b8e23' : step === idx + 1 ? '#6b8e23' : '#ddd',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.5rem',
                fontWeight: 600
              }}>
                {step > idx ? <Check size={20} /> : idx + 1}
              </div>
              <div style={{ fontSize: '0.85rem', color: step >= idx + 1 ? '#333' : '#999' }}>{label}</div>
            </div>
          ))}
        </div>

        {step === 1 && (
          <div>
            <h3 style={{ marginBottom: '1rem' }}>Order Details</h3>
            {orderType === 'delivery' ? (
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Delivery Address</label>
                <textarea
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter your delivery address..."
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid #ddd',
                    fontSize: '1rem',
                    minHeight: '100px',
                    fontFamily: 'inherit'
                  }}
                />
              </div>
            ) : (
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Pickup Time</label>
                <select
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid #ddd',
                    fontSize: '1rem'
                  }}
                >
                  <option value="">Select time...</option>
                  <option value="30min">In 30 minutes</option>
                  <option value="1hr">In 1 hour</option>
                  <option value="2hr">In 2 hours</option>
                </select>
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 style={{ marginBottom: '1rem' }}>Payment Method</h3>
            <div>
              {['card', 'upi', 'cod'].map(method => (
                <label key={method} style={{ display: 'flex', alignItems: 'center', padding: '1rem', background: paymentMethod === method ? '#e8f5e9' : '#f5f5f5', borderRadius: '8px', marginBottom: '0.5rem', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="payment"
                    value={method}
                    checked={paymentMethod === method}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{ marginRight: '1rem' }}
                  />
                  <span>{method === 'card' ? 'Credit/Debit Card' : method === 'upi' ? 'UPI' : 'Cash on Delivery'}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 style={{ marginBottom: '1rem' }}>Order Summary</h3>
            <div style={{ background: '#f5f5f5', padding: '1.5rem', borderRadius: '8px' }}>
              <div style={{ marginBottom: '0.5rem' }}>
                <strong>Order Type:</strong> {orderType === 'delivery' ? 'Delivery' : 'Pickup'}
              </div>
              <div style={{ marginBottom: '0.5rem' }}>
                <strong>Payment:</strong> {paymentMethod.toUpperCase()}
              </div>
              <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #ddd' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#6b8e23' }}>
                  Total: ₹{(getTotal() + getTax()).toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button
            onClick={onClose}
            style={{
              flex: 1,
              padding: '1rem',
              background: '#f0f0f0',
              color: '#333',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleNext}
            style={{
              flex: 1,
              padding: '1rem',
              background: '#6b8e23',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            {step === 3 ? 'Confirm Order' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}

function OrderConfirmation({ onClose }) {
  const orderId = 'ANK' + Math.random().toString(36).substr(2, 9).toUpperCase();

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      padding: '1rem'
    }}
      onClick={onClose}>
      <div
        style={{
          background: 'white',
          borderRadius: '16px',
          maxWidth: '400px',
          width: '100%',
          padding: '3rem',
          textAlign: 'center'
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
        <h2 style={{ marginBottom: '1rem', color: '#6b8e23' }}>Order Confirmed!</h2>
        <p style={{ color: '#666', marginBottom: '1rem' }}>Your order has been placed successfully.</p>
        <div style={{ background: '#f5f5f5', padding: '1rem', borderRadius: '8px', marginBottom: '2rem' }}>
          <div style={{ fontSize: '0.85rem', color: '#999', marginBottom: '0.5rem' }}>Order ID</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>{orderId}</div>
        </div>
        <button
          onClick={onClose}
          style={{
            width: '100%',
            padding: '1rem',
            background: '#6b8e23',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1rem',
            cursor: 'pointer',
            fontWeight: 600
          }}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default App;
