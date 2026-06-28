import React, { useState } from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowLeft, Check } from 'lucide-react';

export default function Cart({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClearCart,
  backendUrl,
  forceCheckout = false
}) {
  const [isCheckout, setIsCheckout] = useState(false);

  React.useEffect(() => {
    if (isOpen) {
      setIsCheckout(forceCheckout);
    }
  }, [isOpen, forceCheckout]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    paymentMethod: 'Naqd Pul'
  });
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = totalAmount > 100000 ? 0 : 15000; // Free delivery over 100,000 UZS
  const finalTotal = totalAmount + deliveryFee;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePaymentSelect = (method) => {
    setFormData(prev => ({ ...prev, paymentMethod: method }));
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      setError('Iltimos, barcha maydonlarni to\'ldiring');
      return;
    }

    setLoading(true);
    setError('');

    const orderData = {
      customerName: formData.name,
      phone: formData.phone,
      address: formData.address,
      paymentMethod: formData.paymentMethod,
      items: cartItems.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        unit: item.unit
      })),
      totalAmount: finalTotal
    };

    try {
      const response = await fetch(`${backendUrl}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Buyurtma berishda xatolik yuz berdi');
      }

      setOrderSuccess(data);
      onClearCart();
      setIsCheckout(false);
      setFormData({ name: '', phone: '', address: '', paymentMethod: 'Naqd Pul' });
    } catch (err) {
      setError(err.message || 'Serverga ulanib bo\'lmadi');
    } finally {
      setLoading(false);
    }
  };

  const resetCartState = () => {
    setOrderSuccess(null);
    setError('');
    setIsCheckout(false);
    onClose();
  };

  return (
    <>
      <div className="drawer-overlay" onClick={resetCartState}></div>
      <div className="drawer">
        <div className="drawer-header">
          {isCheckout ? (
            <h2 className="drawer-title">
              <button className="icon-btn" onClick={() => setIsCheckout(false)} style={{ border: 'none', width: 30, height: 30 }}>
                <ArrowLeft size={18} />
              </button>
              Rasmiylashtirish
            </h2>
          ) : (
            <h2 className="drawer-title">
              <ShoppingBag size={22} color="var(--primary)" />
              Sizning Savatchangiz
            </h2>
          )}
          <button className="icon-btn" onClick={resetCartState} style={{ border: 'none' }}>
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {orderSuccess ? (
            <div className="cart-empty fade-in" style={{ padding: '40px 0' }}>
              <div className="success-checkmark">
                <Check size={40} strokeWidth={3} />
              </div>
              <h3 style={{ fontSize: 24, fontWeight: 800 }}>Rahmat!</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Buyurtmangiz muvaffaqiyatli qabul qilindi.<br />
                ID: <strong>#{orderSuccess.id}</strong>
              </p>
              <div style={{ background: 'var(--bg-primary)', padding: 16, borderRadius: 'var(--radius-md)', width: '100%', textAlign: 'left', fontSize: 14 }}>
                <div style={{ marginBottom: 6 }}><strong>Mijoz:</strong> {orderSuccess.customerName}</div>
                <div style={{ marginBottom: 6 }}><strong>Telefon:</strong> {orderSuccess.phone}</div>
                <div style={{ marginBottom: 6 }}><strong>Manzil:</strong> {orderSuccess.address}</div>
                <div style={{ marginBottom: 6 }}><strong>To'lov turi:</strong> {orderSuccess.paymentMethod}</div>
                <div><strong>Jami summa:</strong> {orderSuccess.totalAmount.toLocaleString('uz-UZ')} UZS</div>
              </div>
              <button className="checkout-btn" onClick={resetCartState}>
                Xaridni davom ettirish
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={64} style={{ color: 'var(--text-muted)' }} />
              <p>Savatchangiz bo'sh. Mazali va yangi mevalardan tanlang!</p>
              <button className="checkout-btn" onClick={onClose} style={{ marginTop: 10 }}>
                Mevalar katalogi
              </button>
            </div>
          ) : isCheckout ? (
            /* Checkout Form Container */
            <form onSubmit={handleSubmitOrder} className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {error && <div style={{ color: '#ef4444', background: 'rgba(239,68,68,0.1)', padding: 12, borderRadius: 'var(--radius-sm)', fontSize: 14 }}>{error}</div>}
              
              <div className="form-group">
                <label className="form-label">To'liq ismingiz</label>
                <input 
                  type="text" 
                  name="name" 
                  className="form-input" 
                  placeholder="Masalan: Dilshodbek" 
                  required 
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Telefon raqamingiz</label>
                <input 
                  type="tel" 
                  name="phone" 
                  className="form-input" 
                  placeholder="Masalan: +998 90 123 45 67" 
                  required 
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Yetkazib berish manzili</label>
                <textarea 
                  name="address" 
                  className="form-input" 
                  rows="3" 
                  placeholder="Ko'cha nomi, uy raqami, xonadon..." 
                  required 
                  value={formData.address}
                  onChange={handleInputChange}
                  style={{ resize: 'none' }}
                />
              </div>

              <div className="form-group">
                <label className="form-label">To'lov turi</label>
                <div className="payment-grid">
                  <div 
                    className={`payment-option ${formData.paymentMethod === 'Naqd Pul' ? 'active' : ''}`}
                    onClick={() => handlePaymentSelect('Naqd Pul')}
                  >
                    <strong>Naqd Pul</strong>
                    <span style={{ fontSize: 11, opacity: 0.8 }}>Qabul qilganda</span>
                  </div>
                  <div 
                    className={`payment-option ${formData.paymentMethod === 'Click' ? 'active' : ''}`}
                    onClick={() => handlePaymentSelect('Click')}
                  >
                    <strong>Click</strong>
                    <span style={{ fontSize: 11, opacity: 0.8 }}>Karta orqali</span>
                  </div>
                  <div 
                    className={`payment-option ${formData.paymentMethod === 'Payme' ? 'active' : ''}`}
                    onClick={() => handlePaymentSelect('Payme')}
                  >
                    <strong>Payme</strong>
                    <span style={{ fontSize: 11, opacity: 0.8 }}>Karta orqali</span>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 10, borderTop: '1px solid var(--border-color)', paddingTop: 16 }}>
                <div className="summary-row">
                  <span>Mevalar summasi:</span>
                  <span>{totalAmount.toLocaleString('uz-UZ')} UZS</span>
                </div>
                <div className="summary-row">
                  <span>Yetkazib berish:</span>
                  <span>{deliveryFee === 0 ? 'Bepul' : `${deliveryFee.toLocaleString('uz-UZ')} UZS`}</span>
                </div>
                <div className="summary-total">
                  <span>Jami:</span>
                  <span>{finalTotal.toLocaleString('uz-UZ')} UZS</span>
                </div>
              </div>

              <button type="submit" className="checkout-btn" disabled={loading}>
                {loading ? 'Yuborilmoqda...' : 'Buyurtmani tasdiqlash'}
              </button>
            </form>
          ) : (
            /* Items List Container */
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {cartItems.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-visual" style={{ width: '50px', height: '50px', borderRadius: '50%', overflow: 'hidden' }}>
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1610832958506-ee5633613df2?auto=format&fit=crop&w=600&q=80'; }}
                      />
                    </div>
                    <div className="cart-item-details">
                      <h4 className="cart-item-name">{item.name}</h4>
                      <div className="cart-item-price">
                        {item.price.toLocaleString('uz-UZ')} UZS / {item.unit}
                      </div>
                    </div>
                    
                    <div className="quantity-controls">
                      <button className="quantity-btn" onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>
                        <Minus size={12} />
                      </button>
                      <span className="quantity-value">{item.quantity}</span>
                      <button className="quantity-btn" onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>
                        <Plus size={12} />
                      </button>
                    </div>

                    <button className="cart-item-remove" onClick={() => onRemoveItem(item.id)} title="O'chirish">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="cart-footer" style={{ margin: 'auto -24px -24px -24px' }}>
                <div className="summary-row">
                  <span>Mevalar summasi:</span>
                  <span>{totalAmount.toLocaleString('uz-UZ')} UZS</span>
                </div>
                <div className="summary-row">
                  <span>Yetkazib berish:</span>
                  <span>{deliveryFee === 0 ? 'Bepul' : `${deliveryFee.toLocaleString('uz-UZ')} UZS`}</span>
                </div>
                <p style={{ fontSize: 11, color: 'var(--primary)', margin: '-6px 0 10px 0' }}>
                  {totalAmount < 100000 ? `Yana ${(100000 - totalAmount).toLocaleString('uz-UZ')} UZS lik xarid qilsangiz, yetkazib berish bepul bo'ladi!` : 'Bepul yetkazib berish imkoniyati qo\'llanildi!'}
                </p>
                <div className="summary-total">
                  <span>Jami:</span>
                  <span>{finalTotal.toLocaleString('uz-UZ')} UZS</span>
                </div>

                <button className="checkout-btn" onClick={() => setIsCheckout(true)}>
                  Rasmiylashtirishga o'tish
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
