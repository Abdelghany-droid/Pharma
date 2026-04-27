import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LayoutDashboard, Pill, ShoppingCart, LogOut, Languages } from 'lucide-react';

const Sidebar = () => {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'en' ? 'ar' : i18n.language === 'ar' ? 'fr' : 'en';
    i18n.changeLanguage(nextLang);
  };

  const navItems = [
    { name: t('dashboard'), path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: t('medicines'), path: '/medicines', icon: <Pill size={20} /> },
    { name: t('sales'), path: '/sales', icon: <ShoppingCart size={20} /> },
  ];

  return (
    <div className="sidebar">
      <div style={{ padding: '2rem 1.5rem', fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary-color)' }}>
        PharmaCore
      </div>
      
      <div style={{ flexGrow: 1, padding: '0 1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--border-radius-sm)',
              textDecoration: 'none',
              color: isActive ? 'white' : 'var(--text-secondary)',
              backgroundColor: isActive ? 'var(--primary-color)' : 'transparent',
              fontWeight: isActive ? '600' : '500',
              transition: 'all 0.2s',
            })}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div style={{ padding: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <button className="btn" onClick={toggleLanguage} style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)', width: '100%', justifyContent: 'flex-start' }}>
          <Languages size={20} />
          {i18n.language === 'en' ? 'العربية' : i18n.language === 'ar' ? 'Français' : 'English'}
        </button>
        <NavLink to="/login" className="btn" style={{ backgroundColor: '#fee2e2', color: 'var(--danger-color)', width: '100%', justifyContent: 'flex-start' }}>
          <LogOut size={20} />
          {t('login')}
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
