import React from 'react';
import { X, Star, MapPin, Sparkles, Heart } from 'lucide-react';

export default function FruitDetailModal({ fruit, onClose, onAddToCart }) {
  if (!fruit) return null;

  const isOutOfStock = fruit.stock <= 0;

  const handleImageError = (e) => {
    e.target.src = 'https://images.unsplash.com/photo-1610832958506-ee5633613df2?auto=format&fit=crop&w=600&q=80';
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass fade-in" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '750px', borderRadius: 'var(--radius-xl)' }}>
        <button className="modal-close" onClick={onClose} aria-label="Yopish" style={{ top: '24px', right: '24px' }}>
          <X size={20} />
        </button>

        {/* Modal Visual Area with image */}
        <div className="modal-hero" style={{ height: '320px', position: 'relative', overflow: 'hidden' }}>
          <img 
            src={fruit.image} 
            alt={fruit.name} 
            onError={handleImageError}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '100px', background: 'linear-gradient(to top, var(--bg-secondary) 0%, transparent 100%)' }}></div>
        </div>

        <div className="modal-body" style={{ padding: '40px' }}>
          <span className="card-meta" style={{ fontSize: '14px', marginBottom: '8px', display: 'block', fontWeight: '700' }}>{fruit.category}</span>
          <h2 className="modal-title" style={{ fontSize: '40px', fontWeight: '800', marginBottom: '16px', letterSpacing: '-1px' }}>{fruit.name}</h2>
          
          <div className="modal-badges" style={{ marginBottom: '30px' }}>
            <span className="badge-item" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', fontSize: '14px' }}>
              <Star size={15} fill="#fbbf24" stroke="#fbbf24" />
              <strong>{fruit.rating.toFixed(1)}</strong> baho
            </span>
            <span className="badge-item" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', fontSize: '14px' }}>
              <MapPin size={15} color="var(--primary)" />
              {fruit.origin}
            </span>
            <span className="badge-item" style={{ padding: '8px 16px', fontSize: '14px' }}>
              {isOutOfStock ? (
                <span style={{ color: '#ef4444', fontWeight: 700 }}>Zaxirada qolmagan</span>
              ) : (
                <span style={{ color: '#10b981', fontWeight: 700 }}>Zaxirada: {fruit.stock} {fruit.unit}</span>
              )}
            </span>
          </div>

          <h3 className="modal-section-title" style={{ fontSize: '18px', marginBottom: '12px' }}>Ta'rifi</h3>
          <p className="modal-text" style={{ fontSize: '16px', lineHeight: '1.7', marginBottom: '30px' }}>{fruit.description}</p>

          {fruit.benefits && (
            <>
              <h3 className="modal-section-title" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '18px', marginBottom: '12px' }}>
                <Heart size={18} color="#f43f5e" fill="#f43f5e" />
                Sog'liq uchun foydasi
              </h3>
              <p className="modal-text" style={{ fontSize: '16px', lineHeight: '1.7', marginBottom: '30px' }}>{fruit.benefits}</p>
            </>
          )}

          {fruit.vitamins && fruit.vitamins.length > 0 && (
            <>
              <h3 className="modal-section-title" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '18px', marginBottom: '12px' }}>
                <Sparkles size={18} color="var(--accent)" />
                Vitaminlar tarkibi
              </h3>
              <div className="vitamins-list" style={{ marginBottom: '35px' }}>
                {fruit.vitamins.map((vit, index) => (
                  <span key={index} className="vitamin-tag" title={`Vitamin ${vit.trim()}`} style={{ width: '42px', height: '42px', fontSize: '15px' }}>
                    {vit.trim()}
                  </span>
                ))}
              </div>
            </>
          )}

          <div className="card-footer" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '30px', marginTop: '10px' }}>
            <div className="card-price">
              <span className="price-amount" style={{ fontSize: '32px', fontWeight: '900' }}>{fruit.price.toLocaleString('uz-UZ')} UZS</span>
              <span className="price-unit" style={{ fontSize: '14px' }}>1 {fruit.unit} uchun</span>
            </div>

            <button 
              className={`add-to-cart-btn ${isOutOfStock ? 'out-of-stock' : ''}`}
              onClick={() => {
                if (!isOutOfStock) {
                  onAddToCart(fruit);
                  onClose();
                }
              }}
              disabled={isOutOfStock}
              style={{ padding: '16px 36px', fontSize: '16px' }}
            >
              <span>{isOutOfStock ? 'Zaxirada yo\'q' : 'Savatga qo\'shish'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
