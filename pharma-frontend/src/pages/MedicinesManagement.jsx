import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Search, Edit2, Trash2 } from 'lucide-react';

const MedicinesManagement = () => {
  const { t } = useTranslation();
  
  // Mock data
  const [medicines] = useState([
    { id: 1, name: 'Paracetamol 500mg', barcode: '123456789', price: 5.50, stock: 150 },
    { id: 2, name: 'Amoxicillin 250mg', barcode: '987654321', price: 12.00, stock: 45 },
    { id: 3, name: 'Ibuprofen 400mg', barcode: '456789123', price: 8.25, stock: 8 },
  ]);

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>{t('medicines')}</h2>
        <button 
          className="btn btn-primary" 
          type="button" 
          onClick={() => alert(t('add_medicine') + ' clicked!')}
        >
          <Plus size={18} />
          {t('add_medicine')}
        </button>
      </div>

      <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', gap: '1rem' }}>
          <div style={{ position: 'relative', flexGrow: 1, maxWidth: '400px' }}>
            <Search size={18} style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: document.dir === 'ltr' ? '1rem' : 'auto', right: document.dir === 'rtl' ? '1rem' : 'auto', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              className="form-input" 
              placeholder={t('search_barcode')}
              style={{ paddingLeft: document.dir === 'ltr' ? '2.5rem' : '1rem', paddingRight: document.dir === 'rtl' ? '2.5rem' : '1rem' }}
            />
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Barcode</th>
                <th>{t('name')}</th>
                <th>{t('price')}</th>
                <th>{t('stock')}</th>
                <th style={{ textAlign: 'center' }}>{t('action')}</th>
              </tr>
            </thead>
            <tbody>
              {medicines.map((med) => (
                <tr key={med.id}>
                  <td>{med.barcode}</td>
                  <td style={{ fontWeight: '500' }}>{med.name}</td>
                  <td>EGP {med.price.toFixed(2)}</td>
                  <td>
                    <span style={{ 
                      padding: '0.25rem 0.75rem', 
                      borderRadius: '999px', 
                      fontSize: '0.8rem',
                      backgroundColor: med.stock < 10 ? '#fee2e2' : '#dcfce3',
                      color: med.stock < 10 ? 'var(--danger-color)' : 'var(--success-color)'
                    }}>
                      {med.stock}
                    </span>
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary-color)', margin: '0 0.5rem' }}>
                      <Edit2 size={16} />
                    </button>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger-color)', margin: '0 0.5rem' }}>
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MedicinesManagement;
