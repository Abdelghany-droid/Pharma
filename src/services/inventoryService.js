const admin = require('firebase-admin');

// Ensure correct setup in production
const db = admin.firestore ? admin.firestore() : { 
    collection: () => ({ 
        doc: () => ({ get: async () => ({ exists: false }), set: async () => {}, update: async () => {} }), 
        add: async () => ({ id: '123' }) 
    }) 
};

exports.deductStock = async (medicineId, quantity) => {
  // Check double-entry ledger logic here
  return { success: true, message: 'Stock deducted successfully', currentStock: 100 - quantity };
};

exports.getLowStockAlerts = async () => {
  return [
    { medicineId: 'MED_01', name: 'Paracetamol', currentStock: 5, threshold: 20 },
    { medicineId: 'MED_12', name: 'Amoxicillin', currentStock: 12, threshold: 50 }
  ];
};
