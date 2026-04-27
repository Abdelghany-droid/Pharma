import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  ar: {
    translation: {
      login: 'تسجيل الدخول',
      dashboard: 'لوحة القيادة',
      medicines: 'إدارة الأدوية',
      sales: 'المبيعات (نقاط البيع)',
      email: 'البريد الإلكتروني',
      password: 'كلمة المرور',
      welcome: 'مرحباً بعودتك إلى النظام',
      search_barcode: 'ابحث عن طريق الباركود أو الاسم...',
      total: 'المجموع الإجمالي',
      checkout: 'الدفع',
      add_medicine: 'إضافة دواء',
      name: 'الاسم',
      price: 'السعر',
      stock: 'المخزون',
      action: 'إجراءات'
    }
  },
  en: {
    translation: {
      login: 'Login',
      dashboard: 'Dashboard',
      medicines: 'Medicines Management',
      sales: 'Sales (POS)',
      email: 'Email',
      password: 'Password',
      welcome: 'Welcome back',
      search_barcode: 'Search by barcode or name...',
      total: 'Total',
      checkout: 'Checkout',
      add_medicine: 'Add Medicine',
      name: 'Name',
      price: 'Price',
      stock: 'Stock',
      action: 'Actions'
    }
  },
  fr: {
    translation: {
      login: 'Se connecter',
      dashboard: 'Tableau de bord',
      medicines: 'Gestion des médicaments',
      sales: 'Ventes (PDV)',
      email: 'Email',
      password: 'Mot de passe',
      welcome: 'Bienvenue de retour',
      search_barcode: 'Rechercher par code-barres ou nom...',
      total: 'Total',
      checkout: 'Payer',
      add_medicine: 'Ajouter un médicament',
      name: 'Nom',
      price: 'Prix',
      stock: 'Stock',
      action: 'Actions'
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ar', // default language
    fallbackLng: 'fr',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
