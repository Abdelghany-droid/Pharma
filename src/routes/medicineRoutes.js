const express = require('express');
const { authenticate } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const medicineController = require('../controllers/medicineController');

const router = express.Router();

router.use(authenticate);

router.get('/', authorize(['admin', 'manager', 'pharmacist', 'cashier']), medicineController.getAllMedicines);
router.get('/:id', authorize(['admin', 'manager', 'pharmacist', 'cashier']), medicineController.getMedicineById);

router.post('/', authorize(['admin', 'manager', 'pharmacist']), medicineController.createMedicine);
router.put('/:id', authorize(['admin', 'manager', 'pharmacist']), medicineController.updateMedicine);
router.delete('/:id', authorize(['admin', 'manager']), medicineController.deleteMedicine);

module.exports = router;
