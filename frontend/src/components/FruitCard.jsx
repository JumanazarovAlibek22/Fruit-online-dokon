import React from 'react';
import { Star, ShoppingCart, CreditCard } from 'lucide-react';

export default function FruitCard({ fruit, onAddToCart, onBuyNow, onSelect }) {
  const isOutOfStock = fruit.stock <= 0;
  const isLowStock = fruit.stock > 0 && fruit.stock <= 10;

  const handleImageError = (e) => {
    // Fallback if image fails to load (using a nice placeholder gradient)
    e.target.src = 'https://images.unsplash.com/photo-1610832958506-ee5633613df2?auto=format&fit=crop&w=600&q=80';
  };

  return (
    <div className="fruit-card glass fade-in" onClick={() => onSelect(fruit)} style={{ cursor: 'pointer' }}>
      <div className="card-image-container" style={{ position: 'relative', overflow: 'hidden', height: '220px' }}>
        <img 
          src={fruit.image} 
          alt={fruit.name} 
          onError={handleImageError}
          className="fruit-visual-img"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
            willChange: 'transform'
          }}
        />
        
        {isOutOfStock ? (
          <span className="card-badge" style={{ color: '#ef4444', backgroundColor: 'rgba(0,0,0,0.7)' }}>Tugadi</span>
        ) : isLowStock ? (
          <span className="card-badge" style={{ color: '#f97316', backgroundColor: 'rgba(0,0,0,0.7)' }}>Kam qoldi</span>
        ) : (
          <span className="card-badge" style={{ color: '#10b981', backgroundColor: 'rgba(0,0,0,0.7)' }}>Sotuvda</span>
        )}

        <div className="card-rating" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}>
          <Star size={12} fill="#fbbf24" stroke="#fbbf24" />
          <span>{fruit.rating.toFixed(1)}</span>
        </div>
      </div>

      <div className="card-content" style={{ padding: '24px' }}>
        <span className="card-meta" style={{ fontSize: '13px', fontWeight: '700', color: 'var(--primary)' }}>{fruit.category}</span>
        <h3 className="card-title" style={{ fontSize: '22px', fontWeight: '800', marginTop: '6px', marginBottom: '8px' }}>{fruit.name}</h3>
        <p className="card-desc" style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: '1.5', height: '45px', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{fruit.description}</p>
        
        <div className="card-price" style={{ margin: '15px 0 20px 0' }}>
          <span className="price-amount" style={{ fontSize: '24px', fontWeight: '900', color: 'var(--text-primary)' }}>{fruit.price.toLocaleString('uz-UZ')} UZS</span>
          <span className="price-unit" style={{ fontSize: '13px', color: 'var(--text-muted)' }}>1 {fruit.unit} uchun</span>
        </div>

        <div className="card-actions-row" onClick={(e) => e.stopPropagation()} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <button 
            className={`add-to-cart-btn ${isOutOfStock ? 'out-of-stock' : ''}`}
            onClick={() => !isOutOfStock && onAddToCart(fruit)}
            disabled={isOutOfStock}
            title={isOutOfStock ? 'Zaxira tugadi' : 'Savatchaga qo\'shish'}
            aria-label={`${fruit.name}ni savatchaga qo'shish`}
            style={{ 
              width: '100%', 
              justifyContent: 'center', 
              padding: '12px 10px', 
              fontSize: '14px', 
              background: 'transparent', 
              border: '1px solid var(--primary)', 
              color: 'var(--primary)',
              boxShadow: 'none'
            }}
          >
            <ShoppingCart size={15} />
            <span>Savatga</span>
          </button>

          <button 
            className="checkout-btn"
            onClick={() => !isOutOfStock && onBuyNow(fruit)}
            disabled={isOutOfStock}
            title={isOutOfStock ? 'Zaxira tugadi' : 'Tezkor sotib olish'}
            aria-label={`${fruit.name}ni hoziroq sotib olish`}
            style={{ 
              width: '100%', 
              margin: 0, 
              padding: '12px 10px', 
              fontSize: '14px', 
              background: 'linear-gradient(135deg, var(--accent), #f97316)',
              boxShadow: '0 4px 12px var(--accent-glow)',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}
          >
            <CreditCard size={15} />
            <span>Sotib olish</span>
          </button>
        </div>
      </div>
    </div>
  );
}
