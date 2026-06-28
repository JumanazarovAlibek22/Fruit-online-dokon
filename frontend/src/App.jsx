import React, { useState, useEffect } from 'react';
import { Search, Sparkles, Apple, Carrot } from 'lucide-react';
import Header from './components/Header';
import FruitCard from './components/FruitCard';
import FruitDetailModal from './components/FruitDetailModal';
import Cart from './components/Cart';
import AdminPanel from './components/AdminPanel';

const BACKEND_URL = 'http://localhost:5000';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [fruits, setFruits] = useState([]);
  const [categories, setCategories] = useState(['Hammasi']);
  const [selectedCategory, setSelectedCategory] = useState('Hammasi');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Cart State
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [forceCheckout, setForceCheckout] = useState(false);

  // Dialog & View States
  const [selectedFruit, setSelectedFruit] = useState(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Apply Theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Sync Cart to LocalStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Fetch Categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/categories`);
        if (!response.ok) throw new Error('Kategoriyalarni yuklab bo\'lmadi');
        const data = await response.json();
        setCategories(data);
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    };
    fetchCategories();
  }, []);

  // Fetch Fruits
  const fetchFruits = async () => {
    setLoading(true);
    setError('');
    try {
      const url = new URL(`${BACKEND_URL}/api/fruits`);
      if (selectedCategory !== 'Hammasi') {
        url.searchParams.append('category', selectedCategory);
      }
      if (searchQuery.trim()) {
        url.searchParams.append('search', searchQuery.trim());
      }

      const response = await fetch(url.toString());
      if (!response.ok) throw new Error('Ma\'lumotlarni yuklab olishda xatolik yuz berdi');
      const data = await response.json();
      setFruits(data);
    } catch (err) {
      setError('Serverga ulanishda xatolik. Iltimos backend server ishga tushirilganligini tekshiring.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchFruits();
    }, 150);
    return () => clearTimeout(timer);
  }, [selectedCategory, searchQuery]);

  const handleThemeToggle = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Cart Handlers
  const handleAddToCart = (fruit) => {
    setCartItems(prevItems => {
      const existing = prevItems.find(item => item.id === fruit.id);
      if (existing) {
        if (existing.quantity >= fruit.stock) {
          alert(`Kechirasiz, omborda faqat ${fruit.stock} ${fruit.unit} mahsulot bor.`);
          return prevItems;
        }
        return prevItems.map(item => 
          item.id === fruit.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...fruit, quantity: 1 }];
      }
    });
  };

  // Buy Now - adds to cart and opens checkout immediately
  const handleBuyNow = (fruit) => {
    // Add to cart (or increment)
    handleAddToCart(fruit);
    // Open cart drawer directly in checkout mode
    setForceCheckout(true);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      handleRemoveItem(id);
      return;
    }

    const fruit = fruits.find(f => f.id === id);
    if (fruit && quantity > fruit.stock) {
      alert(`Kechirasiz, omborda faqat ${fruit.stock} ${fruit.unit} mahsulot bor.`);
      return;
    }

    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOpenCart = () => {
    setForceCheckout(false);
    setIsCartOpen(!isCartOpen);
  };

  const handleCloseCart = () => {
    setIsCartOpen(false);
    setForceCheckout(false);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Category icons mapping
  const getCategoryIcon = (cat) => {
    if (cat === 'Mevalar') return '🍎';
    if (cat === 'Sabzavotlar') return '🥕';
    if (cat === 'Go\'sht va Baliq') return '🥩';
    if (cat === 'Sut Mahsulotlari') return '🥛';
    if (cat === 'Non va Qandolat') return '🍞';
    if (cat === 'Ichimliklar') return '🥤';
    if (cat === 'Baqqollik') return '🌾';
    return '🛒';
  };

  return (
    <div className="app-container">
      <Header 
        cartCount={cartCount} 
        onCartToggle={handleOpenCart} 
        theme={theme}
        onThemeToggle={handleThemeToggle}
        isAdminOpen={isAdminOpen}
        onAdminToggle={setIsAdminOpen}
      />

      <main className="main-content">
        {isAdminOpen ? (
          <AdminPanel 
            fruits={fruits} 
            onRefreshFruits={fetchFruits} 
            backendUrl={BACKEND_URL} 
          />
        ) : (
          <>
            {/* Hero Banner with Search */}
            <section className="hero">
              <div className="container">
                <div className="hero-content fade-in">
                  <h1 style={{ fontSize: '52px' }}>Katta Bozor — <span>Barcha Oziq-Ovqatlar</span></h1>
                  <p style={{ fontSize: '18px', maxWidth: '700px', margin: '0 auto 30px' }}>
                    Eng arzon ulgurji bozor narxlarida mevalar, sabzavotlar, go'sht, sut va barcha oziq-ovqat mahsulotlarini onlayn buyurtma qiling!
                  </p>
                  
                  <div className="search-filter-bar">
                    <div className="search-box">
                      <Search className="search-icon" size={20} />
                      <input 
                        type="text" 
                        className="search-input" 
                        placeholder="Qidirish (go'sht, sut, olma, non, guruch...)"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>

                    <div className="categories-wrapper">
                      {categories.map(cat => (
                        <button
                          key={cat}
                          className={`category-chip ${selectedCategory === cat ? 'active' : ''}`}
                          onClick={() => setSelectedCategory(cat)}
                        >
                          {getCategoryIcon(cat)} {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Products Grid */}
            <section className="products-section container" style={{ maxWidth: '1400px' }}>
              <div className="grid-header">
                <h2 className="grid-title" style={{ fontSize: '32px' }}>
                  {selectedCategory === 'Hammasi' ? 'Barcha Mahsulotlar' : `${getCategoryIcon(selectedCategory)} ${selectedCategory}`}
                </h2>
                <div style={{ fontSize: 14, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles size={16} color="var(--primary)" />
                  <span>Bozor narxlarida — har kuni yangilanadi</span>
                </div>
              </div>

              {error && (
                <div className="glass" style={{ padding: '30px', textAlign: 'center', borderColor: '#ef4444' }}>
                  <p style={{ color: '#ef4444', fontWeight: 600 }}>{error}</p>
                  <button className="checkout-btn" onClick={fetchFruits} style={{ display: 'inline-flex', width: 'auto', marginTop: 15 }}>
                    Qayta yuklash
                  </button>
                </div>
              )}

              {loading && !error && (
                <div style={{ textAlign: 'center', padding: '60px 0', fontSize: 18, color: 'var(--text-secondary)' }}>
                  Mahsulotlar yuklanmoqda...
                </div>
              )}

              {!loading && !error && fruits.length === 0 && (
                <div className="glass" style={{ padding: '60px 20px', textAlign: 'center' }}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>
                    Kechirasiz, siz qidirgan mahsulot topilmadi yoki bu toifada hozircha mahsulotlar mavjud emas.
                  </p>
                </div>
              )}

              {!loading && !error && fruits.length > 0 && (
                <div className="products-grid">
                  {fruits.map(fruit => (
                    <FruitCard 
                      key={fruit.id} 
                      fruit={fruit} 
                      onAddToCart={handleAddToCart}
                      onBuyNow={handleBuyNow}
                      onSelect={setSelectedFruit}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      {/* Cart Drawer */}
      <Cart 
        isOpen={isCartOpen}
        onClose={handleCloseCart}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        backendUrl={BACKEND_URL}
        forceCheckout={forceCheckout}
      />

      {/* Detail Modal */}
      {selectedFruit && (
        <FruitDetailModal 
          fruit={selectedFruit}
          onClose={() => setSelectedFruit(null)}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
}
