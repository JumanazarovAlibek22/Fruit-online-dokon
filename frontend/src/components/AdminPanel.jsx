import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, CheckCircle2, Truck, RefreshCw, X } from 'lucide-react';

export default function AdminPanel({ fruits, onRefreshFruits, backendUrl }) {
  const [activeTab, setActiveTab] = useState('orders'); // orders, products
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [error, setError] = useState('');
  
  // Fruit Form States
  const [isEditing, setIsEditing] = useState(false);
  const [formFruit, setFormFruit] = useState({
    name: '',
    category: 'Danakli',
    price: '',
    unit: 'kg',
    stock: '',
    rating: 4.8,
    description: '',
    benefits: '',
    vitamins: 'C, B',
    origin: 'O\'zbekiston',
    color: '#10b981',
    image: ''
  });

  const categories = ['Danakli', 'Tsitrus', 'Tropik', 'Rezavor', 'Poliz'];

  useEffect(() => {
    if (activeTab === 'orders') {
      fetchOrders();
    }
  }, [activeTab]);

  const fetchOrders = async () => {
    setLoadingOrders(true);
    setError('');
    try {
      const response = await fetch(`${backendUrl}/api/orders`);
      if (!response.ok) throw new Error('Buyurtmalarni yuklab bo\'lmadi');
      const data = await response.json();
      setOrders(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingOrders(false);
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await fetch(`${backendUrl}/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (!response.ok) throw new Error('Statusni o\'zgartirib bo\'lmadi');
      fetchOrders();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormFruit(prev => ({ ...prev, [name]: value }));
  };

  const handleAddOrUpdateFruit = async (e) => {
    e.preventDefault();
    if (!formFruit.name || !formFruit.price || formFruit.stock === '') {
      alert('Iltimos, asosiy maydonlarni to\'ldiring');
      return;
    }

    const payload = {
      ...formFruit,
      price: Number(formFruit.price),
      stock: Number(formFruit.stock)
    };

    const url = isEditing 
      ? `${backendUrl}/api/fruits/${formFruit.id}`
      : `${backendUrl}/api/fruits`;

    const method = isEditing ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Meva saqlashda xatolik yuz berdi');
      }

      // Reset Form
      setFormFruit({
        name: '',
        category: 'Danakli',
        price: '',
        unit: 'kg',
        stock: '',
        rating: 4.8,
        description: '',
        benefits: '',
        vitamins: 'C, B',
        origin: 'O\'zbekiston',
        color: '#10b981',
        image: ''
      });
      setIsEditing(false);
      onRefreshFruits();
      alert(isEditing ? 'Meva muvaffaqiyatli tahrirlandi' : 'Yangi meva qo\'shildi');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteFruit = async (id) => {
    if (!window.confirm('Haqiqatdan ham ushbu mevani o\'chirmoqchimisiz?')) return;

    try {
      const response = await fetch(`${backendUrl}/api/fruits/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Mevani o\'chirib bo\'lmadi');
      onRefreshFruits();
    } catch (err) {
      alert(err.message);
    }
  };

  const startEditFruit = (fruit) => {
    setFormFruit({
      ...fruit,
      vitamins: Array.isArray(fruit.vitamins) ? fruit.vitamins.join(', ') : fruit.vitamins,
      image: fruit.image || ''
    });
    setIsEditing(true);
  };

  return (
    <div className="admin-layout container fade-in" style={{ maxWidth: '1400px' }}>
      <div className="admin-nav">
        <button 
          className={`admin-tab ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          Buyurtmalar boshqaruvi ({orders.length})
        </button>
        <button 
          className={`admin-tab ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          Mevalar ombori ({fruits.length})
        </button>
      </div>

      {activeTab === 'orders' ? (
        <div className="admin-grid" style={{ gridTemplateColumns: '1fr' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 className="grid-title">Mijozlar buyurtmalari</h2>
              <button className="icon-btn" onClick={fetchOrders} title="Yangilash">
                <RefreshCw size={18} className={loadingOrders ? 'spin-anim' : ''} />
              </button>
            </div>

            {error && <div style={{ color: '#ef4444', marginBottom: 20 }}>{error}</div>}
            
            {loadingOrders ? (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-secondary)' }}>Buyurtmalar yuklanmoqda...</div>
            ) : orders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-secondary)' }}>Hozircha buyurtmalar mavjud emas.</div>
            ) : (
              <div className="orders-list">
                {orders.map(order => (
                  <div key={order.id} className="order-card glass">
                    <div className="order-header">
                      <div>
                        <span className="order-id">Buyurtma #{order.id}</span>
                        <span style={{ fontSize: 13, color: 'var(--text-muted)', marginLeft: 12 }}>
                          {new Date(order.date).toLocaleString('uz-UZ')}
                        </span>
                      </div>
                      <span className={`order-status status-${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </div>

                    <div className="order-details-grid">
                      <div>
                        <strong>Mijoz:</strong> {order.customerName}
                      </div>
                      <div>
                        <strong>Telefon:</strong> {order.phone}
                      </div>
                      <div style={{ gridColumn: 'span 2' }}>
                        <strong>Manzil:</strong> {order.address}
                      </div>
                      <div>
                        <strong>To'lov turi:</strong> {order.paymentMethod}
                      </div>
                      <div>
                        <strong>Jami Summa:</strong> {order.totalAmount.toLocaleString('uz-UZ')} UZS
                      </div>

                      <div className="order-items-summary">
                        <strong style={{ display: 'block', marginBottom: 8, fontSize: 13, color: 'var(--primary)' }}>Sotib olingan mahsulotlar:</strong>
                        {order.items.map((item, idx) => (
                          <div key={idx} className="order-item-row">
                            <span>{item.name} ({item.quantity} {item.unit})</span>
                            <span>{(item.price * item.quantity).toLocaleString('uz-UZ')} UZS</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {order.status !== 'Yakunlandi' && (
                      <div className="status-actions">
                        {order.status === 'Yangi' && (
                          <button 
                            className="status-btn" 
                            onClick={() => handleUpdateOrderStatus(order.id, 'Yetkazilmoqda')}
                          >
                            <Truck size={14} style={{ marginRight: 6, display: 'inline-block', verticalAlign: 'middle' }} />
                            Yo'lga chiqarish
                          </button>
                        )}
                        <button 
                          className="status-btn complete" 
                          onClick={() => handleUpdateOrderStatus(order.id, 'Yakunlandi')}
                        >
                          <CheckCircle2 size={14} style={{ marginRight: 6, display: 'inline-block', verticalAlign: 'middle' }} />
                          Tugallash
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Products Management Tab */
        <div className="admin-grid">
          {/* Fruit Add/Edit Form */}
          <div>
            <div className="glass" style={{ padding: 24 }}>
              <h2 className="grid-title" style={{ marginBottom: 20 }}>
                {isEditing ? 'Mevani tahrirlash' : 'Yangi meva qo\'shish'}
              </h2>
              <form onSubmit={handleAddOrUpdateFruit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div className="form-group">
                    <label className="form-label">Meva nomi</label>
                    <input 
                      type="text" 
                      name="name" 
                      className="form-input" 
                      placeholder="Masalan: Gilos" 
                      required 
                      value={formFruit.name}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Kategoriya</label>
                    <select 
                      name="category" 
                      className="form-input"
                      value={formFruit.category}
                      onChange={handleInputChange}
                    >
                      {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Narxi (UZS)</label>
                    <input 
                      type="number" 
                      name="price" 
                      className="form-input" 
                      placeholder="Masalan: 18000" 
                      required 
                      value={formFruit.price}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">O'lchov birligi</label>
                    <select 
                      name="unit" 
                      className="form-input"
                      value={formFruit.unit}
                      onChange={handleInputChange}
                    >
                      <option value="kg">kg</option>
                      <option value="dona">dona</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Zaxira miqdori</label>
                    <input 
                      type="number" 
                      name="stock" 
                      className="form-input" 
                      placeholder="Masalan: 120" 
                      required 
                      value={formFruit.stock}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Meva rasmi (Unsplash URL)</label>
                    <input 
                      type="url" 
                      name="image" 
                      className="form-input" 
                      placeholder="https://images.unsplash.com/..." 
                      value={formFruit.image}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Qisqacha tavsif</label>
                  <textarea 
                    name="description" 
                    className="form-input" 
                    rows="2" 
                    placeholder="Meva ta'mi, sifati haqida..."
                    value={formFruit.description}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Foydali xususiyatlari (Sog'liq uchun)</label>
                  <textarea 
                    name="benefits" 
                    className="form-input" 
                    rows="2" 
                    placeholder="Qon bosimini tushiradi, yurakka foydali..."
                    value={formFruit.benefits}
                    onChange={handleInputChange}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div className="form-group">
                    <label className="form-label">Vitaminlar (vergul bilan)</label>
                    <input 
                      type="text" 
                      name="vitamins" 
                      className="form-input" 
                      placeholder="C, B6, E"
                      value={formFruit.vitamins}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Kelib chiqish joyi</label>
                    <input 
                      type="text" 
                      name="origin" 
                      className="form-input" 
                      placeholder="Xorazm, O'zbekiston"
                      value={formFruit.origin}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
                  <button type="submit" className="checkout-btn" style={{ margin: 0, flexGrow: 1 }}>
                    {isEditing ? 'Mevani yangilash' : 'Meva qo\'shish'}
                  </button>
                  {isEditing && (
                    <button 
                      type="button" 
                      className="checkout-btn" 
                      style={{ margin: 0, background: 'var(--text-muted)' }}
                      onClick={() => {
                        setIsEditing(false);
                        setFormFruit({
                          name: '',
                          category: 'Danakli',
                          price: '',
                          unit: 'kg',
                          stock: '',
                          rating: 4.8,
                          description: '',
                          benefits: '',
                          vitamins: 'C, B',
                          origin: 'O\'zbekiston',
                          color: '#10b981',
                          image: ''
                        });
                      }}
                    >
                      Bekor qilish
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* List of current fruits with delete/edit options */}
          <div className="glass" style={{ padding: 24, height: 'fit-content' }}>
            <h2 className="grid-title" style={{ marginBottom: 20 }}>Mavjud mevalar</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxHeight: 600, overflowY: 'auto' }}>
              {fruits.map(fruit => (
                <div key={fruit.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img 
                      src={fruit.image} 
                      alt={fruit.name} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1610832958506-ee5633613df2?auto=format&fit=crop&w=600&q=80'; }}
                    />
                  </div>
                  <div style={{ flexGrow: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{fruit.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                      {fruit.price.toLocaleString('uz-UZ')} UZS • Zaxira: {fruit.stock} {fruit.unit}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button 
                      className="icon-btn" 
                      onClick={() => startEditFruit(fruit)} 
                      title="Tahrirlash"
                      style={{ width: 32, height: 32 }}
                    >
                      <Edit2 size={12} />
                    </button>
                    <button 
                      className="icon-btn" 
                      onClick={() => handleDeleteFruit(fruit.id)} 
                      title="O'chirish"
                      style={{ width: 32, height: 32 }}
                    >
                      <Trash2 size={12} color="#ef4444" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
