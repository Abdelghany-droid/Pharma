exports.createPurchaseOrder = async (supplierId, payload) => {
  return { id: 'PO_123', supplierId, status: 'Draft', createdAt: new Date() };
};

exports.getSuppliers = async () => {
  return [
    { id: 'SUP_01', name: 'Global Pharma', leadTimeDays: 3, reliability: 0.98 },
    { id: 'SUP_02', name: 'Medica Logistics', leadTimeDays: 5, reliability: 0.95 }
  ];
};
