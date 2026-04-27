import React from 'react';
import { useTranslation } from 'react-i18next';
import { Users, Pill, TrendingUp, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const { t } = useTranslation();

  const stats = [
    { title: 'Total Sales Today', value: 'EGP 1,240.50', icon: <TrendingUp color="var(--success-color)" size={24} /> },
    { title: 'Medicines in Stock', value: '3,450', icon: <Pill color="var(--primary-color)" size={24} /> },
    { title: 'Low Stock Alerts', value: '12', icon: <AlertCircle color="var(--danger-color)" size={24} /> },
    { title: 'Active Staff', value: '5', icon: <Users color="var(--warning-color)" size={24} /> },
  ];

  return (
    <div className="page-container">
      <h2>{t('dashboard')}</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
        {stats.map((stat, idx) => (
          <div key={idx} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ padding: '1rem', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--border-radius-lg)' }}>
              {stat.icon}
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{stat.title}</p>
              <h3 style={{ margin: 0, fontSize: '1.5rem' }}>{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
