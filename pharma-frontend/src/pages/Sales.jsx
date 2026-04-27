import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, ShoppingBag, Plus, Minus, Trash2 } from 'lucide-react';

const Sales = () => {
  const { t } = useTranslation();
  const [cart, setCart] = useState([]);
  const [barcodeInput, setBarcodeInput] = useState('');
  const inputRef = useRef(null);

  // Focus input automatically for hardware barcode scanners
  useEffect(() => {
    inputRef.current?.focus();
  }, [cart]);

  // Mock catalog
  const catalog = {
    '123456789': { id: 1, name: 'Paracetamol 500mg', price: 5.50 },
    '987654321': { id: 2, name: 'Amoxicillin 250mg', price: 12.00 },
    '456789123': { id: 3, name: 'Ibuprofen 400mg', price: 8.25 },
  };

  const handleScan = (e) => {
    e.preventDefault();
    if (!barcodeInput) return;
    
    // Simulate finding item by barcode
    const item = catalog[barcodeInput];
    if (item) {
      addToCart(item);
    } else {
      alert('Item not found!');
    }
    setBarcodeInput('');
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : item;
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div className="page-container" style={{ paddingBottom: 0 }}>
      <h2 style={{ marginBottom: '1.5rem' }}>{t('sales')}</h2>
      
      <div className="pos-container">
        {/* Left side: Input & Products List if Any */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card">
            <form onSubmit={handleScan} style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ position: 'relative', flexGrow: 1 }}>
                 <Search size={18} style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: document.dir === 'ltr' ? '1rem' : 'auto', right: document.dir === 'rtl' ? '1rem' : 'auto', color: 'var(--text-muted)' }} />
                 <input 
                   ref={inputRef}
                   type="text" 
                   className="form-input" 
                   placeholder={t('search_barcode') + " (Try: 123456789)"}
                   value={barcodeInput}
                   onChange={e => setBarcodeInput(e.target.value)}
                   style={{ paddingLeft: document.dir === 'ltr' ? '2.5rem' : '1rem', paddingRight: document.dir === 'rtl' ? '2.5rem' : '1rem' }}
                 />
              </div>
              <button type="submit" className="btn btn-primary">{t('add_medicine')}</button>
            </form>
          </div>
          
          <div className="card" style={{ flexGrow: 1, padding: '1rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1rem', color: 'var(--text-secondary)' }}>Quick Select</h3>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
               {Object.values(catalog).map(item => (
                 <button key={item.id} onClick={() => addToCart(item)} className="btn" style={{ backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}>
                   {item.name}
                 </button>
               ))}
            </div>
          </div>
        </div>

        {/* Right side: Cart */}
        <div className="pos-cart">
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
             <ShoppingBag size={20} color="var(--primary-color)" />
             <h3 style={{ margin: 0 }}>Current Order</h3>
          </div>
          
          <div className="cart-items">
            {cart.length === 0 ? (
              <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                Scan an item to start
              </div>
            ) : (
              cart.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0', borderBottom: '1px solid var(--border-color)' }}>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '0.9rem' }}>{item.name}</h4>
                    <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.85rem' }}>EGP {item.price.toFixed(2)}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <button onClick={() => updateQty(item.id, -1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}><Minus size={16} /></button>
                    <span style={{ fontWeight: '600', minWidth: '1.5rem', textAlign: 'center' }}>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}><Plus size={16} /></button>
                    <button onClick={() => removeItem(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger-color)', marginLeft: '0.5rem' }}><Trash2 size={16} /></button>
                  </div>
                </div>
              ))
            )}
          </div>
          
          <div className="cart-summary">
            <div className="cart-total">
               <span>{t('total')}</span>
               <span style={{ color: 'var(--primary-color)' }}>EGP {total.toFixed(2)}</span>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }} disabled={cart.length === 0}>
               {t('checkout')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sales;
