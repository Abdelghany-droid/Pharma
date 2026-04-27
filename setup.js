const fs = require('fs');
const path = require('path');

const write = (file, content) => {
  const fullPath = path.join(__dirname, 'src', file);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trim());
};

// 1. Inventory
write('services/inventoryService.js', `
const admin = require('firebase-admin');
const db = admin.firestore ? admin.firestore() : { collection: () => ({ doc: () => ({ get: async () => ({ exists: false }), set: async () => {}, update: async () => {} }), add: async () => ({ id: '123' }) }) };

exports.deductStock = async (medicineId, quantity) => {
  // Offline-first sync logic placeholder
  // Check double-entry ledger logic here
  return { success: true, message: 'Stock deducted', currentStock: 100 - quantity };
};

exports.getLowStockAlerts = async () => {
  return [{ medicineId: 'MED_01', name: 'Paracetamol', currentStock: 5, threshold: 20 }];
};
`);

write('controllers/inventoryController.js', `
const inventoryService = require('../services/inventoryService');

exports.deductStock = async (req, res, next) => {
  try {
    const { medicineId, quantity } = req.body;
    const result = await inventoryService.deductStock(medicineId, quantity);
    res.status(200).json(result);
  } catch (err) { next(err); }
};

exports.getAlerts = async (req, res, next) => {
  try {
    const alerts = await inventoryService.getLowStockAlerts();
    res.status(200).json(alerts);
  } catch (err) { next(err); }
};
`);

write('routes/inventoryRoutes.js', `
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/inventoryController');

router.post('/deduct', ctrl.deductStock);
router.get('/alerts', ctrl.getAlerts);

module.exports = router;
`);

// 2. Supplier
write('services/supplierService.js', `
exports.createPurchaseOrder = async (supplierId, payload) => {
  return { id: 'PO_123', supplierId, status: 'Draft', createdAt: new Date() };
};

exports.getSuppliers = async () => {
  return [{ id: 'SUP_01', name: 'Global Pharma', leadTimeDays: 3 }];
};
`);

write('controllers/supplierController.js', `
const supplierService = require('../services/supplierService');

exports.createPO = async (req, res, next) => {
  try {
    const po = await supplierService.createPurchaseOrder(req.body.supplierId, req.body);
    res.status(201).json(po);
  } catch (err) { next(err); }
};

exports.getAll = async (req, res, next) => {
  try {
    const list = await supplierService.getSuppliers();
    res.status(200).json(list);
  } catch (err) { next(err); }
};
`);

write('routes/supplierRoutes.js', `
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/supplierController');

router.post('/po', ctrl.createPO);
router.get('/', ctrl.getAll);

module.exports = router;
`);

// 3. Insurance
write('services/insuranceService.js', `
exports.verifyCoverage = async (patientId, medicineId) => {
  // FHIR/EDI logic mock
  return { isCovered: true, copayPercentage: 20, patientOwes: 15.5 };
};

exports.submitClaim = async (claimData) => {
  return { claimId: 'CLM_987', status: 'Submitted', timestamp: new Date() };
};
`);

write('controllers/insuranceController.js', `
const insuranceService = require('../services/insuranceService');

exports.verify = async (req, res, next) => {
  try {
    const { patientId, medicineId } = req.body;
    const result = await insuranceService.verifyCoverage(patientId, medicineId);
    res.status(200).json(result);
  } catch (err) { next(err); }
};

exports.submit = async (req, res, next) => {
  try {
    const result = await insuranceService.submitClaim(req.body);
    res.status(201).json(result);
  } catch (err) { next(err); }
};
`);

write('routes/insuranceRoutes.js', `
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/insuranceController');

router.post('/verify', ctrl.verify);
router.post('/claim', ctrl.submit);

module.exports = router;
`);

console.log("Modules created successfully.");
