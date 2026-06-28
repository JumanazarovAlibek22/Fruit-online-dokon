import React from 'react';
import { ShoppingBag, Sun, Moon, Settings, Leaf } from 'lucide-react';

export default function Header({ 
  cartCount, 
  onCartToggle, 
  theme, 
  onThemeToggle, 
  isAdminOpen, 
  onAdminToggle 
}) {
  return (
    <header className="header">
      <div className="container header-container">
        <a href="#" className="logo" onClick={(e) => { e.preventDefault(); onAdminToggle(false); }}>
          <Leaf size={28} color="#10b981" fill="#10b981" />
          <span>MevaBozor</span>
        </a>

        <div className="nav-actions">
          {/* Light/Dark mode switcher */}
          <button 
            className="icon-btn" 
            onClick={onThemeToggle} 
            title={theme === 'dark' ? 'Yorug\' rejim' : 'Qorong\'u rejim'}
            aria-label="Mavzuni o'zgartirish"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Admin Dashboard toggle */}
          <button 
            className={`icon-btn ${isAdminOpen ? 'active' : ''}`} 
            onClick={() => onAdminToggle(!isAdminOpen)} 
            title="Admin panel"
            aria-label="Admin panel"
            style={isAdminOpen ? { borderColor: 'var(--primary)', color: 'var(--primary)', background: 'var(--primary-glow)' } : {}}
          >
            <Settings size={20} />
          </button>

          {/* Shopping Cart button with badge */}
          <button 
            className="icon-btn" 
            onClick={onCartToggle} 
            title="Savat"
            aria-label="Savatcha"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
